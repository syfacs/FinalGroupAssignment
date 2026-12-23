import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CustomerReward } from '../models/reward.model';
import { formatExpiryDate } from '../utils/expiry';
import { getItemType } from '../utils/item-type';

@Injectable({
  providedIn: 'root',
})
export class RewardService {
  // Injects HttpClient (JwtInterceptor automatically attaches the Bearer token)
  constructor(private http: HttpClient) {}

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

  // Builds the text inside the redeem QR code. The POS app reads this exact format.
  buildRedeemCode(phoneNumber: string, rewardId: string): string {
    return `LOYALMAN-REWARD|${phoneNumber}|${rewardId}`;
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
