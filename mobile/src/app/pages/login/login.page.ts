import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { AuthService } from '../../core/services/auth.service';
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

  email = '';
  password = '';
  showPassword = false;
  isLoading = false;

  // Used only to pick the imp's face
  isTypingPassword = false;
  isWelcome = false;

  // Validation and API error messages
  emailError = '';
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
    if (this.emailError || this.passwordError || this.formError) {
      return 'laugh';
    }
    return 'idle';
  }

  // Shows or hides the password input text
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Checks that email and password are valid before calling the API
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
      const session = await this.authService.login(this.email, this.password);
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
          : 'Invalid email or password';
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
