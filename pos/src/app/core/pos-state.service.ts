import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MerchantProfile, SelectedCustomer } from '../models/pos.models';

const MERCHANT_STORAGE_KEY = 'loyalman.pos.merchant';
const CUSTOMER_STORAGE_KEY = 'loyalman.pos.customer';
const STAFF_NAME_STORAGE_KEY = 'loyalman.pos.staffName';

@Injectable({ providedIn: 'root' })
export class PosStateService {
  private readonly merchantSubject = new BehaviorSubject<MerchantProfile | null>(
    this.readMerchant()
  );
  private readonly customerSubject = new BehaviorSubject<SelectedCustomer | null>(
    this.readCustomer()
  );
  private readonly staffNameSubject = new BehaviorSubject<string>(
    this.readStorage('local', STAFF_NAME_STORAGE_KEY) ?? ''
  );

  // Reward from the last scanned reward QR code, waiting for staff to approve it
  scannedRewardId = '';

  readonly merchant$ = this.merchantSubject.asObservable();
  readonly selectedCustomer$ = this.customerSubject.asObservable();
  readonly staffName$ = this.staffNameSubject.asObservable();

  get merchant(): MerchantProfile | null {
    return this.merchantSubject.value;
  }

  get selectedCustomer(): SelectedCustomer | null {
    return this.customerSubject.value;
  }

  get staffName(): string {
    return this.staffNameSubject.value;
  }

  get isAuthenticated(): boolean {
    return this.merchantSubject.value !== null && !!this.merchantSubject.value.merchantId;
  }

  setMerchant(profile: MerchantProfile): void {
    const safe = this.sanitizeMerchant(profile);
    this.merchantSubject.next(safe);
    this.writeStorage('session', MERCHANT_STORAGE_KEY, JSON.stringify(safe));
  }

  setStaffName(name: string): void {
    const trimmed = name.trim();
    this.staffNameSubject.next(trimmed);
    if (trimmed) {
      this.writeStorage('local', STAFF_NAME_STORAGE_KEY, trimmed);
    } else {
      this.removeStorage('local', STAFF_NAME_STORAGE_KEY);
    }
  }

  setSelectedCustomer(customer: SelectedCustomer | null): void {
    if (!customer) {
      this.clearSelectedCustomer();
      return;
    }
    const safe = this.sanitizeCustomer(customer);
    this.customerSubject.next(safe);
    this.writeStorage('session', CUSTOMER_STORAGE_KEY, JSON.stringify(safe));
  }

  updateSelectedCustomerPoints(points: number): void {
    const current = this.customerSubject.value;
    if (!current || !Number.isFinite(points)) {
      return;
    }
    this.setSelectedCustomer({ ...current, point: points });
  }

  clearSelectedCustomer(): void {
    this.scannedRewardId = '';
    this.customerSubject.next(null);
    this.removeStorage('session', CUSTOMER_STORAGE_KEY);
  }

  clearStaffName(): void {
    this.staffNameSubject.next('');
    this.removeStorage('local', STAFF_NAME_STORAGE_KEY);
  }

  logout(): void {
    this.scannedRewardId = '';
    this.merchantSubject.next(null);
    this.customerSubject.next(null);
    this.staffNameSubject.next('');
    this.removeStorage('session', MERCHANT_STORAGE_KEY);
    this.removeStorage('session', CUSTOMER_STORAGE_KEY);
    this.removeStorage('local', STAFF_NAME_STORAGE_KEY);
  }

  // Copy only non-secret fields so API Password/ManagerPassword values never enter storage.
  private sanitizeMerchant(source: Partial<MerchantProfile>): MerchantProfile {
    return {
      id: typeof source.id === 'number' ? source.id : 0,
      merchantId: String(source.merchantId ?? '').trim(),
      merchantName: String(source.merchantName ?? '').trim(),
      phone1: String(source.phone1 ?? ''),
      phone2: String(source.phone2 ?? ''),
      fax: String(source.fax ?? ''),
      image: String(source.image ?? ''),
      imageByte: String(source.imageByte ?? ''),
      address: String(source.address ?? ''),
      createDate: String(source.createDate ?? ''),
      status: String(source.status ?? ''),
    };
  }

  private sanitizeCustomer(source: Partial<SelectedCustomer>): SelectedCustomer {
    return {
      userId: String(source.userId ?? ''),
      name: String(source.name ?? '').trim(),
      email: String(source.email ?? ''),
      phoneNumber: String(source.phoneNumber ?? '').trim(),
      birthDate: String(source.birthDate ?? ''),
      tier: String(source.tier ?? ''),
      accountStatus: String(source.accountStatus ?? ''),
      point: typeof source.point === 'number' && Number.isFinite(source.point) ? source.point : null,
      balance:
        typeof source.balance === 'number' && Number.isFinite(source.balance) ? source.balance : null,
      totalTopupAmount:
        typeof source.totalTopupAmount === 'number' && Number.isFinite(source.totalTopupAmount)
          ? source.totalTopupAmount
          : null,
      totalStamp:
        typeof source.totalStamp === 'number' && Number.isFinite(source.totalStamp)
          ? source.totalStamp
          : null,
      pointBonus:
        typeof source.pointBonus === 'number' && Number.isFinite(source.pointBonus)
          ? source.pointBonus
          : null,
      walletId: source.walletId ? String(source.walletId) : null,
      walletStatus: source.walletStatus ? String(source.walletStatus) : null,
      walletCreateDate: source.walletCreateDate ? String(source.walletCreateDate) : null,
      referralCode: String(source.referralCode ?? ''),
      image: source.image ? String(source.image) : null,
      notificationStatus:
        typeof source.notificationStatus === 'boolean' ? source.notificationStatus : null,
    };
  }

  private readMerchant(): MerchantProfile | null {
    const raw = this.readStorage('session', MERCHANT_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    try {
      const parsed = JSON.parse(raw) as Partial<MerchantProfile>;
      const safe = this.sanitizeMerchant(parsed);
      return safe.merchantId ? safe : null;
    } catch {
      this.removeStorage('session', MERCHANT_STORAGE_KEY);
      return null;
    }
  }

  private readCustomer(): SelectedCustomer | null {
    const raw = this.readStorage('session', CUSTOMER_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    try {
      const parsed = JSON.parse(raw) as Partial<SelectedCustomer>;
      const safe = this.sanitizeCustomer(parsed);
      return safe.phoneNumber ? safe : null;
    } catch {
      this.removeStorage('session', CUSTOMER_STORAGE_KEY);
      return null;
    }
  }

  private readStorage(scope: 'local' | 'session', key: string): string | null {
    try {
      const storage = scope === 'local' ? window.localStorage : window.sessionStorage;
      return storage.getItem(key);
    } catch {
      return null;
    }
  }

  private writeStorage(scope: 'local' | 'session', key: string, value: string): void {
    try {
      const storage = scope === 'local' ? window.localStorage : window.sessionStorage;
      storage.setItem(key, value);
    } catch {
      // Storage may be blocked in restricted browser contexts.
    }
  }

  private removeStorage(scope: 'local' | 'session', key: string): void {
    try {
      const storage = scope === 'local' ? window.localStorage : window.sessionStorage;
      storage.removeItem(key);
    } catch {
      // Ignore storage removal errors.
    }
  }
}
