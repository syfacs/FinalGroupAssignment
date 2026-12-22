import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { alertCircleOutline } from 'ionicons/icons';
import { finalize } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  private readonly loyaltyApi = inject(LoyaltyApiService);
  private readonly posState = inject(PosStateService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  merchantId = '';
  password = '';
  errorMessage = '';
  isSubmitting = false;

  constructor() {
    addIcons({ alertCircleOutline });
  }

  ionViewWillEnter(): void {
    if (this.posState.isAuthenticated) {
      void this.router.navigateByUrl('/find', { replaceUrl: true });
      return;
    }
    this.errorMessage = '';
    this.password = '';
    this.cdr.markForCheck();
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    const trimmedId = this.merchantId.trim();
    if (!trimmedId || !this.password) {
      this.errorMessage = 'Enter both Merchant ID and password.';
      this.cdr.markForCheck();
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;
    this.cdr.markForCheck();

    this.loyaltyApi
      .loginMerchant(trimmedId, this.password)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (profile) => {
          this.posState.setMerchant(profile);
          this.password = '';
          void this.router.navigateByUrl('/find', { replaceUrl: true });
        },
        error: (error: unknown) => {
          this.errorMessage =
            error instanceof Error && error.message
              ? error.message
              : 'Unable to log in. Please try again.';
          this.cdr.markForCheck();
        },
      });
  }
}
