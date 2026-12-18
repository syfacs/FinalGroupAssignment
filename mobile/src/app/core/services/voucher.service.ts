import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CustomerVoucher } from '../models/voucher.model';

@Injectable({
  providedIn: 'root',
})
export class VoucherService {
  // Injects HttpClient (JwtInterceptor automatically attaches the Bearer token)
  constructor(private http: HttpClient) {}

  // Fetches all vouchers belonging to a customer's phone number from the API
  async getVouchersByPhone(phoneNumber: string): Promise<CustomerVoucher[]> {
    const url = `${environment.apiBaseUrl}/api/MemberVoucher/GetVoucherByPhone`;
    const body = { PhoneNumber: phoneNumber };

    const response = await firstValueFrom(this.http.post<any>(url, body));

    // Extract array safely and map every voucher into a clean CustomerVoucher object
    const rawList = this.extractVoucherList(response);
    const vouchers: CustomerVoucher[] = [];

    for (const item of rawList) {
      vouchers.push(this.mapToVoucher(item));
    }

    return vouchers;
  }

  // Safely pulls an array whether the API returns an array directly or wraps it in an object
  private extractVoucherList(response: any): any[] {
    if (!response) {
      return [];
    }

    if (Array.isArray(response)) {
      return response;
    }

    if (typeof response === 'object') {
      for (const value of Object.values(response)) {
        if (Array.isArray(value)) {
          return value;
        }
      }
    }

    return [];
  }

  // Maps one raw API voucher record (PascalCase or camelCase) into a CustomerVoucher
  private mapToVoucher(item: any): CustomerVoucher {
    const id = String(
      item?.RewardId ||
        item?.Reward_Id ||
        item?.VoucherId ||
        item?.Id ||
        item?.id ||
        '—'
    );

    const name = String(
      item?.VoucherName ||
        item?.RewardName ||
        item?.Name ||
        item?.Title ||
        item?.name ||
        'Loyalty Voucher'
    );

    const description = String(
      item?.Description ||
        item?.description ||
        item?.Details ||
        'Present this voucher to the cashier on your next visit.'
    );

    const discountText = this.formatDiscount(item);

    // Format expiry date and check whether the voucher has already expired
    const rawExpiry =
      item?.ExpireDate ||
      item?.ExpiryDate ||
      item?.EndDate ||
      item?.ValidUntil ||
      item?.expireDate ||
      item?.expiryDate ||
      '';

    const { text: expiryDateText, isExpired } = this.formatExpiryDate(rawExpiry);

    // Derive status label from API Status field or expiry date check
    const rawStatus = String(item?.Status || item?.status || '').trim();
    const statusText = isExpired ? 'Expired' : rawStatus || 'Active';

    return {
      id,
      name,
      description,
      discountText,
      expiryDateText,
      isExpired,
      statusText,
    };
  }

  // Formats the voucher discount value into a crisp label (e.g. "RM5 OFF" or "10% OFF")
  private formatDiscount(item: any): string {
    const rawDiscount =
      item?.Discount ??
      item?.DiscountAmount ??
      item?.Value ??
      item?.Amount ??
      item?.discount;

    if (rawDiscount === undefined || rawDiscount === null || rawDiscount === '') {
      return 'Special Reward';
    }

    const text = String(rawDiscount).trim();
    if (text.includes('%') || text.toUpperCase().includes('RM')) {
      return text;
    }

    const num = Number(text);
    if (!Number.isNaN(num) && num > 0) {
      return `RM${num} OFF`;
    }

    return text;
  }

  // Formats an API expiry date into "31 Dec 2026" and checks if the date is in the past
  private formatExpiryDate(rawDate: any): { text: string; isExpired: boolean } {
    if (!rawDate) {
      return { text: 'No expiry date', isExpired: false };
    }

    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) {
      return { text: String(rawDate), isExpired: false };
    }

    const formatted = parsed.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    // Compare end-of-day expiry date against current time
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const isExpired = parsed.getTime() < today.getTime();

    return { text: formatted, isExpired };
  }
}
