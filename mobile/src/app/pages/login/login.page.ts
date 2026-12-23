import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { AuthService } from '../../core/services/auth.service';
import { isEmail, isPhoneNumber } from '../../core/utils/login-id';
import { ChaosService } from '../../whimsy/chaos.service';
import { ImpMood } from '../../whimsy/imp.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  // The form card, so it can shake when the login fails
  @ViewChild('card') card?: ElementRef<HTMLElement>;

  emailOrPhone = '';
  password = '';
  showPassword = false;
  isLoading = false;

  // Used only to pick the imp's face
  isTypingPassword = false;
  isWelcome = false;

  // Validation and API error messages
  loginError = '';
  passwordError = '';
  formError = '';

  // Injects AuthService, Router, ToastController, ChangeDetectorRef, and ChaosService (effects)
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef,
    private chaos: ChaosService
  ) {}

  // Redirects already logged-in customers straight to the Home tab
  ionViewWillEnter(): void {
    this.isWelcome = false;
    if (this.authService.isLoggedIn()) {
      this.router.navigateByUrl('/tabs', { replaceUrl: true });
    }
  }

  // Picks the imp's face: covers its eyes for passwords, peeks if shown, laughs at mistakes
  getImpMood(): ImpMood {
    if (this.isWelcome) {
      return 'happy';
    }
    if (this.isTypingPassword) {
      return this.showPassword ? 'peek' : 'shy';
    }
    if (this.loginError || this.passwordError || this.formError) {
      return 'laugh';
    }
    return 'idle';
  }

  // Shows or hides the password input text
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Checks that the email or phone number and the password are filled in before calling the API
  validateForm(): boolean {
    this.loginError = '';
    this.passwordError = '';
    this.formError = '';

    if (!this.emailOrPhone.trim()) {
      this.loginError = 'Please enter your email or phone number.';
    } else if (!isEmail(this.emailOrPhone) && !isPhoneNumber(this.emailOrPhone)) {
      this.loginError = 'Please enter a valid email or phone number.';
    }

    if (!this.password) {
      this.passwordError = 'Please enter your password.';
    }

    return !this.loginError && !this.passwordError;
  }

  // Submits login credentials using async/await and navigates to /tabs on success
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
      const session = await this.authService.login(this.emailOrPhone, this.password);
      this.isWelcome = true;
      this.chaos.party();
      await this.showToast(`Welcome back, ${session.name}!`, 'success');
      this.router.navigateByUrl('/tabs', { replaceUrl: true });
    } 
    catch (err: any) {
      console.error('Login API error:', err);
      this.formError =
        err?.message && err.message.includes('JWT token')
          ? err.message
          : 'Invalid email, phone number or password';
      this.chaos.shake(this.card?.nativeElement);
      await this.showToast(this.formError, 'danger');
    } 
    finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  // Shows a short toast popup at the bottom of the screen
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
