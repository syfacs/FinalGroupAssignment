import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular/lazy';
import { CustomerSession } from '../../core/models/member.model';
import { AuthService } from '../../core/services/auth.service';
import { STARTER_TIER, TIERS, getTierStep } from '../../core/utils/tiers';
import { ImpMood } from '../../whimsy/imp.component';
import { tierTag } from '../../whimsy/status-tag';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage {
  member: CustomerSession | null = null;
  initials = 'LM';
  impMood: ImpMood = 'idle';
  hasFailed = false; // True when no profile could be loaded at all
  tiers = TIERS;
  tierTag = tierTag; // Chooses the ribbon colour for each tier

  // Injects AuthService, Router, AlertController, ToastController, and ChangeDetectorRef
  constructor(
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  // Shows the last loaded profile at once, then gets the latest one from the API
  async ionViewWillEnter(): Promise<void> {
    this.member = this.authService.getMember();
    this.initials = this.getInitials(this.member?.name || 'Customer');
    this.cdr.detectChanges();

    const phoneNumber = this.authService.getPhoneNumber();
    if (!phoneNumber) {
      return;
    }

    try {
      this.member = await this.authService.fetchMemberDetails(phoneNumber);
      this.initials = this.getInitials(this.member.name);
      this.cdr.detectChanges();
    } catch (err) {
      console.error('Could not refresh profile details:', err);
      this.hasFailed = this.member === null;
      this.cdr.detectChanges();
    }
  }

  // Returns the stair the customer stands on (0 = Bronze), or -1 if the tier is not on the stairs
  getStep(): number {
    return getTierStep(this.member?.tier ?? '');
  }

  // Shows the stairs for the four known tiers and for starters who still have to climb the first step
  hasStairs(): boolean {
    return this.getStep() >= 0 || this.member?.tier.toLowerCase() === STARTER_TIER.toLowerCase();
  }

  // Returns the heading above the stairs
  getStairsTitle(): string {
    if (this.getStep() === TIERS.length - 1) {
      return 'Top of the stairs!';
    }
    return this.getStep() < 0 ? `Next stop: ${TIERS[0]}` : 'Climb the stairs';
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

    // The imp cries while the question is open
    this.impMood = 'sad';
    this.cdr.detectChanges();
    await alert.present();

    await alert.onDidDismiss();
    this.impMood = 'idle';
    this.cdr.detectChanges();
  }

  // Forgets the customer on this device and returns to the Login screen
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
