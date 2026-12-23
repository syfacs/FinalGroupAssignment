import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { CustomerVoucher } from '../../core/models/voucher.model';
import { AuthService } from '../../core/services/auth.service';
import { VoucherService } from '../../core/services/voucher.service';
import { ticketDropAnimation, ticketTearAnimation } from '../../core/utils/modal-animations';
import { isOutsideTicket } from '../../core/utils/outside-tap';
import { statusTag } from '../../whimsy/status-tag';

@Component({
  selector: 'app-vouchers',
  templateUrl: './vouchers.page.html',
  styleUrls: ['./vouchers.page.scss'],
  standalone: false,
})
export class VouchersPage {
  vouchers: CustomerVoucher[] = [];
  filterMode: 'all' | 'active' = 'active';
  isLoading = false;

  // Controls the tactile LoyalMan voucher ticket detail modal
  selectedVoucher: CustomerVoucher | null = null;
  isDetailOpen = false;
  enterAnimation = ticketDropAnimation;
  leaveAnimation = ticketTearAnimation;

  // Chooses the status object drawn for each voucher (flag, firecracker, biscuit, tombstone...)
  statusTag = statusTag;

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

  // Switches between showing Active vouchers only and showing All vouchers
  setFilter(mode: 'all' | 'active'): void {
    this.filterMode = mode;
    this.cdr.detectChanges();
  }

  // Returns the filtered list of vouchers for the currently selected pill tab
  getDisplayedVouchers(): CustomerVoucher[] {
    if (this.filterMode === 'all') {
      return this.vouchers;
    }

    const activeList: CustomerVoucher[] = [];
    for (const voucher of this.vouchers) {
      if (!voucher.isExpired && !voucher.isUsed) {
        activeList.push(voucher);
      }
    }
    return activeList;
  }

  // Counts how many vouchers are currently active (not used or expired)
  getActiveCount(): number {
    let count = 0;
    for (const voucher of this.vouchers) {
      if (!voucher.isExpired && !voucher.isUsed) {
        count++;
      }
    }
    return count;
  }

  // Loads the customer's vouchers from the API using plain async/await
  async loadVouchers(refresherEvent?: any): Promise<void> {
    const phoneNumber = this.authService.getPhoneNumber();
    if (!phoneNumber) {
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
      this.vouchers = await this.voucherService.getVouchersByPhone(phoneNumber);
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

  // Closes the ticket when the customer taps next to it
  closeOnOutsideTap(event: Event): void {
    if (isOutsideTicket(event)) {
      this.closeVoucherDetail();
    }
  }

  // Closes the ticket detail modal (starts the tear animation)
  closeVoucherDetail(): void {
    this.isDetailOpen = false;
    this.cdr.detectChanges();
  }

  // Runs after the ticket has flown away: clears the voucher so the tear animation could still show it
  forgetVoucher(): void {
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
