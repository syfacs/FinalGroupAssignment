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
import { Subscription, finalize } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';
import { isVoucherExpired, parseApiDate } from '../../core/pos-utils';
import { ChaosService } from '../../whimsy/chaos.service';
import { statusTag } from '../../whimsy/status-tag';
import { RedeemedReward, SelectedCustomer, VoucherItem } from '../../models/pos.models';

const DATE_FORMAT = new Intl.DateTimeFormat('en-MY', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

// Rewards also show the time, so staff can match them with the customer's receipt
const REDEEM_FORMAT = new Intl.DateTimeFormat('en-MY', { dateStyle: 'medium', timeStyle: 'short' });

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
  readonly rewards = signal<RedeemedReward[]>([]);
  readonly section = signal<'vouchers' | 'rewards'>('vouchers');
  readonly rewardsLoading = signal(false);
  readonly rewardsError = signal('');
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

    this.loadVouchers(active.phoneNumber, this.vouchers().length === 0);
  }

  // Switches between the customer's vouchers and the rewards they redeemed
  showSection(section: 'vouchers' | 'rewards'): void {
    this.section.set(section);
    this.actionError.set('');
    this.successMessage.set('');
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

  // Formats the day a reward was redeemed
  formatRedeemDate(redeemDate: string): string {
    const parsed = parseApiDate(redeemDate);
    return parsed ? REDEEM_FORMAT.format(parsed) : 'Date unavailable';
  }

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
    const baseMessage = `Record "${voucher.name}" for ${customerLabel}?`;
    let alertEl: HTMLIonAlertElement | undefined;

    alertEl = await this.alertCtrl.create({
      header: 'Give voucher',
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
            this.submitRedemption(active.phoneNumber, voucher, staffName, staffPassword);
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

    void this.loadRewards(phoneNumber);

    this.loyaltyApi
      .getVouchersByPhone(phoneNumber)
      .pipe(
        finalize(() => {
          if (requestId === this.loadRequestId) {
            this.loading.set(false);
          }
          onDone?.();
        })
      )
      .subscribe({
        next: (vouchers) => {
          if (requestId === this.loadRequestId) {
            this.vouchers.set(vouchers.filter((item) => !this.isReward(item)));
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

  // Loads the rewards the customer redeemed. This is separate from the vouchers, so a problem here
  // never stops the cashier from giving a voucher.
  private async loadRewards(phoneNumber: string): Promise<void> {
    this.rewardsLoading.set(true);
    this.rewardsError.set('');

    try {
      const rewards = await this.loyaltyApi.getRedeemedRewards(phoneNumber);
      if (this.customer()?.phoneNumber === phoneNumber) {
        this.rewards.set(rewards);
      }
    } catch (err) {
      console.error('Could not load redeemed rewards:', err);
      this.rewardsError.set('Unable to load redeemed rewards.');
    } finally {
      this.rewardsLoading.set(false);
    }
  }

  private resetState(): void {
    this.loadRequestId++;
    this.vouchers.set([]);
    this.rewards.set([]);
    this.rewardsError.set('');
    this.section.set('vouchers');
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
