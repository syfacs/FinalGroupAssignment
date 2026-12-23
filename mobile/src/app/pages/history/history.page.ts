import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { TransactionRecord } from '../../core/models/history.model';
import { AuthService } from '../../core/services/auth.service';
import { HistoryService } from '../../core/services/history.service';
import { ticketDropAnimation, ticketTearAnimation } from '../../core/utils/modal-animations';
import { isOutsideTicket } from '../../core/utils/outside-tap';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: false,
})
export class HistoryPage {
  transactions: TransactionRecord[] = [];
  filterMode: 'all' | 'earned' | 'used' = 'all';
  isLoading = false;

  // Controls the LoyalMan stamped receipt detail modal
  selectedTransaction: TransactionRecord | null = null;
  isDetailOpen = false;
  enterAnimation = ticketDropAnimation;
  leaveAnimation = ticketTearAnimation;

  // Injects AuthService, HistoryService, ToastController, and ChangeDetectorRef
  constructor(
    private authService: AuthService,
    private historyService: HistoryService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  // Runs every time the customer opens the History tab to load the latest records
  ionViewWillEnter(): void {
    this.loadHistory();
  }

  // Runs when the customer pulls down to refresh (ion-refresher)
  handleRefresh(event: any): void {
    this.loadHistory(event);
  }

  // Switches between All, + Earned (positive points), and - Used (negative points)
  setFilter(mode: 'all' | 'earned' | 'used'): void {
    this.filterMode = mode;
    this.cdr.detectChanges();
  }

  // Returns the transactions matching the currently selected filter pill
  getDisplayedTransactions(): TransactionRecord[] {
    if (this.filterMode === 'all') {
      return this.transactions;
    }

    const filtered: TransactionRecord[] = [];
    for (const item of this.transactions) {
      if (this.filterMode === 'earned' && item.points > 0) {
        filtered.push(item);
      } else if (this.filterMode === 'used' && item.points < 0) {
        filtered.push(item);
      }
    }
    return filtered;
  }

  // Counts how many transactions added points (+ Earned)
  getEarnedCount(): number {
    let count = 0;
    for (const item of this.transactions) {
      if (item.points > 0) {
        count++;
      }
    }
    return count;
  }

  // Counts how many transactions deducted points (- Used)
  getUsedCount(): number {
    let count = 0;
    for (const item of this.transactions) {
      if (item.points < 0) {
        count++;
      }
    }
    return count;
  }

  // Returns a clear empty-state headline based on whether all history or only a filter is empty
  getEmptyTitle(): string {
    if (this.transactions.length === 0) {
      return 'No transactions yet.';
    }
    if (this.filterMode === 'earned') {
      return 'No earned point records yet.';
    }
    return 'No deducted point records yet.';
  }

  // Loads transaction history from the API using plain async/await and updates the screen
  async loadHistory(refresherEvent?: any): Promise<void> {
    const phoneNumber = this.authService.getPhoneNumber();
    if (!phoneNumber) {
      if (refresherEvent) {
        refresherEvent.target.complete();
      }
      return;
    }

    // Only show the center loading spinner when not already using pull-to-refresh
    if (!refresherEvent) {
      this.isLoading = true;
      this.cdr.detectChanges();
    }

    try {
      this.transactions = await this.historyService.getHistoryByPhone(phoneNumber);
    } catch (err) {
      console.error('Failed to load transaction history:', err);
      await this.showToast('Could not load transaction history.', 'danger');
    } finally {
      this.isLoading = false;
      if (refresherEvent) {
        refresherEvent.target.complete();
      }
      this.cdr.detectChanges();
    }
  }

  // Opens the stamped receipt detail modal when the customer taps a history card
  openTransactionDetail(item: TransactionRecord): void {
    this.selectedTransaction = item;
    this.isDetailOpen = true;
    this.cdr.detectChanges();
  }

  // Closes the ticket when the customer taps next to it
  closeOnOutsideTap(event: Event): void {
    if (isOutsideTicket(event)) {
      this.closeTransactionDetail();
    }
  }

  // Closes the stamped receipt detail modal (starts the tear animation)
  closeTransactionDetail(): void {
    this.isDetailOpen = false;
    this.cdr.detectChanges();
  }

  // Runs after the ticket has flown away: clears the transaction so the tear animation could still show it
  forgetTransaction(): void {
    this.isDetailOpen = false;
    this.selectedTransaction = null;
    this.cdr.detectChanges();
  }

  // Formats point numbers with a leading + sign for earned points (e.g. "+10", "-5", "0")
  formatPoints(points: number): string {
    if (points > 0) {
      return `+${points}`;
    }
    return String(points);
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
