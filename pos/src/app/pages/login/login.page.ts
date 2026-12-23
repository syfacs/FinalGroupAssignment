import { ChangeDetectorRef, Component, ElementRef, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { alertCircleOutline } from 'ionicons/icons';
import { finalize } from 'rxjs';
import { LoyaltyApiService } from '../../core/loyalty-api.service';
import { PosStateService } from '../../core/pos-state.service';
import { ChaosService } from '../../whimsy/chaos.service';
import { ImpMood } from '../../whimsy/imp.component';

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
  private readonly chaos = inject(ChaosService);

  // The form card, so it can shake when the login fails
  @ViewChild('card') card?: ElementRef<HTMLElement>;

  merchantId = '';
  password = '';
  errorMessage = '';
  isSubmitting = false;
  isTypingPassword = false;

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

  // Picks the imp's face: hides its eyes for passwords and laughs at mistakes
  get impMood(): ImpMood {
    if (this.isTypingPassword) {
      return 'shy';
    }
    return this.errorMessage ? 'laugh' : 'idle';
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    const trimmedId = this.merchantId.trim();
    if (!trimmedId || !this.password) {
      this.errorMessage = 'Enter both Merchant ID and password.';
      this.chaos.shake(this.card?.nativeElement);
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
          this.chaos.party();
          void this.router.navigateByUrl('/find', { replaceUrl: true });
        },
        error: (error: unknown) => {
          this.errorMessage =
            error instanceof Error && error.message
              ? error.message
              : 'Unable to log in. Please try again.';
          this.chaos.shake(this.card?.nativeElement);
          this.cdr.markForCheck();
        },
      });
  }
}
