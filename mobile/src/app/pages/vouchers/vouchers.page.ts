import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { CustomerVoucher } from '../../core/models/voucher.model';
import { AuthService } from '../../core/services/auth.service';
import { VoucherService } from '../../core/services/voucher.service';

@Component({
  selector: 'app-vouchers',
  templateUrl: './vouchers.page.html',
  styleUrls: ['./vouchers.page.scss'],
  standalone: false,
})
export class VouchersPage {
  vouchers: CustomerVoucher[] = [];
  isLoading = false;

  // Controls the tactile LoyalMan voucher ticket detail modal
  selectedVoucher: CustomerVoucher | null = null;
  isDetailOpen = false;

  // Injects AuthService, VoucherService, ToastController, and ChangeDetectorRef
  constructor(
    private authService: AuthService,
    private voucherService: VoucherService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  // Runs every time the customer opens the Vouchers tab to load the latest vouchers
  ionViewWillEnter(): void {
    this.loadVouchers();
  }

  // Runs when the customer pulls down to refresh (ion-refresher)
  handleRefresh(event: any): void {
    this.loadVouchers(event);
  }

  // Loads the customer's vouchers from the API using plain async/await
  async loadVouchers(refresherEvent?: any): Promise<void> {
    const session = this.authService.getSession();
    if (!session || !session.phoneNumber) {
      if (refresherEvent) {
        refresherEvent.target.complete();
      }
      return;
    }

    if (!refresherEvent) {
      this.isLoading = true;
      this.cdr.detectChanges();
    }

    try {
      this.vouchers = await this.voucherService.getVouchersByPhone(session.phoneNumber);
    } catch (err) {
      console.error('Failed to load vouchers:', err);
      await this.showToast('Could not load your vouchers right now.', 'danger');
    } finally {
      this.isLoading = false;
      if (refresherEvent) {
        refresherEvent.target.complete();
      }
      this.cdr.detectChanges();
    }
  }

  // Opens the ticket detail modal when the customer taps a voucher card
  openVoucherDetail(voucher: CustomerVoucher): void {
    this.selectedVoucher = voucher;
    this.isDetailOpen = true;
    this.cdr.detectChanges();
  }

  // Closes the ticket detail modal and clears the selected voucher
  closeVoucherDetail(): void {
    this.isDetailOpen = false;
    this.selectedVoucher = null;
    this.cdr.detectChanges();
  }

  // Displays a brief bottom toast notification for user feedback
  private async showToast(message: string, color: 'success' | 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      color,
      duration: 2500,
      position: 'bottom',
    });
    await toast.present();
  }
}
