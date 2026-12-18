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

    // Pick the points value (falls back to floored RM amount if only Amount is provided)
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
    const typeText = String(item?.Type || item?.TransactionType || rawDescription || '').toLowerCase();
    if (points > 0 && (typeText.includes('redeem') || typeText.includes('deduct'))) {
      points = -points;
    }

    // Parse and format the transaction date/time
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

    const { dateText, timestamp } = this.formatDate(rawDate);

    return {
      description: String(rawDescription),
      points,
      dateText,
      timestamp,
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

  // Formats an API date string into a friendly label like "16 Dec, 2:30 pm" plus a sortable timestamp
  private formatDate(rawDate: any): { dateText: string; timestamp: number } {
    if (!rawDate) {
      return { dateText: 'Date unavailable', timestamp: 0 };
    }

    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) {
      return { dateText: String(rawDate), timestamp: 0 };
    }

    // Format day/month and 12-hour time to match the assignment wireframe
    const datePart = parsed.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
    });
    const timePart = parsed
      .toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      .toLowerCase();

    return {
      dateText: `${datePart}, ${timePart}`,
      timestamp: parsed.getTime(),
    };
  }
}
