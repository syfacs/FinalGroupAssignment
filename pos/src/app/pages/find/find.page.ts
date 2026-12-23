import { ChangeDetectorRef, Component, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular/lazy';
import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  checkmarkCircleOutline,
  chevronForwardOutline,
  closeOutline,
  logOutOutline,
  personOutline,
  qrCodeOutline,
  searchOutline,
} from 'ionicons/icons';
import { catchError, finalize, map, of, switchMap } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';
import { parseRewardQr } from '../../core/pos-utils';
import { QrScannerService } from '../../core/qr-scanner.service';
import { ImpMood } from '../../whimsy/imp.component';
import { tierTag } from '../../whimsy/status-tag';
import { QrScanResult, SelectedCustomer } from '../../models/pos.models';

@Component({
  selector: 'app-find',
  templateUrl: './find.page.html',
  styleUrls: ['./find.page.scss'],
  standalone: false,
})
export class FindPage implements OnDestroy {
  private readonly loyaltyApi = inject(LoyaltyApiService);
  private readonly posState = inject(PosStateService);
  private readonly qrScanner = inject(QrScannerService);
  private readonly alertCtrl = inject(AlertController);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly merchant$ = this.posState.merchant$;
  readonly selectedCustomer$ = this.posState.selectedCustomer$;

  readonly tierTag = tierTag; // Chooses the ribbon colour for the tier

  phoneNumber = '';
  foundCustomer: SelectedCustomer | null = null;
  errorMessage = '';
  scannerError = '';
  isScanning = false;
  isModalClosing = false;
  isLookingUp = false;
  lookupSource: 'qr' | 'phone' | null = null;
  isWebScannerOpen = false;

  private webScannerSessionId = 0;

  constructor() {
    addIcons({
      alertCircleOutline,
      checkmarkCircleOutline,
      chevronForwardOutline,
      closeOutline,
      logOutOutline,
      personOutline,
      qrCodeOutline,
      searchOutline,
    });
  }

  // Picks the imp's face: cheers for a found customer, cries when something went wrong
  get impMood(): ImpMood {
    if (this.errorMessage) {
      return 'sad';
    }
    if (this.isLookingUp) {
      return 'peek';
    }
    return this.foundCustomer ? 'happy' : 'idle';
  }

  ionViewWillEnter(): void {
    if (!this.isWebScannerOpen && this.isModalClosing) {
      this.isModalClosing = false;
      this.cdr.markForCheck();
    }
  }

  ionViewWillLeave(): void {
    this.closeWebScanner();
  }

  ngOnDestroy(): void {
    this.webScannerSessionId += 1;
    void this.qrScanner.stopScan();
  }

  async onScanQrClick(): Promise<void> {
    if (this.isScanning || this.isLookingUp || this.isModalClosing) {
      return;
    }

    this.errorMessage = '';
    this.scannerError = '';

    if (this.qrScanner.isNative) {
      this.isScanning = true;
      this.cdr.markForCheck();
      try {
        const result = await this.qrScanner.scanNative();
        this.isScanning = false;
        if (!result) {
          this.cdr.markForCheck();
          return;
        }
        if (!result.phoneNumber) {
          this.errorMessage = 'No phone number found in QR code.';
          this.cdr.markForCheck();
          return;
        }
        this.lookupScannedCustomer(result);
      } catch (error: unknown) {
        this.isScanning = false;
        this.errorMessage =
          error instanceof Error && error.message
            ? error.message
            : 'Unable to open camera scanner. Enter the phone number manually.';
        this.cdr.markForCheck();
      }
      return;
    }

    this.webScannerSessionId += 1;
    this.isWebScannerOpen = true;
    this.isScanning = true;
    this.cdr.markForCheck();
  }

  async onScannerPresented(event: Event): Promise<void> {
    if (!this.isWebScannerOpen) {
      return;
    }

    const sessionId = this.webScannerSessionId;
    const modalEl = event.target instanceof HTMLElement ? event.target : null;
    const videoElement = modalEl?.querySelector('video') ?? null;
    if (!videoElement) {
      this.closeWebScanner();
      this.errorMessage = 'Unable to start camera preview. Enter the phone number manually.';
      this.cdr.markForCheck();
      return;
    }

    try {
      await this.qrScanner.startWebScan(
        videoElement,
        (result: QrScanResult) => this.handleWebScanResult(sessionId, result),
        (message: string) => {
          if (sessionId !== this.webScannerSessionId) {
            return;
          }
          this.scannerError = message;
          this.cdr.markForCheck();
        }
      );

      // Stop the stream immediately if the modal closed while camera permission resolved.
      if (!this.isWebScannerOpen || sessionId !== this.webScannerSessionId) {
        await this.qrScanner.stopScan();
      }
    } catch (error: unknown) {
      if (sessionId !== this.webScannerSessionId) {
        return;
      }
      this.closeWebScanner();
      this.errorMessage =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to access camera. Enter the phone number manually.';
      this.cdr.markForCheck();
    }
  }

  onScannerDismissed(): void {
    this.closeWebScanner(true);
  }

  closeWebScanner(fromDismiss = false): void {
    const wasOpen = this.isWebScannerOpen;
    const hadSession = wasOpen || this.isScanning;
    this.webScannerSessionId += 1;
    this.isWebScannerOpen = false;
    this.isScanning = false;
    this.scannerError = '';
    this.isModalClosing = fromDismiss ? false : wasOpen || this.isModalClosing;
    if (hadSession) {
      void this.qrScanner.stopScan();
    }
    this.cdr.markForCheck();
  }

  onFindByPhone(): void {
    if (this.isLookingUp || this.isScanning || this.isModalClosing) {
      return;
    }

    const trimmedPhone = this.phoneNumber.trim();
    if (!trimmedPhone) {
      this.errorMessage = 'Enter a phone number.';
      this.cdr.markForCheck();
      return;
    }

    this.errorMessage = '';
    this.foundCustomer = null;
    this.isLookingUp = true;
    this.lookupSource = 'phone';
    this.cdr.markForCheck();

    // FindMemberByPhone omits wallet fields (Point/Balance), so enrich with GetMemberDetails.
    this.loyaltyApi
      .findMemberByPhone(trimmedPhone)
      .pipe(
        switchMap((customer) =>
          this.loyaltyApi.getMemberDetails(customer.phoneNumber).pipe(
            map((details) => this.mergeCustomerDetails(customer, details)),
            catchError(() => of(customer))
          )
        ),
        finalize(() => {
          this.isLookingUp = false;
          this.lookupSource = null;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (customer) => {
          this.foundCustomer = customer;
          this.cdr.markForCheck();
        },
        error: (error: unknown) => {
          this.errorMessage =
            error instanceof Error && error.message ? error.message : 'Customer not found';
          this.cdr.markForCheck();
        },
      });
  }

  selectCustomer(customer: SelectedCustomer): void {
    this.posState.scannedRewardId = '';
    this.posState.setSelectedCustomer(customer);
    void this.router.navigateByUrl('/member/sale');
  }

  clearActiveCustomer(): void {
    const activePhone = this.posState.selectedCustomer?.phoneNumber;
    this.posState.clearSelectedCustomer();
    if (activePhone && this.foundCustomer?.phoneNumber === activePhone) {
      this.foundCustomer = null;
    }
    this.cdr.markForCheck();
  }

  async confirmLogout(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Log out?',
      message: 'You will need to sign in again to continue serving customers.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Log out',
          role: 'destructive',
          handler: () => {
            this.closeWebScanner();
            this.posState.logout();
            void this.router.navigateByUrl('/login', { replaceUrl: true });
          },
        },
      ],
    });
    await alert.present();
  }

  private handleWebScanResult(sessionId: number, result: QrScanResult): void {
    if (sessionId !== this.webScannerSessionId) {
      return;
    }
    this.closeWebScanner();

    if (!result.phoneNumber) {
      this.errorMessage = 'No phone number found in QR code.';
      this.cdr.markForCheck();
      return;
    }

    this.phoneNumber = result.phoneNumber;
    this.lookupScannedCustomer(result);
  }

  // Finds the scanned customer. A reward QR code goes straight to that reward for approval.
  private lookupScannedCustomer(result: QrScanResult): void {
    const rewardQr = parseRewardQr(result.rawValue);
    this.errorMessage = '';
    this.foundCustomer = null;
    this.isLookingUp = true;
    this.lookupSource = 'qr';
    this.cdr.markForCheck();

    this.loyaltyApi
      .scanMemberByPhone(result.phoneNumber)
      .pipe(
        finalize(() => {
          this.isLookingUp = false;
          this.lookupSource = null;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (customer) => {
          this.foundCustomer = customer;
          this.phoneNumber = customer.phoneNumber;
          if (rewardQr) {
            this.posState.setSelectedCustomer(customer);
            this.posState.scannedRewardId = rewardQr.rewardId;
            void this.router.navigateByUrl('/member/vouchers');
          }
          this.cdr.markForCheck();
        },
        error: (error: unknown) => {
          this.errorMessage =
            error instanceof Error && error.message ? error.message : 'Customer not found';
          this.cdr.markForCheck();
        },
      });
  }

  private mergeCustomerDetails(
    base: SelectedCustomer,
    details: SelectedCustomer
  ): SelectedCustomer {
    return {
      ...base,
      ...details,
      userId: details.userId || base.userId,
      name: details.name || base.name,
      email: details.email || base.email,
      phoneNumber: details.phoneNumber || base.phoneNumber,
      birthDate: details.birthDate || base.birthDate,
      tier: details.tier || base.tier,
      accountStatus: details.accountStatus || base.accountStatus,
      referralCode: details.referralCode || base.referralCode,
      image: details.image || base.image,
      notificationStatus: details.notificationStatus ?? base.notificationStatus,
    };
  }
}
