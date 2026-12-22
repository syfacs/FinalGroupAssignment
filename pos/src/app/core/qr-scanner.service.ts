import { Injectable } from '@angular/core';
import { BarcodeFormat, BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { Capacitor } from '@capacitor/core';
import jsQR from 'jsqr';
import { QrScanResult } from '../models/pos.models';
import { extractPhoneFromQr } from './pos-utils';

interface DetectedBarcode {
  rawValue?: string;
}

interface BarcodeDetectorLike {
  detect(source: HTMLVideoElement): Promise<DetectedBarcode[]>;
}

interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorLike;
}

const SCAN_INTERVAL_MS = 120;
const CAMERA_RETRY_DELAY_MS = 300;

@Injectable({ providedIn: 'root' })
export class QrScannerService {
  readonly isNative = Capacitor.isNativePlatform();
  readonly isAndroid = Capacitor.getPlatform() === 'android';

  private stream: MediaStream | null = null;
  private videoElement: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private canvasCtx: CanvasRenderingContext2D | null = null;
  private rafId: number | null = null;
  private isWebScanning = false;
  private webScanToken = 0;
  private lastScanAt = 0;

  async scanNative(): Promise<QrScanResult | null> {
    if (!this.isNative) {
      throw new Error('Native QR scanning is only available on mobile devices.');
    }

    const { isAvailable } = await BarcodeScanner.isAvailable();
    if (!isAvailable) {
      throw new Error('Camera barcode scanning is unavailable on this device.');
    }

    if (this.isAndroid) {
      const { available } = await BarcodeScanner.isGoogleBarcodeScannerModuleAvailable();
      if (!available) {
        void BarcodeScanner.installGoogleBarcodeScannerModule();
        throw new Error(
          'Google Barcode Scanner module is being installed. Please try again in a moment.'
        );
      }
    }

    const currentPermission = await BarcodeScanner.checkPermissions();
    let cameraState = currentPermission.camera;
    if (cameraState !== 'granted' && cameraState !== 'limited') {
      const requested = await BarcodeScanner.requestPermissions();
      cameraState = requested.camera;
    }

    if (cameraState !== 'granted' && cameraState !== 'limited') {
      throw new Error(
        'Camera permission was denied. Enable camera access or enter the phone number manually.'
      );
    }

    const result = await BarcodeScanner.scan({ formats: [BarcodeFormat.QrCode] });
    const first = result.barcodes[0];
    if (!first) {
      return null;
    }

    const rawValue = (first.displayValue || first.rawValue || '').trim();
    if (!rawValue) {
      return null;
    }

    return {
      rawValue,
      phoneNumber: extractPhoneFromQr(rawValue),
      source: 'native',
    };
  }

  async startWebScan(
    videoElement: HTMLVideoElement,
    onResult: (result: QrScanResult) => void,
    onError?: (message: string) => void
  ): Promise<void> {
    await this.stopScan();
    const scanToken = this.webScanToken;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error(
        'Camera access is unavailable in this browser. Enter the phone number manually instead.'
      );
    }

    const mediaStream = await this.requestCameraStream(scanToken);
    if (!mediaStream) {
      return;
    }

    if (scanToken !== this.webScanToken) {
      this.stopStreamTracks(mediaStream);
      return;
    }

    this.stream = mediaStream;
    this.videoElement = videoElement;
    videoElement.srcObject = mediaStream;
    videoElement.playsInline = true;
    videoElement.muted = true;

    try {
      await videoElement.play();
    } catch (error) {
      if (scanToken !== this.webScanToken) {
        this.stopStreamTracks(mediaStream);
        this.detachVideo(videoElement, mediaStream);
        return;
      }
      await this.stopScan();
      throw new Error(this.formatCameraError(error, 'preview'));
    }

    if (scanToken !== this.webScanToken) {
      this.stopStreamTracks(mediaStream);
      this.detachVideo(videoElement, mediaStream);
      return;
    }

    let detector = this.createBarcodeDetector();
    this.isWebScanning = true;
    this.lastScanAt = 0;

    const scanFrame = async (timestamp: number): Promise<void> => {
      if (!this.isWebScanning || !this.videoElement || scanToken !== this.webScanToken) {
        return;
      }

      if (
        this.videoElement.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        timestamp - this.lastScanAt >= SCAN_INTERVAL_MS
      ) {
        this.lastScanAt = timestamp;
        try {
          if (detector) {
            const barcodes = await detector.detect(this.videoElement);
            const rawValue = barcodes[0]?.rawValue?.trim() ?? '';
            if (rawValue && this.isWebScanning && scanToken === this.webScanToken) {
              await this.stopScan();
              onResult({
                rawValue,
                phoneNumber: extractPhoneFromQr(rawValue),
                source: 'barcode-detector',
              });
              return;
            }
          } else {
            const rawValue = this.decodeWithJsQr(this.videoElement);
            if (rawValue && this.isWebScanning && scanToken === this.webScanToken) {
              await this.stopScan();
              onResult({
                rawValue,
                phoneNumber: extractPhoneFromQr(rawValue),
                source: 'jsqr',
              });
              return;
            }
          }
        } catch {
          if (detector) {
            detector = null;
          } else if (onError && scanToken === this.webScanToken) {
            onError('Unable to read QR frame. Try holding the code steadier.');
          }
        }
      }

      if (this.isWebScanning && scanToken === this.webScanToken) {
        this.rafId = window.requestAnimationFrame((nextTimestamp) => {
          void scanFrame(nextTimestamp);
        });
      }
    };

    this.rafId = window.requestAnimationFrame((timestamp) => {
      void scanFrame(timestamp);
    });
  }

  async stopScan(): Promise<void> {
    this.webScanToken += 1;
    this.isWebScanning = false;

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    if (this.stream) {
      this.stopStreamTracks(this.stream);
      this.stream = null;
    }

    if (this.videoElement) {
      try {
        this.videoElement.pause();
      } catch {
        // Ignore pause errors when detaching an inactive video element.
      }
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }

    if (this.isNative) {
      try {
        await BarcodeScanner.stopScan();
      } catch {
        // Ignore when no embedded native scan session is active.
      }
    }
  }

  extractPhone(rawValue: string): string {
    return extractPhoneFromQr(rawValue);
  }

  private async requestCameraStream(scanToken: number): Promise<MediaStream | null> {
    let retriedReadable = false;
    let usedGenericConstraints = false;

    while (true) {
      const constraints: MediaStreamConstraints = usedGenericConstraints
        ? { video: true, audio: false }
        : { video: { facingMode: { ideal: 'environment' } }, audio: false };

      try {
        return await navigator.mediaDevices.getUserMedia(constraints);
      } catch (error) {
        if (scanToken !== this.webScanToken) {
          return null;
        }

        const errorName = this.getErrorName(error);
        if (errorName === 'OverconstrainedError' && !usedGenericConstraints) {
          usedGenericConstraints = true;
          continue;
        }

        // Windows webcam drivers can transiently report NotReadableError right after track.stop().
        if (errorName === 'NotReadableError' && !retriedReadable) {
          retriedReadable = true;
          await this.delay(CAMERA_RETRY_DELAY_MS);
          if (scanToken !== this.webScanToken) {
            return null;
          }
          continue;
        }

        throw new Error(this.formatCameraError(error, 'access'));
      }
    }
  }

  private stopStreamTracks(stream: MediaStream): void {
    for (const track of stream.getTracks()) {
      track.stop();
    }
  }

  private detachVideo(videoElement: HTMLVideoElement, mediaStream: MediaStream): void {
    if (this.stream === mediaStream) {
      this.stream = null;
    }
    if (this.videoElement === videoElement) {
      try {
        videoElement.pause();
      } catch {
        // Ignore pause errors on stale elements.
      }
      videoElement.srcObject = null;
      this.videoElement = null;
    }
  }

  private getErrorName(error: unknown): string {
    if (error && typeof error === 'object' && 'name' in error) {
      const name = (error as { name?: unknown }).name;
      if (typeof name === 'string') {
        return name;
      }
    }
    return '';
  }

  private formatCameraError(error: unknown, stage: 'access' | 'preview'): string {
    const errorName = this.getErrorName(error);
    switch (errorName) {
      case 'NotAllowedError':
      case 'PermissionDeniedError':
        return 'Camera permission was denied. Allow camera access or enter the phone number manually.';
      case 'NotFoundError':
      case 'DevicesNotFoundError':
        return 'No camera was found on this device. Enter the phone number manually.';
      case 'NotReadableError':
      case 'TrackStartError':
        return 'Camera is busy or in use by another tab or app. Close it and try again.';
      case 'OverconstrainedError':
      case 'ConstraintNotSatisfiedError':
        return 'Camera does not support the requested video settings. Try again or enter the phone number manually.';
      case 'AbortError':
        return 'Camera preview was interrupted. Please try scanning again.';
      default: {
        const suffix = errorName ? ` (${errorName})` : '';
        return stage === 'preview'
          ? `Unable to start camera preview${suffix}. Enter the phone number manually.`
          : `Unable to access camera${suffix}. Allow camera permission or enter the phone number manually.`;
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  private createBarcodeDetector(): BarcodeDetectorLike | null {
    const detectorCtor = (
      window as Window & { BarcodeDetector?: BarcodeDetectorConstructor }
    ).BarcodeDetector;
    if (!detectorCtor) {
      return null;
    }

    try {
      return new detectorCtor({ formats: ['qr_code'] });
    } catch {
      return null;
    }
  }

  private decodeWithJsQr(video: HTMLVideoElement): string | null {
    const width = video.videoWidth;
    const height = video.videoHeight;
    if (width <= 0 || height <= 0) {
      return null;
    }

    if (!this.canvas) {
      this.canvas = document.createElement('canvas');
      this.canvasCtx = this.canvas.getContext('2d', { willReadFrequently: true });
    }
    if (!this.canvasCtx) {
      return null;
    }

    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }

    this.canvasCtx.drawImage(video, 0, 0, width, height);
    const imageData = this.canvasCtx.getImageData(0, 0, width, height);
    const decoded = jsQR(imageData.data, width, height, { inversionAttempts: 'dontInvert' });
    return decoded?.data?.trim() || null;
  }
}
