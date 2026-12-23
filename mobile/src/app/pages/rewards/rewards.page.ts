import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { CustomerReward, RedeemReceipt } from '../../core/models/reward.model';
import { AuthService } from '../../core/services/auth.service';
import { RewardService } from '../../core/services/reward.service';
import { ticketDropAnimation, ticketTearAnimation } from '../../core/utils/modal-animations';
import { isOutsideTicket } from '../../core/utils/outside-tap';
import { ChaosService } from '../../whimsy/chaos.service';

// Drawings used for rewards that have no photo
const FOODS = ['puff', 'teh', 'kuih', 'satay', 'nasi', 'ketupat', 'egg', 'chilli'];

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

  // Redeem ticket: shows the reward's details first, then the receipt once it is redeemed
  selectedReward: CustomerReward | null = null;
  isTicketOpen = false;
  receipt: RedeemReceipt | null = null;
  isRedeeming = false;
  redeemError = '';
  enterAnimation = ticketDropAnimation;
  leaveAnimation = ticketTearAnimation;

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

  // Closes the ticket when the customer leaves the tab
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
    this.receipt = null;
    this.redeemError = '';
    this.isTicketOpen = true;
    this.cdr.detectChanges();
  }

  // Spends the customer's points on the reward and shows the receipt
  async redeem(reward: CustomerReward): Promise<void> {
    if (this.isRedeeming) {
      return;
    }
    this.isRedeeming = true;
    this.redeemError = '';
    this.cdr.detectChanges();

    try {
      this.receipt = await this.rewardService.redeemReward(reward);
      this.points = this.receipt.pointsLeft;
      this.chaos.party();
      await this.showToast(`${reward.name} redeemed`, 'success');
    } catch (err: any) {
      console.error('Failed to redeem:', err);
      this.redeemError = err?.message || 'This reward could not be redeemed.';
      // The balance may have changed, so show the latest one we know
      this.points = this.authService.getMember()?.point ?? this.points;
    } finally {
      this.isRedeeming = false;
      this.cdr.detectChanges();
    }
  }

  // Closes the ticket when the customer taps next to it
  closeOnOutsideTap(event: Event): void {
    if (isOutsideTicket(event) && !this.isRedeeming) {
      this.closeTicket();
    }
  }

  // Closes the ticket
  closeTicket(): void {
    this.isTicketOpen = false;
    this.cdr.detectChanges();
  }

  // Runs after the ticket has flown away, and reloads the shelf if a reward was redeemed
  forgetReward(): void {
    const wasRedeemed = this.receipt !== null;
    this.closeTicket();
    this.selectedReward = null;
    this.receipt = null;
    this.redeemError = '';
    this.cdr.detectChanges();

    if (wasRedeemed) {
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
