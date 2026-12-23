import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import * as QRCode from 'qrcode';
import { AuthService } from '../../core/services/auth.service';
import { ChaosService } from '../../whimsy/chaos.service';
import { ImpMood } from '../../whimsy/imp.component';

// Snacks the imp can be fed, and what it says while chewing
const SNACKS = ['egg', 'chilli', 'puff', 'kuih', 'satay', 'nasi'];
const QUIPS = [
  'Mmm. Another one.',
  'I counted your points twice. For fun.',
  'Feed me a bigger bill next time.',
  'I did not eat your points. Probably.',
  'Extra sambal, please.',
  'More makan, more points. I do not make the rules.',
];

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

  // The imp on the ticket: its face, its speech bubble, and the snacks flying towards it
  impMood: ImpMood = 'idle';
  bubbles = [{ id: 0, text: 'Hungry. Tap me.' }];
  snacks: { id: number; food: string }[] = [];
  private snackCount = 0;
  private calmDownTimer?: ReturnType<typeof setTimeout>;

  // Injects AuthService, ToastController, ChangeDetectorRef, and ChaosService (effects)
  constructor(
    private authService: AuthService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef,
    private chaos: ChaosService
  ) {}

  // Runs every time the Home tab opens: loads saved info, builds QR code, and fetches latest points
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

  // Throws the imp a snack: it chews, says something new, then calms down again
  feedImp(): void {
    const id = this.snackCount++;
    this.snacks = [...this.snacks.slice(-3), { id, food: SNACKS[id % SNACKS.length] }];
    this.cheer(QUIPS[id % QUIPS.length]);
  }

  // Makes the imp happy for two seconds while it says the given line
  private cheer(line: string): void {
    this.impMood = 'happy';
    this.bubbles = [{ id: this.bubbles[0].id + 1, text: line }]; // A new id replays the pop animation
    this.cdr.detectChanges();

    clearTimeout(this.calmDownTimer);
    this.calmDownTimer = setTimeout(() => {
      this.impMood = 'idle';
      this.cdr.detectChanges();
    }, 2000);
  }

  // Runs when the customer pulls down to refresh (ion-refresher)
  handleRefresh(event: any): void {
    this.loadLatestPoints(event);
  }

  // Fetches the latest customer points from the API using async/await
  async loadLatestPoints(refresherEvent?: any): Promise<void> {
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

    try {
      const updated = await this.authService.fetchMemberDetails(this.phoneNumber);
      const extraPoints = updated.point - this.points;
      this.customerName = updated.name;
      this.points = updated.point;

      // New points since last time: celebrate
      if (extraPoints > 0) {
        this.chaos.party();
        this.cheer(`+${extraPoints} points! I helped by watching.`);
      }
    } catch (err) {
      console.error('Failed to refresh points:', err);
      await this.showToast('Could not refresh points right now.', 'danger');
    } finally {
      this.isLoading = false;
      if (refresherEvent) {
        refresherEvent.target.complete();
      }
      this.cdr.detectChanges();
    }
  }

  // Generates a scannable QR code image containing the customer's phone number
  private async generateQrCode(phone: string): Promise<void> {
    if (!phone) {
      return;
    }

    try {
      this.qrCodeDataUrl = await QRCode.toDataURL(phone, {
        width: 240,
        margin: 2,
        color: {
          dark: '#2A0F26',
          light: '#FFFFFF',
        },
      });
      this.cdr.detectChanges();
    } catch (err) {
      console.error('QR code generation failed:', err);
    }
  }

  // Shows a short toast popup at the bottom of the screen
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
