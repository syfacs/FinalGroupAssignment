import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import * as QRCode from 'qrcode';
import { CustomerReward } from '../../core/models/reward.model';
import { AuthService } from '../../core/services/auth.service';
import { RewardService } from '../../core/services/reward.service';
import { ticketDropAnimation, ticketTearAnimation } from '../../core/utils/modal-animations';
import { isOutsideTicket } from '../../core/utils/outside-tap';
import { ChaosService } from '../../whimsy/chaos.service';

// Drawings used for rewards that have no photo
const FOODS = ['puff', 'teh', 'kuih', 'satay', 'nasi', 'ketupat', 'egg', 'chilli'];

// While the QR code is open we ask the API for the balance every 4 seconds, for up to 5 minutes
const CHECK_EVERY_MS = 4000;
const MAX_CHECKS = 75;

@Component({
  selector: 'app-rewards',
  templateUrl: './rewards.page.html',
  styleUrls: ['./rewards.page.scss'],
  standalone: false,
})
export class RewardsPage {
  rewards: CustomerReward[] = [];
  category = 'All';
  points: number | null = null; // null until the API has answered
  isLoading = false;
  brokenImages: Record<string, boolean> = {};

  // Redeem ticket: details -> code (QR for the cashier) -> done (points were spent)
  selectedReward: CustomerReward | null = null;
  isTicketOpen = false;
  step: 'details' | 'code' | 'done' = 'details';
  isPreparing = false;
  isWaiting = false;
  qrCodeDataUrl = '';
  enterAnimation = ticketDropAnimation;
  leaveAnimation = ticketTearAnimation;
  private waitId = 0; // Goes up whenever an old waiting loop must stop

  // Injects AuthService, RewardService, ToastController, ChangeDetectorRef, and ChaosService (effects)
  constructor(
    private authService: AuthService,
    private rewardService: RewardService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef,
    private chaos: ChaosService
  ) {}

  // Runs every time the Rewards tab opens to load the latest rewards and balance
  ionViewWillEnter(): void {
    this.loadRewards();
  }

  // Closes the ticket when the customer leaves the tab, which also stops the balance checks
  ionViewWillLeave(): void {
    this.closeTicket();
  }

  // Loads the rewards and the customer's points from the API
  async loadRewards(refresherEvent?: any): Promise<void> {
    this.isLoading = true;
    this.cdr.detectChanges();

    try {
      const phoneNumber = this.authService.getPhoneNumber();
      const [rewards, member] = await Promise.all([
        this.rewardService.getRewards(),
        this.authService.fetchMemberDetails(phoneNumber),
      ]);
      this.rewards = rewards;
      this.points = member.point;

      // The chosen category may be gone after a refresh
      if (!this.getCategories().includes(this.category)) {
        this.category = 'All';
      }
    } catch (err) {
      console.error('Failed to load rewards:', err);
      await this.showToast('Could not load rewards right now.', 'danger');
    } finally {
      this.isLoading = false;
      refresherEvent?.target.complete();
      this.cdr.detectChanges();
    }
  }

  // Lists "All" plus every category used by the rewards
  getCategories(): string[] {
    const categories = ['All'];
    for (const reward of this.rewards) {
      if (reward.category && !categories.includes(reward.category)) {
        categories.push(reward.category);
      }
    }
    return categories;
  }

  // Shows only the rewards of one category
  setCategory(category: string): void {
    this.category = category;
    this.cdr.detectChanges();
  }

  // Returns the rewards of the chosen category
  getDisplayedRewards(): CustomerReward[] {
    if (this.category === 'All') {
      return this.rewards;
    }
    return this.rewards.filter((reward) => reward.category === this.category);
  }

  // Returns how many points the customer still needs for a reward (0 = can redeem it now)
  getMissingPoints(reward: CustomerReward): number {
    return Math.max(0, reward.points - (this.points ?? 0));
  }

  // Returns how full the savings bar is, from 0 to 100
  getSavedPercent(reward: CustomerReward): number {
    return reward.points === 0 ? 100 : Math.min(100, ((this.points ?? 0) / reward.points) * 100);
  }

  // Picks a food drawing for a reward without a photo: the food in its name, or else the next one
  getFood(reward: CustomerReward): string {
    const name = reward.name.toLowerCase();
    const match = FOODS.find((food) => name.includes(food));
    if (match) {
      return match;
    }
    return FOODS[this.rewards.indexOf(reward) % FOODS.length];
  }

  // What the imp says above the shelf
  getImpLine(): string {
    if (this.points === null) {
      return 'Counting your points...';
    }
    const affordable = this.rewards.filter((reward) => this.getMissingPoints(reward) === 0);
    return affordable.length > 0 ? 'Go on. Spend them.' : 'Eat more. Then we talk.';
  }

  // Opens the ticket with the reward's details
  openReward(reward: CustomerReward): void {
    this.selectedReward = reward;
    this.step = 'details';
    this.isTicketOpen = true;
    this.cdr.detectChanges();
  }

  // Checks the latest balance, then shows the QR code that the cashier scans to spend the points
  async startRedeem(reward: CustomerReward): Promise<void> {
    if (this.isPreparing) {
      return;
    }
    this.isPreparing = true;
    this.cdr.detectChanges();

    try {
      const phoneNumber = this.authService.getPhoneNumber();
      const member = await this.authService.fetchMemberDetails(phoneNumber);
      this.points = member.point;

      if (this.getMissingPoints(reward) > 0) {
        await this.showToast('You do not have enough points for this reward.', 'danger');
        return;
      }

      const code = this.rewardService.buildRedeemCode(phoneNumber, reward.id);
      this.qrCodeDataUrl = await QRCode.toDataURL(code, {
        width: 240,
        margin: 2,
        color: { dark: '#2A0F26', light: '#FFFFFF' },
      });

      // The customer may have closed the ticket while we were checking
      if (this.isTicketOpen) {
        this.step = 'code';
        this.waitForCashier(reward, member.point);
      }
    } catch (err) {
      console.error('Failed to start redeeming:', err);
      await this.showToast('Could not check your points. Please try again.', 'danger');
    } finally {
      this.isPreparing = false;
      this.cdr.detectChanges();
    }
  }

  // Keeps asking the API for the balance until the cashier's scan has spent the points
  async waitForCashier(reward: CustomerReward, pointsBefore: number): Promise<void> {
    if (reward.points === 0) {
      return; // A free reward never changes the balance, so there is nothing to wait for
    }

    const myWaitId = ++this.waitId;
    this.isWaiting = true;

    for (let i = 0; i < MAX_CHECKS; i++) {
      await new Promise((resolve) => setTimeout(resolve, CHECK_EVERY_MS));
      if (myWaitId !== this.waitId) {
        return; // The ticket was closed
      }

      try {
        const member = await this.authService.fetchMemberDetails(this.authService.getPhoneNumber());
        if (myWaitId !== this.waitId) {
          return;
        }
        if (member.point <= pointsBefore - reward.points) {
          this.points = member.point;
          this.step = 'done';
          this.isWaiting = false;
          this.chaos.party();
          this.cdr.detectChanges();
          return;
        }
      } catch (err) {
        console.error('Balance check failed, trying again:', err);
      }
    }

    this.isWaiting = false;
    this.cdr.detectChanges();
  }

  // Closes the ticket when the customer taps next to it
  closeOnOutsideTap(event: Event): void {
    if (isOutsideTicket(event)) {
      this.closeTicket();
    }
  }

  // Closes the ticket and stops waiting for the cashier
  closeTicket(): void {
    this.waitId++;
    this.isWaiting = false;
    this.isTicketOpen = false;
    this.cdr.detectChanges();
  }

  // Runs after the ticket has flown away. If a QR code was open, the balance may have changed.
  forgetReward(): void {
    const wasRedeeming = this.step !== 'details';
    this.closeTicket();
    this.selectedReward = null;
    this.step = 'details';
    this.qrCodeDataUrl = '';
    this.cdr.detectChanges();

    if (wasRedeeming) {
      this.loadRewards();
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
