import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;

  // Field-level validation messages shown under each input
  emailError = '';
  passwordError = '';

  // Form-level API error message shown inside a red alert banner
  formError = '';

  // Injects AuthService, Router, ToastController, and ChangeDetectorRef (for Angular 22 zoneless UI updates)
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  // Runs before the login page opens; sends already logged-in customers straight to tabs
  ionViewWillEnter(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigateByUrl('/tabs', { replaceUrl: true });
    }
  }

  // Toggles showing or hiding the password text
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Validates email and password inputs before calling the API; returns true if valid
  validateForm(): boolean {
    this.emailError = '';
    this.passwordError = '';
    this.formError = '';

    const trimmedEmail = this.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      this.emailError = 'Please enter your email address.';
    } else if (!emailPattern.test(trimmedEmail)) {
      this.emailError = 'Please enter a valid email address.';
    }

    if (!this.password) {
      this.passwordError = 'Please enter your password.';
    }

    return !this.emailError && !this.passwordError;
  }

  // Submits login credentials to the Loyalty API and navigates to the Home tab on success
  onSubmit(): void {
    if (this.isLoading || !this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.formError = '';
    this.cdr.detectChanges();

    this.authService.login(this.email, this.password).subscribe({
      next: async (session) => {
        this.isLoading = false;
        this.cdr.detectChanges();
        await this.showToast(`Welcome back, ${session.name}!`, 'success');
        this.router.navigateByUrl('/tabs', { replaceUrl: true });
      },
      error: async (err) => {
        console.error('Login API error:', err);
        this.isLoading = false;
        const message =
          err?.message && err.message.includes('JWT token')
            ? err.message
            : 'Invalid email or password';
        this.formError = message;
        this.cdr.detectChanges();
        await this.showToast(message, 'danger');
      },
    });
  }

  // Displays a brief bottom toast notification for user feedback
  private async showToast(message: string, color: 'success' | 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      color,
      duration: 2800,
      position: 'bottom',
    });
    await toast.present();
  }
}
