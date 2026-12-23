import { Component, OnDestroy, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, RefresherCustomEvent, ToastController } from '@ionic/angular/lazy';
import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  calendarOutline,
  giftOutline,
  ticketOutline,
} from 'ionicons/icons';
import { Subscription, finalize, firstValueFrom, forkJoin } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';
import { isVoucherExpired, parseApiDate } from '../../core/pos-utils';
import { ChaosService } from '../../whimsy/chaos.service';
import { statusTag } from '../../whimsy/status-tag';
import { SelectedCustomer, VoucherItem } from '../../models/pos.models';

const DATE_FORMAT = new Intl.DateTimeFormat('en-MY', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

@Component({
  selector: 'app-vouchers',
  templateUrl: './vouchers.page.html',
  styleUrls: ['./vouchers.page.scss'],
  standalone: false,
})
export class VouchersPage implements OnDestroy {
  private readonly posState = inject(PosStateService);
  private readonly loyaltyApi = inject(LoyaltyApiService);
  private readonly router = inject(Router);
  private readonly alertCtrl = inject(AlertController);
  private readonly toastCtrl = inject(ToastController);
  private readonly chaos = inject(ChaosService);

  private readonly customerSub: Subscription;
  private lastCustomerPhone = '';
  private loadRequestId = 0;

  readonly customer = signal<SelectedCustomer | null>(this.posState.selectedCustomer);
  readonly vouchers = signal<VoucherItem[]>([]);
  readonly rewards = signal<VoucherItem[]>([]);
  readonly section = signal<'vouchers' | 'rewards'>('vouchers');
  readonly scannedRewardId = signal('');
  readonly loading = signal(false);
  readonly loadError = signal('');
  readonly actionError = signal('');
  readonly successMessage = signal('');
  readonly redeemingKey = signal<string | null>(null);
  readonly failedImages = signal<Record<string, true>>({});

  constructor() {
    addIcons({
      alertCircleOutline,
      calendarOutline,
          giftOutline,
          ticketOutline,
    });

    this.lastCustomerPhone = this.posState.selectedCustomer?.phoneNumber ?? '';
    this.customerSub = this.posState.selectedCustomer$.subscribe((selected) => {
      const nextPhone = selected?.phoneNumber ?? '';
      if (nextPhone !== this.lastCustomerPhone) {
        this.lastCustomerPhone = nextPhone;
        this.resetState();
      }
      this.customer.set(selected);
    });
  }

  ionViewWillEnter(): void {
    const active = this.customer();
    if (!active) {
      return;
    }

    // A reward QR code was scanned: open the Rewards list with that reward
    if (this.posState.scannedRewardId) {
      this.successMessage.set('');
      this.actionError.set('');
      this.scannedRewardId.set(this.posState.scannedRewardId);
      this.posState.scannedRewardId = '';
      this.section.set('rewards');
    }

    this.loadVouchers(active.phoneNumber, this.vouchers().length === 0);
    void this.refreshPoints(active.phoneNumber);
  }

  // Switches between the customer's vouchers and the reward they redeemed
  showSection(section: 'vouchers' | 'rewards'): void {
    this.section.set(section);
    this.actionError.set('');
    this.successMessage.set('');
  }

  // Returns the list of the chosen section. Only the reward from the customer's own QR code is
  // listed, so staff can never choose to spend a customer's points.
  visibleItems(): VoucherItem[] {
    if (this.section() === 'vouchers') {
      return this.vouchers();
    }
    return this.rewards().filter((item) => item.rewardId === this.scannedRewardId());
  }

  // Returns true when a reward QR code was scanned but that reward is not on the list
  isScannedRewardMissing(): boolean {
    const id = this.scannedRewardId();
    return id !== '' && !this.loading() && !this.rewards().some((item) => item.rewardId === id);
  }

  // Returns how many points the customer still needs for a reward (vouchers cost nothing here)
  missingPoints(item: VoucherItem): number {
    if (!this.isReward(item)) {
      return 0;
    }
    return Math.max(0, item.point - (this.customer()?.point ?? 0));
  }

  ngOnDestroy(): void {
    this.customerSub.unsubscribe();
  }

  refreshVouchers(event: RefresherCustomEvent): void {
    const active = this.customer();
    if (!active) {
      void event.target.complete();
      return;
    }
    this.loadVouchers(active.phoneNumber, false, () => void event.target.complete());
  }

  retryLoad(): void {
    const active = this.customer();
    if (active) {
      this.loadVouchers(active.phoneNumber, true);
    }
  }

  voucherKey(voucher: VoucherItem): string {
    return `${voucher.rewardId || 'item'}-${voucher.id}`;
  }

  isReward(voucher: VoucherItem): boolean {
    return voucher.type.trim().toLowerCase() === 'reward';
  }

  isExpired(voucher: VoucherItem): boolean {
    return voucher.isExpired || isVoucherExpired(voucher.expireDate, voucher.status);
  }

  statusLabel(voucher: VoucherItem): string {
    if (this.isExpired(voucher)) {
      return 'Expired';
    }
    return voucher.status.trim() || 'Active';
  }

  // Chooses the status object drawn for each voucher (flag, biscuit, tombstone...)
  readonly statusTag = statusTag;

  formatExpiry(expireDate: string): string {
    const parsed = parseApiDate(expireDate);
    if (!parsed) {
      return expireDate.trim() || 'No expiry date';
    }
    return DATE_FORMAT.format(parsed);
  }

  markImageFailed(voucher: VoucherItem): void {
    const key = this.voucherKey(voucher);
    if (this.failedImages()[key]) {
      return;
    }
    this.failedImages.set({ ...this.failedImages(), [key]: true });
  }

  hasThumbnail(voucher: VoucherItem): boolean {
    return !!voucher.imageUrl && !this.failedImages()[this.voucherKey(voucher)];
  }

  async confirmGiveVoucher(voucher: VoucherItem): Promise<void> {
    if (this.redeemingKey() !== null) {
      return;
    }

    const active = this.customer();
    if (!active) {
      this.actionError.set('Select a customer first.');
      return;
    }

    if (this.isExpired(voucher)) {
      this.actionError.set(`"${voucher.name}" has expired and cannot be given.`);
      return;
    }

    this.actionError.set('');
    const customerLabel = active.name || active.phoneNumber;
    const isReward = this.isReward(voucher);
    const baseMessage = isReward
      ? `Give "${voucher.name}" to ${customerLabel}? They chose to redeem it for ${voucher.point} points.`
      : `Record "${voucher.name}" for ${customerLabel}?`;
    let alertEl: HTMLIonAlertElement | undefined;

    alertEl = await this.alertCtrl.create({
      header: isReward ? 'Give reward' : 'Give voucher',
      message: baseMessage,
      inputs: [
        {
          name: 'staffName',
          type: 'text',
          placeholder: 'Staff name',
          value: this.posState.staffName,
          attributes: { autocomplete: 'name' },
        },
        {
          name: 'staffPassword',
          type: 'password',
          placeholder: 'Staff password',
          attributes: { autocomplete: 'off' },
        },
      ],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Confirm',
          handler: (data: { staffName?: string; staffPassword?: string }) => {
            const staffName = (data?.staffName ?? '').trim();
            const staffPassword = data?.staffPassword ?? '';
            if (!staffName || !staffPassword) {
              if (alertEl) {
                alertEl.message = `${baseMessage} Please enter both staff name and staff password.`;
              }
              return false;
            }
            if (isReward) {
              void this.submitReward(active.phoneNumber, voucher, staffName, staffPassword);
            } else {
              this.submitRedemption(active.phoneNumber, voucher, staffName, staffPassword);
            }
            return true;
          },
        },
      ],
    });

    await alertEl.present();
  }

  goToFind(): void {
    void this.router.navigateByUrl('/find');
  }

  // Gives the reward the customer redeemed and shows the balance the API returns
  private async submitReward(
    phoneNumber: string,
    reward: VoucherItem,
    staffName: string,
    staffPassword: string
  ): Promise<void> {
    // Points may only be used with the customer's own QR code
    if (reward.rewardId !== this.scannedRewardId()) {
      this.actionError.set("Scan the customer's reward QR code first.");
      return;
    }

    this.redeemingKey.set(this.voucherKey(reward));
    this.actionError.set('');
    this.successMessage.set('');

    try {
      const result = await this.loyaltyApi.redeemReward({
        reward,
        phoneNumber,
        staffName,
        staffPassword,
      });
      this.posState.setStaffName(staffName);
      this.posState.updateSelectedCustomerPoints(result.newTotalPoints);
      this.scannedRewardId.set('');
      this.successMessage.set(
        `Reward recorded: ${reward.name} (Ref: ${result.referenceNumber}). The customer has ${result.newTotalPoints} points left.`
      );
      this.chaos.party();
      void this.presentToast(`Reward recorded (Ref: ${result.referenceNumber})`, 'success');
    } catch (err) {
      this.actionError.set(
        err instanceof Error && err.message ? err.message : 'Unable to give reward.'
      );
      void this.refreshPoints(phoneNumber);
    } finally {
      this.redeemingKey.set(null);
    }
  }

  // Reads the latest balance from the API so "not enough points" is always right
  private async refreshPoints(phoneNumber: string): Promise<void> {
    try {
      const details = await firstValueFrom(this.loyaltyApi.getMemberDetails(phoneNumber));
      if (details.point !== null && this.customer()?.phoneNumber === phoneNumber) {
        this.posState.updateSelectedCustomerPoints(details.point);
      }
    } catch (err) {
      console.error('Could not refresh the customer points:', err);
    }
  }

  private submitRedemption(
    phoneNumber: string,
    voucher: VoucherItem,
    staffName: string,
    staffPassword: string
  ): void {
    if (this.isExpired(voucher)) {
      this.actionError.set(`"${voucher.name}" has expired and cannot be given.`);
      return;
    }

    const key = this.voucherKey(voucher);
    this.redeemingKey.set(key);
    this.actionError.set('');
    this.successMessage.set('');

    this.loyaltyApi
      .redeemVoucher({
        rewardId: voucher.rewardId,
        phoneNumber,
        staffName,
        staffPassword,
        voucher,
      })
      .pipe(finalize(() => this.redeemingKey.set(null)))
      .subscribe({
        next: (result) => {
          this.posState.setStaffName(staffName);
          const message = `Voucher recorded — ${voucher.name} (Ref: ${result.referenceNumber}).`;
          this.successMessage.set(message);
          this.chaos.party();
          void this.presentToast(`Voucher recorded (Ref: ${result.referenceNumber})`, 'success');
          this.loadVouchers(phoneNumber, false);
        },
        error: (err: unknown) => {
          const message =
            err instanceof Error && err.message ? err.message : 'Unable to record voucher.';
          this.actionError.set(message);
        },
      });
  }

  private loadVouchers(phoneNumber: string, showSpinner: boolean, onDone?: () => void): void {
    const requestId = ++this.loadRequestId;
    if (showSpinner) {
      this.loading.set(true);
    }
    this.loadError.set('');

    forkJoin([this.loyaltyApi.getVouchersByPhone(phoneNumber), this.loyaltyApi.getRewards()])
      .pipe(
        finalize(() => {
          if (requestId === this.loadRequestId) {
            this.loading.set(false);
          }
          onDone?.();
        })
      )
      .subscribe({
        next: ([vouchers, rewards]) => {
          if (requestId === this.loadRequestId) {
            this.vouchers.set(vouchers.filter((item) => !this.isReward(item)));
            this.rewards.set(rewards);
          }
        },
        error: (err: unknown) => {
          if (requestId === this.loadRequestId) {
            const message =
              err instanceof Error && err.message ? err.message : 'Unable to load vouchers.';
            this.loadError.set(message);
          }
        },
      });
  }

  private resetState(): void {
    this.loadRequestId++;
    this.vouchers.set([]);
    this.rewards.set([]);
    this.section.set('vouchers');
    this.scannedRewardId.set('');
    this.loading.set(false);
    this.loadError.set('');
    this.actionError.set('');
    this.successMessage.set('');
    this.redeemingKey.set(null);
    this.failedImages.set({});
  }

  private async presentToast(message: string, color: 'success' | 'danger'): Promise<void> {
    const toast = await this.toastCtrl.create({
      message,
      color,
      duration: 2800,
      position: 'bottom',
    });
    await toast.present();
  }
}
