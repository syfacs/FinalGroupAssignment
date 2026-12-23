import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { AuthService } from '../../core/services/auth.service';
import { ChaosService } from '../../whimsy/chaos.service';
import { ImpMood } from '../../whimsy/imp.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage {
  // The form card, so it can shake when a field is wrong
  @ViewChild('card') card?: ElementRef<HTMLElement>;

  name = '';
  email = '';
  phoneNumber = '';
  birthday = '';
  password = '';
  showPassword = false;
  isLoading = false;
  isTypingPassword = false;

  // Validation and API error messages
  nameError = '';
  emailError = '';
  phoneError = '';
  birthdayError = '';
  passwordError = '';
  formError = '';

  // Injects AuthService, Router, ToastController, ChangeDetectorRef, and ChaosService (effects)
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef,
    private chaos: ChaosService
  ) { }

  // Counts how many of the 5 fields have something typed in (moves the satay progress)
  getFilledCount(): number {
    let count = 0;
    for (const value of [this.name, this.email, this.phoneNumber, this.birthday, this.password]) {
      if (value) {
        count++;
      }
    }
    return count;
  }

  // Picks the imp's face: covers its eyes for passwords, laughs at mistakes, cheers when done
  getImpMood(): ImpMood {
    if (this.isTypingPassword) {
      return this.showPassword ? 'peek' : 'shy';
    }
    if (this.nameError || this.emailError || this.phoneError || this.birthdayError || this.passwordError || this.formError) {
      return 'laugh';
    }
    return this.getFilledCount() === 5 ? 'happy' : 'idle';
  }

  // Shows or hides the password input text
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Checks all 5 registration fields before submitting; returns true if all are valid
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

  // Submits the registration form using async/await and redirects to Login on success
  async onSubmit(): Promise<void> {
    if (this.isLoading) {
      return;
    }
    if (!this.validateForm()) {
      this.chaos.shake(this.card?.nativeElement);
      return;
    }

    this.isLoading = true;
    this.formError = '';
    this.cdr.detectChanges();

    try {
      const response = await this.authService.register({
        name: this.name,
        email: this.email,
        phoneNumber: this.phoneNumber.replace(/[\s-]/g, ''),
        birthday: this.birthday,
        password: this.password,
      });

      const apiError = this.getResponseError(response);
      if (apiError) {
        this.formError = apiError;
        await this.showToast(apiError, 'danger');
        return;
      }

      this.chaos.party();
      await this.showToast('Registration successful! Please log in.', 'success');
      this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (err: any) {
      console.error('Register API error:', err);
      this.formError = this.getErrorMessage(err);
      await this.showToast(this.formError, 'danger');
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  // Checks if a 200 OK response contains an error message (like duplicate email or phone)
  private getResponseError(response: any): string | null {
    const text =
      typeof response === 'string'
        ? response
        : response?.message || response?.Message || response?.error || '';

    if (text && /exist|fail|error|invalid|already/i.test(String(text))) {
      return String(text);
    }
    return null;
  }

  // Reads a clear error message from a failed HTTP call or thrown Error
  private getErrorMessage(err: any): string {
    if (typeof err?.error === 'string' && err.error.trim()) {
      return err.error.trim();
    }
    const serverMessage =
      err?.error?.message ||
      err?.error?.Message ||
      err?.error?.title ||
      err?.error?.text;
    if (serverMessage) {
      return String(serverMessage);
    }
    if (err?.status === 0) {
      return 'Unable to reach the server. Please check your connection or API credentials.';
    }
    return err?.message || 'Registration failed. Please try again.';
  }

  // Shows a short toast popup at the bottom of the screen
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
