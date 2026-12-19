import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { TransactionRecord } from '../../core/models/history.model';
import { AuthService } from '../../core/services/auth.service';
import { HistoryService } from '../../core/services/history.service';
import {
  topSlideEnterAnimation,
  topSlideLeaveAnimation,
} from '../../core/utils/modal-animations';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: false,
})
export class HistoryPage {
  transactions: TransactionRecord[] = [];
  isLoading = false;

  // Controls the LoyalMan stamped receipt detail modal
  selectedTransaction: TransactionRecord | null = null;
  isDetailOpen = false;
  enterAnimation = topSlideEnterAnimation;
  leaveAnimation = topSlideLeaveAnimation;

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

  // Loads transaction history from the API using plain async/await and updates the screen
  async loadHistory(refresherEvent?: any): Promise<void> {
    const session = this.authService.getSession();
    if (!session || !session.phoneNumber) {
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
      this.transactions = await this.historyService.getHistoryByPhone(session.phoneNumber);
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

  // Closes the stamped receipt detail modal and clears the selected transaction
  closeTransactionDetail(): void {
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
