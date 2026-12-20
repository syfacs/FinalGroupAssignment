import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RefresherCustomEvent } from '@ionic/angular/lazy';
import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  personOutline,
  receiptOutline,
  sparklesOutline,
} from 'ionicons/icons';
import { Subscription, finalize } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';
import { parseApiDate } from '../../core/pos-utils';
import { CustomerTransactionItem, SelectedCustomer } from '../../models/pos.models';

type TransactionFilter = 'all' | 'sale' | 'points';

const DATE_TIME_FORMAT = new Intl.DateTimeFormat('en-MY', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.page.html',
  styleUrls: ['./transactions.page.scss'],
  standalone: false,
})
export class TransactionsPage implements OnDestroy {
  private readonly posState = inject(PosStateService);
  private readonly loyaltyApi = inject(LoyaltyApiService);
  private readonly router = inject(Router);

  private readonly customerSub: Subscription;
  private lastCustomerPhone = '';
  private loadRequestId = 0;

  readonly customer = signal<SelectedCustomer | null>(this.posState.selectedCustomer);
  readonly transactions = signal<CustomerTransactionItem[]>([]);
  readonly activeFilter = signal<TransactionFilter>('all');
  readonly loading = signal(false);
  readonly loadError = signal('');

  readonly saleCount = computed(
    () => this.transactions().filter((item) => item.type === 'sale').length
  );

  readonly pointCount = computed(
    () => this.transactions().filter((item) => item.type === 'points').length
  );

  readonly filteredTransactions = computed(() => {
    const filter = this.activeFilter();
    const all = this.transactions();
    if (filter === 'all') {
      return all;
    }
    return all.filter((item) => item.type === filter);
  });

  constructor() {
    addIcons({
      alertCircleOutline,
      personOutline,
      receiptOutline,
      sparklesOutline,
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
    if (active) {
      this.loadTransactions(active.phoneNumber, this.transactions().length === 0);
    }
  }

  ngOnDestroy(): void {
    this.customerSub.unsubscribe();
  }

  setFilter(filter: TransactionFilter): void {
    this.activeFilter.set(filter);
  }

  refreshTransactions(event: RefresherCustomEvent): void {
    const active = this.customer();
    if (!active) {
      void event.target.complete();
      return;
    }
    this.loadTransactions(active.phoneNumber, false, () => void event.target.complete());
  }

  retryLoad(): void {
    const active = this.customer();
    if (active) {
      this.loadTransactions(active.phoneNumber, true);
    }
  }

  formatTimestamp(timestamp: string): string {
    const parsed = parseApiDate(timestamp);
    if (!parsed) {
      return timestamp.trim() || 'Date unavailable';
    }
    return DATE_TIME_FORMAT.format(parsed);
  }

  formatAmount(amount: number): string {
    return `RM${amount.toFixed(2)}`;
  }

  pointsBadgeClass(points: number): string {
    if (points > 0) {
      return 'lm-points-plus';
    }
    if (points < 0) {
      return 'lm-points-minus';
    }
    return 'lm-points-zero';
  }

  formatPoints(points: number): string {
    if (points > 0) {
      return `+${points} pts`;
    }
    return `${points} pts`;
  }

  goToFind(): void {
    void this.router.navigateByUrl('/find');
  }

  nextCustomer(): void {
    this.resetState();
    this.posState.clearSelectedCustomer();
    void this.router.navigateByUrl('/find');
  }

  private loadTransactions(phoneNumber: string, showSpinner: boolean, onDone?: () => void): void {
    const requestId = ++this.loadRequestId;
    if (showSpinner) {
      this.loading.set(true);
    }
    this.loadError.set('');

    this.loyaltyApi
      .getCustomerTransactions(phoneNumber)
      .pipe(
        finalize(() => {
          if (requestId === this.loadRequestId) {
            this.loading.set(false);
          }
          onDone?.();
        })
      )
      .subscribe({
        next: (items) => {
          if (requestId === this.loadRequestId) {
            this.transactions.set(items);
          }
        },
        error: (err: unknown) => {
          if (requestId === this.loadRequestId) {
            const message =
              err instanceof Error && err.message ? err.message : 'Unable to load transactions.';
            this.loadError.set(message);
          }
        },
      });
  }

  private resetState(): void {
    this.loadRequestId++;
    this.transactions.set([]);
    this.activeFilter.set('all');
    this.loading.set(false);
    this.loadError.set('');
  }
}
