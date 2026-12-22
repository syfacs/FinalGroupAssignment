import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TransactionRecord } from '../models/history.model';

@Injectable({
  providedIn: 'root',
})
export class HistoryService {
  // Injects HttpClient (JwtInterceptor automatically attaches the Bearer token)
  constructor(private http: HttpClient) {}

  // Fetches all transaction records for a phone number and sorts them newest first
  async getHistoryByPhone(phoneNumber: string): Promise<TransactionRecord[]> {
    const url = `${environment.apiBaseUrl}/api/History/GetAllRecordByPhoneNumber`;
    const body = { PhoneNumber: phoneNumber };

    const response = await firstValueFrom(this.http.post<any>(url, body));

    // Extract raw list from API response and convert each item into a clean TransactionRecord
    const rawList = this.extractRecordList(response);
    const records: TransactionRecord[] = [];

    for (const item of rawList) {
      records.push(this.mapToTransactionRecord(item));
    }

    // Sort newest first so the latest transaction always appears at the top
    records.sort((a, b) => b.timestamp - a.timestamp);
    return records;
  }

  // Safely pulls an array of records whether the API returns an array or an object containing arrays
  private extractRecordList(response: any): any[] {
    if (!response) {
      return [];
    }

    // Case 1: Backend returned a plain array directly
    if (Array.isArray(response)) {
      return response;
    }

    // Case 2: Backend wrapped records inside one or more array properties of an object
    if (typeof response === 'object') {
      const combined: any[] = [];
      for (const value of Object.values(response)) {
        if (Array.isArray(value)) {
          combined.push(...value);
        }
      }
      return combined;
    }

    return [];
  }

  // Maps one raw API record (PascalCase or camelCase) into a consistent TransactionRecord
  private mapToTransactionRecord(item: any): TransactionRecord {
    // Pick the best description field available from the API record
    const rawDescription =
      item?.Description ||
      item?.description ||
      item?.Title ||
      item?.title ||
      item?.TransactionType ||
      item?.Type ||
      item?.type ||
      this.buildFallbackDescription(item);

    // Pick the points value from the API record
    const rawPoints =
      item?.Point ??
      item?.point ??
      item?.Points ??
      item?.points ??
      item?.PointAmount ??
      item?.AssignPoint ??
      item?.RedeemPoint ??
      0;

    let points = Number(rawPoints) || 0;

    // If a record represents a redemption/deduction with a positive number, show it as negative
    const rawTypeText = String(item?.TransactionType || item?.Type || item?.type || '').trim();
    const lowerCheck = `${rawTypeText} ${rawDescription}`.toLowerCase();
    if (points > 0 && (lowerCheck.includes('redeem') || lowerCheck.includes('deduct'))) {
      points = -points;
    }

    // Parse and format both short date (card) and full date (detail modal)
    const rawDate =
      item?.CreateDate ||
      item?.createDate ||
      item?.TransactionDate ||
      item?.transactionDate ||
      item?.Date ||
      item?.date ||
      item?.DateTime ||
      item?.AssignDate ||
      '';

    const { dateText, fullDateText, timestamp } = this.formatDate(rawDate);

    // Build clean detail fields for the receipt modal
    const typeText = rawTypeText || (points < 0 ? 'Points Used' : 'Points Earned');
    const amountText = this.formatAmount(item);
    const staffOrMerchant = String(
      item?.StaffName ||
        item?.staffName ||
        item?.MerchantName ||
        item?.OutletName ||
        item?.MerchantId ||
        'LoyalMan Outlet'
    );
    const referenceId = String(
      item?.ReferenceNumber ||
        item?.referenceNumber ||
        item?.TransactionId ||
        item?.RecordId ||
        item?.Id ||
        item?.id ||
        '—'
    );

    return {
      description: String(rawDescription),
      points,
      dateText,
      fullDateText,
      timestamp,
      typeText,
      amountText,
      staffOrMerchant,
      referenceId,
    };
  }

  // Creates a readable fallback label if the API record has no Description field
  private buildFallbackDescription(item: any): string {
    const amount = item?.GrandAmount ?? item?.Amount ?? item?.amount;
    if (amount !== undefined && amount !== null && Number(amount) > 0) {
      return `Purchase RM${Number(amount).toFixed(2)}`;
    }
    return 'Points Transaction';
  }

  // Formats the RM amount if the API record includes a sale/bill amount, else returns empty string
  private formatAmount(item: any): string {
    const raw = item?.GrandAmount ?? item?.Amount ?? item?.amount;
    if (raw === undefined || raw === null || raw === '') {
      return '';
    }
    const num = Number(raw);
    if (Number.isNaN(num) || num <= 0) {
      return '';
    }
    return `RM ${num.toFixed(2)}`;
  }

  // Formats an API date string into short ("16 Dec, 2:30 pm") & full ("16 Dec 2026, 2:30 pm") labels
  private formatDate(rawDate: any): {
    dateText: string;
    fullDateText: string;
    timestamp: number;
  } {
    if (!rawDate) {
      return {
        dateText: 'Date unavailable',
        fullDateText: 'Date unavailable',
        timestamp: 0,
      };
    }

    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) {
      return {
        dateText: String(rawDate),
        fullDateText: String(rawDate),
        timestamp: 0,
      };
    }

    // Short date for the list card, full date with year for the detail receipt modal
    const shortDate = parsed.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
    });
    const fullDate = parsed.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const timePart = parsed
      .toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      .toLowerCase();

    return {
      dateText: `${shortDate}, ${timePart}`,
      fullDateText: `${fullDate}, ${timePart}`,
      timestamp: parsed.getTime(),
    };
  }
}
