import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage {
  name = '';
  email = '';
  phoneNumber = '';
  birthday = '';
  password = '';
  showPassword = false;
  isLoading = false;

  // Field-level validation messages shown under each input
  nameError = '';
  emailError = '';
  phoneError = '';
  birthdayError = '';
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

  // Toggles showing or hiding the password text
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Validates all 5 required registration fields; returns true if every field is valid
  validateForm(): boolean {
    this.nameError = '';
    this.emailError = '';
    this.phoneError = '';
    this.birthdayError = '';
    this.passwordError = '';
    this.formError = '';

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = this.phoneNumber.replace(/[\s-]/g, '');
    const phonePattern = /^[0-9]{9,15}$/;

    if (!this.name.trim()) {
      this.nameError = 'Please enter your name.';
    }

    if (!this.email.trim()) {
      this.emailError = 'Please enter your email address.';
    } else if (!emailPattern.test(this.email.trim())) {
      this.emailError = 'Please enter a valid email address.';
    }

    if (!phoneDigits) {
      this.phoneError = 'Please enter your phone number.';
    } else if (!phonePattern.test(phoneDigits)) {
      this.phoneError = 'Phone number must be 9 to 15 digits.';
    }

    if (!this.birthday) {
      this.birthdayError = 'Please select your birthday.';
    }

    if (!this.password) {
      this.passwordError = 'Please enter a password.';
    } else if (this.password.length < 6) {
      this.passwordError = 'Password must be at least 6 characters.';
    }

    return (
      !this.nameError &&
      !this.emailError &&
      !this.phoneError &&
      !this.birthdayError &&
      !this.passwordError
    );
  }

  // Submits the registration form to the API and redirects to Login on success
  onSubmit(): void {
    if (this.isLoading || !this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.formError = '';
    this.cdr.detectChanges();

    this.authService
      .register({
        name: this.name,
        email: this.email,
        phoneNumber: this.phoneNumber.replace(/[\s-]/g, ''),
        birthday: this.birthday,
        password: this.password,
      })
      .subscribe({
        next: async (response) => {
          this.isLoading = false;
          const apiError = this.extractApiError(response);
          if (apiError) {
            this.formError = apiError;
            this.cdr.detectChanges();
            await this.showToast(apiError, 'danger');
            return;
          }

          this.cdr.detectChanges();
          await this.showToast('Registration successful! Please log in.', 'success');
          this.router.navigateByUrl('/login', { replaceUrl: true });
        },
        error: async (err) => {
          console.error('Register API error:', err);
          this.isLoading = false;
          const message = this.extractHttpError(err);
          this.formError = message;
          this.cdr.detectChanges();
          await this.showToast(message, 'danger');
        },
      });
  }

  // Checks if an HTTP 200 response actually reports a business error (e.g. duplicate email or phone)
  private extractApiError(response: any): string | null {
    if (typeof response === 'string') {
      const lower = response.toLowerCase();
      if (
        lower.includes('exist') ||
        lower.includes('fail') ||
        lower.includes('error') ||
        lower.includes('invalid') ||
        lower.includes('already')
      ) {
        return response;
      }
      return null;
    }

    if (response && typeof response === 'object') {
      const statusText = String(response.status ?? response.Status ?? '').toLowerCase();
      const message = response.message || response.Message || response.error || response.Error || '';
      if (statusText === 'false' || statusText === 'fail' || statusText === 'failed' || statusText === 'error') {
        return message || 'Registration failed. Please check your details.';
      }
      if (message && /exist|fail|error|invalid|already/i.test(String(message))) {
        return String(message);
      }
    }

    return null;
  }

  // Extracts a clear human-readable message from an HTTP error or thrown Error
  private extractHttpError(err: any): string {
    if (err?.error) {
      if (typeof err.error === 'string' && err.error.trim()) {
        return err.error.trim();
      }
      const nested =
        err.error.message ||
        err.error.Message ||
        err.error.title ||
        err.error.error ||
        err.error.text;
      if (nested) {
        return String(nested);
      }
    }

    if (err?.status === 0) {
      return 'Unable to reach the server. Please check your internet connection or API credentials.';
    }

    if (err?.message) {
      return String(err.message);
    }

    return 'Registration failed. Please check your details and try again.';
  }

  // Displays a brief bottom toast notification for user feedback
  private async showToast(message: string, color: 'success' | 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      color,
      duration: 3000,
      position: 'bottom',
    });
    await toast.present();
  }
}
