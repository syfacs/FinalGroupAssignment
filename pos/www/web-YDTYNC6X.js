import {
  BarcodeValueType,
  LensFacing,
  WebPlugin
} from "./chunk-L6EDLRAI.js";
import "./chunk-NTFRDR5S.js";

// node_modules/@capacitor-mlkit/barcode-scanning/dist/esm/web.js
var BarcodeScannerWeb = class _BarcodeScannerWeb extends WebPlugin {
  constructor() {
    super(...arguments);
    this._isSupported = "BarcodeDetector" in window;
    this.errorVideoElementMissing = "videoElement must be provided.";
    this.errorBlobMissing = "blob must be provided.";
    this.eventBarcodesScanned = "barcodesScanned";
  }
  async startScan(options) {
    var _a;
    if (!this._isSupported) {
      throw this.unavailable(_BarcodeScannerWeb.errorUnavailable);
    }
    if (!((_a = navigator.mediaDevices) === null || _a === void 0 ? void 0 : _a.getUserMedia)) {
      throw this.unavailable(_BarcodeScannerWeb.errorUnavailable);
    }
    if (!(options === null || options === void 0 ? void 0 : options.videoElement)) {
      throw new Error(this.errorVideoElementMissing);
    }
    this.videoElement = options.videoElement;
    this.stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: {
          ideal: (options === null || options === void 0 ? void 0 : options.lensFacing) === LensFacing.Front ? "user" : "environment"
        }
      },
      audio: false
    });
    options.videoElement.srcObject = this.stream;
    await options.videoElement.play();
    const barcodeDetector = new BarcodeDetector();
    this.intervalId = window.setInterval(async () => {
      if (!options.videoElement) {
        return;
      }
      const barcodes = await barcodeDetector.detect(options.videoElement);
      if (barcodes.length === 0) {
        return;
      } else {
        this.handleScannedBarcodes(barcodes);
      }
    }, 500);
  }
  async stopScan() {
    if (!this._isSupported) {
      throw this.unavailable(_BarcodeScannerWeb.errorUnavailable);
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = void 0;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = void 0;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
      this.videoElement = void 0;
    }
  }
  async readBarcodesFromImage(options) {
    var _a;
    if (!this._isSupported) {
      throw this.unavailable(_BarcodeScannerWeb.errorUnavailable);
    }
    if (!options.blob) {
      throw new Error(this.errorBlobMissing);
    }
    const formats = (_a = options.formats) === null || _a === void 0 ? void 0 : _a.map((format) => format.toLowerCase());
    const barcodeDetector = new BarcodeDetector((formats === null || formats === void 0 ? void 0 : formats.length) ? { formats } : void 0);
    const imageBitmap = await createImageBitmap(options.blob);
    const detectedBarcodes = await barcodeDetector.detect(imageBitmap);
    return {
      barcodes: this.convertDetectedBarcodesToBarcodes(detectedBarcodes)
    };
  }
  async scan() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async isAvailable() {
    return { isAvailable: this._isSupported };
  }
  async isSupported() {
    return { supported: this._isSupported };
  }
  async enableTorch() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async disableTorch() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async toggleTorch() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async isTorchEnabled() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async isTorchAvailable() {
    return { available: false };
  }
  async setZoomRatio(_options) {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async getZoomRatio() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async getMinZoomRatio() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async getMaxZoomRatio() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async openSettings() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async isGoogleBarcodeScannerModuleAvailable() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async installGoogleBarcodeScannerModule() {
    throw this.unimplemented(_BarcodeScannerWeb.errorUnimplemented);
  }
  async checkPermissions() {
    try {
      const result = await navigator.permissions.query({
        name: "camera"
      });
      return {
        camera: result.state
      };
    } catch (_a) {
      return {
        camera: "prompt"
      };
    }
  }
  async requestPermissions() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach((track) => track.stop());
      return {
        camera: "granted"
      };
    } catch (_a) {
      return {
        camera: "denied"
      };
    }
  }
  handleScannedBarcodes(barcodes) {
    const result = {
      barcodes: this.convertDetectedBarcodesToBarcodes(barcodes)
    };
    this.notifyListeners(this.eventBarcodesScanned, result);
  }
  convertDetectedBarcodesToBarcodes(barcodes) {
    return barcodes.map((barcode) => ({
      cornerPoints: [
        [barcode.cornerPoints[0].x, barcode.cornerPoints[0].y],
        [barcode.cornerPoints[1].x, barcode.cornerPoints[1].y],
        [barcode.cornerPoints[2].x, barcode.cornerPoints[2].y],
        [barcode.cornerPoints[3].x, barcode.cornerPoints[3].y]
      ],
      displayValue: barcode.rawValue,
      rawValue: barcode.rawValue,
      format: barcode.format.toUpperCase(),
      valueType: BarcodeValueType.Unknown
    }));
  }
};
BarcodeScannerWeb.errorUnavailable = "This method is not available on this device.";
BarcodeScannerWeb.errorUnimplemented = "Not implemented on web.";
export {
  BarcodeScannerWeb
};
//# debugId=41346820-6b8a-5b06-a677-e2dd6ec84350
//# sourceMappingURL=web-YDTYNC6X.js.map
