import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  pricetagOutline,
  receiptOutline,
} from 'ionicons/icons';
import { Subscription, finalize } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';
import { calculatePoints } from '../../core/pos-utils';
import { ChaosService } from '../../whimsy/chaos.service';
import { ImpMood } from '../../whimsy/imp.component';
import { RecordSaleAndPointsResult, SelectedCustomer } from '../../models/pos.models';
import { tierTag } from '../../whimsy/status-tag';

@Component({
  selector: 'app-sale',
  templateUrl: './sale.page.html',
  styleUrls: ['./sale.page.scss'],
  standalone: false,
})
export class SalePage implements OnDestroy {
  readonly tierTag = tierTag; // Chooses the ribbon colour for the tier
  private readonly posState = inject(PosStateService);
  private readonly loyaltyApi = inject(LoyaltyApiService);
  private readonly router = inject(Router);
  private readonly toastCtrl = inject(ToastController);
  private readonly chaos = inject(ChaosService);

  private readonly customerSub: Subscription;
  private lastCustomerPhone = '';

  readonly customer = signal<SelectedCustomer | null>(this.posState.selectedCustomer);
  readonly amountText = signal('');
  readonly staffName = signal(this.posState.staffName);
  readonly staffPassword = signal('');
  readonly submitting = signal(false);
  readonly amountError = signal('');
  readonly staffError = signal('');
  readonly errorMessage = signal('');
  readonly successResult = signal<RecordSaleAndPointsResult | null>(null);

  readonly isTypingPassword = signal(false);

  // Picks the imp's face from what is happening on the form
  readonly impMood = computed<ImpMood>(() => {
    if (this.isTypingPassword()) {
      return 'shy';
    }
    if (this.errorMessage()) {
      return 'sad';
    }
    if (this.amountError() || this.staffError()) {
      return 'laugh';
    }
    return this.successResult() || this.previewPoints() > 0 ? 'happy' : 'idle';
  });

  readonly parsedAmount = computed(() => {
    const raw = this.amountText().trim();
    if (!raw) {
      return NaN;
    }
    return Number(raw);
  });

  readonly previewPoints = computed(() => calculatePoints(this.parsedAmount()));

  readonly successHeadline = computed(() => {
    const result = this.successResult();
    if (!result) {
      return '';
    }
    if (result.expectedPoints > 0) {
      return `${result.expectedPoints} points added — new balance: ${result.newTotalPoints} pts`;
    }
    return `Sale recorded (RM${result.amount.toFixed(2)}) — balance: ${result.newTotalPoints} pts`;
  });

  readonly successDetail = computed(() => {
    const result = this.successResult();
    if (!result) {
      return '';
    }
    const base = `RM${result.amount.toFixed(2)} sale saved (Ref: ${result.referenceNumber}).`;
    if (result.expectedPoints === 0) {
      return `${base} Bills below RM1 earn 0 points.`;
    }
    if (result.usedAssignPoint && result.autoCreditedPoints > 0) {
      return `${base} ${result.autoCreditedPoints} pts credited with the sale and ${result.assignedPoints} pts added via point assignment.`;
    }
    if (result.usedAssignPoint) {
      return `${base} ${result.assignedPoints} pts added via point assignment.`;
    }
    return `${base} ${result.autoCreditedPoints} pts credited automatically with the sale.`;
  });

  constructor() {
    addIcons({
      alertCircleOutline,
      pricetagOutline,
      receiptOutline,
    });

    this.lastCustomerPhone = this.posState.selectedCustomer?.phoneNumber ?? '';
    this.customerSub = this.posState.selectedCustomer$.subscribe((selected) => {
      const nextPhone = selected?.phoneNumber ?? '';
      if (nextPhone !== this.lastCustomerPhone) {
        this.lastCustomerPhone = nextPhone;
        this.resetFormAndFeedback(false);
      }
      this.customer.set(selected);
    });
  }

  ionViewWillEnter(): void {
    if (!this.staffName().trim() && this.posState.staffName) {
      this.staffName.set(this.posState.staffName);
    }
  }

  ngOnDestroy(): void {
    this.customerSub.unsubscribe();
  }

  onAmountInput(value: string): void {
    this.amountText.set(value);
    if (this.amountError()) {
      this.amountError.set('');
    }
    if (this.errorMessage()) {
      this.errorMessage.set('');
    }
  }

  onStaffNameInput(value: string): void {
    this.staffName.set(value);
    if (this.staffError()) {
      this.staffError.set('');
    }
  }

  onStaffPasswordInput(value: string): void {
    this.staffPassword.set(value);
    if (this.staffError()) {
      this.staffError.set('');
    }
    if (this.errorMessage()) {
      this.errorMessage.set('');
    }
  }

  submitSale(): void {
    if (this.submitting()) {
      return;
    }

    const activeCustomer = this.customer();
    if (!activeCustomer) {
      this.errorMessage.set('Select a customer first.');
      return;
    }

    this.amountError.set('');
    this.staffError.set('');
    this.errorMessage.set('');

    const amount = this.parsedAmount();
    const normalizedAmount = Number.isFinite(amount) ? Math.round(amount * 100) / 100 : NaN;
    if (!Number.isFinite(normalizedAmount) || normalizedAmount < 0.01) {
      this.amountError.set('Enter a bill amount greater than RM0.00.');
      return;
    }

    const trimmedStaff = this.staffName().trim();
    const password = this.staffPassword();
    if (!trimmedStaff || !password) {
      this.staffError.set('Enter both staff name and staff password.');
      return;
    }

    this.submitting.set(true);
    this.successResult.set(null);

    this.loyaltyApi
      .recordCashSaleAndPoints({
        phoneNumber: activeCustomer.phoneNumber,
        amount: normalizedAmount,
        staffName: trimmedStaff,
        staffPassword: password,
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (result) => {
          this.posState.setStaffName(trimmedStaff);
          this.posState.updateSelectedCustomerPoints(result.newTotalPoints);
          this.successResult.set(result);
          this.chaos.party();
          this.amountText.set('');
          this.staffPassword.set('');
          void this.presentToast(
            result.expectedPoints > 0
              ? `${result.expectedPoints} points added — new balance: ${result.newTotalPoints} pts`
              : `Sale recorded — balance: ${result.newTotalPoints} pts`,
            'success'
          );
        },
        error: (err: unknown) => {
          const message =
            err instanceof Error && err.message
              ? err.message
              : 'Unable to record sale and points.';
          this.errorMessage.set(message);
        },
      });
  }

  goToFind(): void {
    void this.router.navigateByUrl('/find');
  }

  goToVouchers(): void {
    void this.router.navigateByUrl('/member/vouchers');
  }

  goToTransactions(): void {
    void this.router.navigateByUrl('/member/transactions');
  }

  private resetFormAndFeedback(clearAmount: boolean): void {
    if (clearAmount) {
      this.amountText.set('');
    }
    this.staffPassword.set('');
    this.amountError.set('');
    this.staffError.set('');
    this.errorMessage.set('');
    this.successResult.set(null);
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
