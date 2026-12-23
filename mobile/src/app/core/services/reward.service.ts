import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CustomerReward, RedeemAccount, RedeemReceipt } from '../models/reward.model';
import { formatExpiryDate } from '../utils/expiry';
import { getItemType } from '../utils/item-type';
import { AuthService } from './auth.service';

// The API answers 200 even when it refuses, so its text has to be checked for these words
const REFUSED =
  /\b(incorrect|invalid|not found|no wallet|no member|no merchant|no staff|error|fail|failed|expired|unauthorized|forbidden|insufficient|missing|required|wrong|already|unable|denied|reject|rejected|cannot|bad request)\b/i;

@Injectable({
  providedIn: 'root',
})
export class RewardService {
  // Read through RedeemAccount so an older environment.local.ts without these fields still builds
  private readonly account: RedeemAccount = environment;

  // Injects HttpClient (JwtInterceptor attaches the Bearer token) and AuthService (for the balance)
  constructor(private http: HttpClient, private authService: AuthService) {}

  // Fetches the rewards that can be redeemed today, cheapest first
  async getRewards(): Promise<CustomerReward[]> {
    const url = `${environment.apiBaseUrl}/api/MemberReward/GetRewards`;
    const response = await firstValueFrom(this.http.get<any>(url));
    const rawList: any[] = Array.isArray(response) ? response : [];
    const rewards: CustomerReward[] = [];

    for (const item of rawList) {
      if (this.canBeRedeemed(item)) {
        rewards.push(this.mapToReward(item));
      }
    }

    rewards.sort((a, b) => a.points - b.points);
    return rewards;
  }

  // Redeems a reward for the logged-in customer: checks the balance, records the reward, then makes
  // sure the points were really taken. Errors have a message that can be shown to the customer.
  async redeemReward(reward: CustomerReward): Promise<RedeemReceipt> {
    if (!this.account.redeemMerchantId || !this.account.redeemStaffName) {
      throw new Error('Redeeming is not set up yet. Fill in the redeem fields in environment.local.ts.');
    }

    // Step 1: read the latest balance, because it may have changed since the page was opened
    const phoneNumber = this.authService.getPhoneNumber();
    const pointsBefore = (await this.authService.fetchMemberDetails(phoneNumber)).point;
    const targetPoints = pointsBefore - reward.points;
    if (targetPoints < 0) {
      throw new Error('You do not have enough points for this reward.');
    }

    // Step 2: record the reward
    const referenceNumber = this.createReferenceNumber();
    try {
      await this.postAndCheck('/api/MerchantScanReward/ScanReward', {
        Reward_Id: reward.id,
        Merchant_Id: this.account.redeemMerchantId,
        PhoneNumber: phoneNumber,
        ReferenceNumber: referenceNumber,
        StaffName: this.account.redeemStaffName,
        StaffPassword: this.account.redeemStaffPassword,
      });
    } catch (err) {
      console.error('ScanReward failed:', err);
      throw new Error('This reward could not be redeemed. Check your points before you try again.');
    }

    // Step 3: take the points if ScanReward did not do it, then read the new balance
    try {
      let pointsLeft = (await this.authService.fetchMemberDetails(phoneNumber)).point;
      if (pointsLeft > targetPoints) {
        await this.postAndCheck('/api/ManagePoint/AssignPoint', {
          PhoneNumber: phoneNumber,
          Point: targetPoints - pointsLeft, // A negative number takes points away
          MerchantId: this.account.redeemMerchantId,
          Description: `Redeemed ${reward.name}`,
          StaffName: this.account.redeemStaffName,
          StaffPassword: this.account.redeemStaffPassword,
        });
        pointsLeft = (await this.authService.fetchMemberDetails(phoneNumber)).point;
      }
      if (pointsLeft > targetPoints) {
        throw new Error(`The balance is still ${pointsLeft} points`);
      }
      return { referenceNumber, pointsLeft };
    } catch (err) {
      console.error('Points could not be confirmed:', err);
      throw new Error(
        `Your reward was recorded (${referenceNumber}), but your points could not be confirmed. Please ask our staff before you try again.`
      );
    }
  }

  // Sends a request and throws an error when the API refuses it
  private async postAndCheck(path: string, body: object): Promise<void> {
    const url = `${environment.apiBaseUrl}${path}`;
    const answer = await firstValueFrom(this.http.post(url, body, { responseType: 'text' }));
    if (!answer.trim() || REFUSED.test(answer)) {
      throw new Error(answer || 'Empty answer from the API');
    }
  }

  // Creates a unique reference such as "RWD-20261223-K3F9QZ"
  private createReferenceNumber(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0');
    return `RWD-${now.getFullYear()}${month}${day}-${random}`;
  }

  // Skips vouchers, rewards without an ID, and rewards that are expired or switched off
  private canBeRedeemed(item: any): boolean {
    if (!item?.RewardId || getItemType(item) === 'voucher') {
      return false;
    }

    const status = String(item.Status || 'Active').trim().toLowerCase();
    return status === 'active' && !formatExpiryDate(item.ExpireDate).isExpired;
  }

  // Maps one raw API reward into a CustomerReward
  private mapToReward(item: any): CustomerReward {
    const image = String(item.Image || '').trim();

    return {
      id: String(item.RewardId),
      name: String(item.Name || item.Title || 'Mystery reward'),
      description: String(item.Description || item.SubTitle || 'Ask the cashier for details.'),
      category: String(item.Category || '').trim(),
      points: Number(item.Point) || 0,
      imageUrl: image ? `${environment.apiBaseUrl}/${image}` : '',
      expiryDateText: formatExpiryDate(item.ExpireDate).text,
    };
  }
}
