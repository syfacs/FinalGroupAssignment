import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import * as QRCode from 'qrcode';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage {
  customerName = 'Customer';
  phoneNumber = '';
  points = 0;
  qrCodeDataUrl = '';
  isLoading = false;

  // Injects AuthService, ToastController, and ChangeDetectorRef (for Angular 22 zoneless updates)
  constructor(
    private authService: AuthService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  // Runs every time the customer opens the Home tab: loads cached info, generates QR code, and refreshes points
  ionViewWillEnter(): void {
    const session = this.authService.getSession();
    if (!session) {
      return;
    }

    this.customerName = session.name;
    this.phoneNumber = session.phoneNumber;
    this.points = session.point;
    this.cdr.detectChanges();

    this.generateQrCode(session.phoneNumber);
    this.loadLatestPoints();
  }

  // Called when the customer pulls down to refresh (ion-refresher)
  handleRefresh(event: any): void {
    this.loadLatestPoints(event);
  }

  // Fetches the latest customer points and profile details from POST /api/MemberDetails/GetMemberDetails
  loadLatestPoints(refresherEvent?: any): void {
    if (!this.phoneNumber) {
      if (refresherEvent) {
        refresherEvent.target.complete();
      }
      return;
    }

    if (!refresherEvent) {
      this.isLoading = true;
      this.cdr.detectChanges();
    }

    this.authService.fetchMemberDetails(this.phoneNumber).subscribe({
      next: (updatedSession) => {
        this.customerName = updatedSession.name;
        this.points = updatedSession.point;
        this.isLoading = false;
        if (refresherEvent) {
          refresherEvent.target.complete();
        }
        this.cdr.detectChanges();
      },
      error: async (err) => {
        console.error('Failed to refresh points:', err);
        this.isLoading = false;
        if (refresherEvent) {
          refresherEvent.target.complete();
        }
        this.cdr.detectChanges();
        await this.showToast('Could not refresh points right now.', 'danger');
      },
    });
  }

  // Generates a scannable QR code image containing the customer's phone number for the cashier
  private async generateQrCode(phone: string): Promise<void> {
    if (!phone) {
      return;
    }

    try {
      this.qrCodeDataUrl = await QRCode.toDataURL(phone, {
        width: 240,
        margin: 2,
        color: {
          dark: '#1E171C',
          light: '#FFFFFF',
        },
      });
      this.cdr.detectChanges();
    } catch (err) {
      console.error('QR code generation failed:', err);
    }
  }

  // Displays a short bottom toast notification
  private async showToast(message: string, color: 'success' | 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      color,
      duration: 2500,
      position: 'bottom',
    });
    await toast.present();
  }
}
