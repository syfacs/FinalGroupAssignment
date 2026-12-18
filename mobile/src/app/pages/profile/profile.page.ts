import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular/lazy';
import { CustomerSession } from '../../core/models/member.model';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage {
  member: CustomerSession | null = null;
  initials = 'LM';

  // Injects AuthService, Router, AlertController, ToastController, and ChangeDetectorRef
  constructor(
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  // Loads the latest saved customer profile every time the Profile tab opens
  ionViewWillEnter(): void {
    this.member = this.authService.getSession();
    this.initials = this.getInitials(this.member?.name || 'Customer');
    this.cdr.detectChanges();
  }

  // Returns 1 to 2 uppercase initials from the customer's name for the avatar badge
  getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
      return 'LM';
    }
    if (parts.length === 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Asks the customer to confirm before logging out
  async confirmLogout(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Log out',
      message: 'Are you sure you want to log out of LoyalMan?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Log out',
          role: 'destructive',
          handler: () => {
            this.performLogout();
          },
        },
      ],
    });

    await alert.present();
  }

  // Clears the customer session from localStorage and returns to the Login screen
  private async performLogout(): Promise<void> {
    this.authService.logout();

    const toast = await this.toastController.create({
      message: 'Logged out successfully.',
      color: 'success',
      duration: 2200,
      position: 'bottom',
    });
    await toast.present();

    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
