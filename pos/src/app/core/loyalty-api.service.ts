import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, firstValueFrom, forkJoin, map, of, switchMap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AssignPointRecordApiResponse,
  AssignPointRequest,
  CashSpendRequest,
  CustomerTransactionItem,
  FindMemberApiResponse,
  MemberDetailsApiResponse,
  MerchantLoginApiResponse,
  MerchantProfile,
  PosApiError,
  RecordSaleAndPointsInput,
  RecordSaleAndPointsResult,
  RedeemRewardInput,
  RedeemRewardResult,
  RedeemVoucherInput,
  RedeemVoucherResult,
  ScanMemberApiResponse,
  ScanRewardRequest,
  SelectedCustomer,
  SpendRecordApiResponse,
  VoucherApiResponse,
  VoucherItem,
} from '../models/pos.models';
import { PosStateService } from './pos-state.service';
import {
  calculatePoints,
  generateReferenceNumber,
  getItemType,
  isVoucherExpired,
  looksLikeFailureText,
  parseApiDate,
  parseJsonOrTextError,
} from './pos-utils';

const DEFAULT_API_ORIGIN = 'https://xcodeappapi.xcode.com.my';

@Injectable({ providedIn: 'root' })
export class LoyaltyApiService {
  private readonly http = inject(HttpClient);
  private readonly posState = inject(PosStateService);

  loginMerchant(merchantId: string, password: string): Observable<MerchantProfile> {
    const trimmedId = merchantId.trim();
    if (!trimmedId || !password) {
      return throwError(() => new PosApiError('Enter both Merchant ID and password.'));
    }

    return this.postText('/api/MerchantLogin/MerchantPosMachineLoginGetProfile', {
      MerchantId: trimmedId,
      Password: password,
    }).pipe(
      map((rawText) => {
        const parsed = this.parseJsonStrict<MerchantLoginApiResponse>(
          rawText,
          'Invalid Merchant ID or password.'
        );
        if (!parsed || !parsed.MerchantId) {
          throw new PosApiError('Invalid Merchant ID or password.', 200, rawText);
        }
        return this.mapMerchantProfile(parsed);
      }),
      catchError((error: unknown) => this.handleHttpError(error, 'Unable to log in. Please try again.'))
    );
  }

  scanMemberByPhone(phone: string): Observable<SelectedCustomer> {
    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
      return throwError(() => new PosApiError('No phone number found in QR code.'));
    }

    // ScanGetMemberDetails expects { Phone }, unlike other endpoints that use { PhoneNumber }.
    return this.postText('/api/MerchantScanMemberInfo/ScanGetMemberDetails', {
      Phone: trimmedPhone,
    }).pipe(
      map((rawText) => {
        const parsed = this.parseJsonStrict<ScanMemberApiResponse>(
          rawText,
          'Customer not found',
          404
        );
        if (!parsed || (!parsed.Phone && !parsed.FullName && !parsed.UserId)) {
          throw new PosApiError('Customer not found', 404, rawText);
        }
        return this.mapScannedCustomer(parsed, trimmedPhone);
      }),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return throwError(() => new PosApiError('Customer not found', 404));
        }
        return this.handleHttpError(error, 'Unable to load customer details.');
      })
    );
  }

  findMemberByPhone(phoneNumber: string): Observable<SelectedCustomer> {
    const trimmedPhone = phoneNumber.trim();
    if (!trimmedPhone) {
      return throwError(() => new PosApiError('Enter a phone number.'));
    }

    return this.postText('/api/ManageMember/FindMemberByPhone', {
      PhoneNumber: trimmedPhone,
    }).pipe(
      map((rawText) => {
        const parsed = this.parseJsonStrict<FindMemberApiResponse>(
          rawText,
          'Customer not found',
          404
        );
        if (!parsed || (!parsed.PhoneNumber && !parsed.Name && !parsed.UserId)) {
          throw new PosApiError('Customer not found', 404, rawText);
        }
        return this.mapFoundCustomer(parsed, trimmedPhone);
      }),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return throwError(() => new PosApiError('Customer not found', 404));
        }
        return this.handleHttpError(error, 'Unable to find customer.');
      })
    );
  }

  getMemberDetails(phoneNumber: string): Observable<SelectedCustomer> {
    const trimmedPhone = phoneNumber.trim();
    if (!trimmedPhone) {
      return throwError(() => new PosApiError('Enter a phone number.'));
    }

    return this.postText('/api/MemberDetails/GetMemberDetails', {
      PhoneNumber: trimmedPhone,
    }).pipe(
      map((rawText) => {
        const parsed = this.parseJsonStrict<MemberDetailsApiResponse>(
          rawText,
          'Customer not found',
          404
        );
        if (!parsed || (!parsed.PhoneNumber && !parsed.Name && !parsed.UserId)) {
          throw new PosApiError('Customer not found', 404, rawText);
        }
        return this.mapMemberDetails(parsed, trimmedPhone);
      }),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return throwError(() => new PosApiError('Customer not found', 404));
        }
        return this.handleHttpError(error, 'Unable to load customer points.');
      })
    );
  }

  recordCashSaleAndPoints(input: RecordSaleAndPointsInput): Observable<RecordSaleAndPointsResult> {
    const phone = input.phoneNumber.trim();
    const staffName = input.staffName.trim();
    const staffPassword = input.staffPassword;
    let merchantId: string;

    try {
      merchantId = this.requireMerchantId();
    } catch (error) {
      return throwError(() => error);
    }

    if (!phone) {
      return throwError(() => new PosApiError('Select a customer first.'));
    }
    const normalizedAmount = Math.round(input.amount * 100) / 100;
    if (!Number.isFinite(input.amount) || input.amount <= 0 || normalizedAmount < 0.01) {
      return throwError(() => new PosApiError('Enter a bill amount of at least RM0.01.'));
    }
    if (!staffName || !staffPassword) {
      return throwError(() => new PosApiError('Enter staff name and staff password.'));
    }

    const expectedPoints = calculatePoints(normalizedAmount);
    const referenceNumber =
      input.referenceNumber?.trim() || generateReferenceNumber(environment.groupPrefix || 'POS');

    const spendBody: CashSpendRequest = {
      ReferenceNumber: referenceNumber,
      Amount: normalizedAmount,
      PhoneNumber: phone,
      PaymentMethod: 'Cash',
      ReceiptXaml: '',
      UseStampDiscount: false,
      DiscountAmount: 0,
      GrandAmount: normalizedAmount,
      MerchantId: merchantId,
      StampUseCount: 0,
      StaffName: staffName,
      StaffPassword: staffPassword,
    };

    // CashSpend auto-credits points on the live API and returns HTTP 200 text/plain
    // ("Spend-<guid>" on success, "Staff Not Found" on bad staff credentials).
    // Check points before and after so AssignPoint only fills any shortfall.
    return this.getMemberDetails(phone).pipe(
      switchMap((beforeMember) => {
        const pointsBefore = beforeMember.point ?? 0;
        return this.postText('/api/MerchantSpend/CashSpend', spendBody).pipe(
          map((rawSpend) =>
            this.parsePlainOrJsonSuccess(rawSpend, 'Cash sale could not be recorded.')
          ),
          switchMap((cashSpendResponse) =>
            this.getMemberDetails(phone).pipe(
              switchMap((afterMember) => {
                if (afterMember.point === null) {
                  return throwError(
                    () =>
                      new PosApiError(
                        `Sale recorded (Ref: ${referenceNumber}), but updated points could not be verified. Check History before retrying.`
                      )
                  );
                }

                const pointsAfterCashSpend = afterMember.point;
                const autoCreditedPoints = Math.max(0, pointsAfterCashSpend - pointsBefore);
                const pointsToAssign = Math.max(0, expectedPoints - autoCreditedPoints);

                if (pointsToAssign === 0) {
                  return of<RecordSaleAndPointsResult>({
                    referenceNumber,
                    amount: normalizedAmount,
                    expectedPoints,
                    pointsBefore,
                    pointsAfterCashSpend,
                    autoCreditedPoints,
                    assignedPoints: 0,
                    newTotalPoints: pointsAfterCashSpend,
                    usedAssignPoint: false,
                    cashSpendResponse,
                    assignPointResponse: null,
                  });
                }

                const assignBody: AssignPointRequest = {
                  PhoneNumber: phone,
                  Point: pointsToAssign,
                  MerchantId: merchantId,
                  Description:
                    input.description?.trim() || `Purchase RM${normalizedAmount.toFixed(2)}`,
                  StaffName: staffName,
                  StaffPassword: staffPassword,
                };

                return this.postText('/api/ManagePoint/AssignPoint', assignBody).pipe(
                  map((rawAssign) =>
                    this.parsePlainOrJsonSuccess(rawAssign, 'Points could not be added.')
                  ),
                  switchMap((assignPointResponse) =>
                    this.getMemberDetails(phone).pipe(
                      catchError(() => of(null)),
                      map((finalMember) => ({
                        referenceNumber,
                        amount: normalizedAmount,
                        expectedPoints,
                        pointsBefore,
                        pointsAfterCashSpend,
                        autoCreditedPoints,
                        assignedPoints: pointsToAssign,
                        newTotalPoints:
                          finalMember?.point ?? pointsAfterCashSpend + pointsToAssign,
                        usedAssignPoint: true,
                        cashSpendResponse,
                        assignPointResponse,
                      }))
                    )
                  )
                );
              }),
              catchError((postSpendError: unknown) => {
                if (
                  postSpendError instanceof PosApiError &&
                  postSpendError.message.includes(`Ref: ${referenceNumber}`)
                ) {
                  return throwError(() => postSpendError);
                }
                const status =
                  postSpendError instanceof PosApiError
                    ? postSpendError.status
                    : postSpendError instanceof HttpErrorResponse
                      ? postSpendError.status
                      : undefined;
                const detail =
                  postSpendError instanceof PosApiError
                    ? postSpendError.message
                    : postSpendError instanceof HttpErrorResponse &&
                        typeof postSpendError.error === 'string'
                      ? parseJsonOrTextError(postSpendError.error, '')
                      : '';
                const suffix = detail ? ` (${detail})` : '';
                return throwError(
                  () =>
                    new PosApiError(
                      `Sale recorded (Ref: ${referenceNumber}), but points could not be verified or added${suffix}. Check History before retrying.`,
                      status
                    )
                );
              })
            )
          )
        );
      }),
      catchError((error: unknown) =>
        this.handleHttpError(error, 'Unable to record sale and points.')
      )
    );
  }

  getVouchersByPhone(phoneNumber: string): Observable<VoucherItem[]> {
    const trimmedPhone = phoneNumber.trim();
    if (!trimmedPhone) {
      return throwError(() => new PosApiError('Select a customer first.'));
    }

    return this.postText('/api/MemberVoucher/GetVoucherByPhone', {
      PhoneNumber: trimmedPhone,
    }).pipe(
      map((rawText) => {
        const list = this.parseJsonArrayOrEmpty<VoucherApiResponse>(rawText, 'Unable to load vouchers.');
        return list.map((item) => this.mapVoucher(item));
      }),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return of([]);
        }
        return this.handleHttpError(error, 'Unable to load vouchers.');
      })
    );
  }

  redeemVoucher(input: RedeemVoucherInput): Observable<RedeemVoucherResult> {
    const rewardId = input.rewardId.trim();
    const phone = input.phoneNumber.trim();
    const staffName = input.staffName.trim();
    const staffPassword = input.staffPassword;
    let merchantId: string;

    try {
      merchantId = this.requireMerchantId();
    } catch (error) {
      return throwError(() => error);
    }

    if (
      input.voucher &&
      (input.voucher.isExpired || isVoucherExpired(input.voucher.expireDate, input.voucher.status))
    ) {
      return throwError(() => new PosApiError('This voucher has expired and cannot be redeemed.'));
    }
    if (!rewardId || !phone) {
      return throwError(() => new PosApiError('Voucher and customer phone number are required.'));
    }
    if (!staffName || !staffPassword) {
      return throwError(() => new PosApiError('Enter staff name and staff password.'));
    }

    const referenceNumber =
      input.referenceNumber?.trim() || generateReferenceNumber(environment.groupPrefix || 'VCH');

    // ScanReward uses underscored Reward_Id and Merchant_Id keys in Swagger.
    const body: ScanRewardRequest = {
      Reward_Id: rewardId,
      Merchant_Id: merchantId,
      PhoneNumber: phone,
      ReferenceNumber: referenceNumber,
      StaffName: staffName,
      StaffPassword: staffPassword,
    };

    return this.postText('/api/MerchantScanReward/ScanReward', body).pipe(
      map((rawText) => {
        const response = this.parsePlainOrJsonSuccess(
          rawText,
          'Voucher could not be recorded.'
        );
        return {
          rewardId,
          referenceNumber,
          response,
        };
      }),
      catchError((error: unknown) =>
        this.handleHttpError(error, 'Unable to record voucher.')
      )
    );
  }

  // Loads every reward that customers can spend points on, cheapest first
  async getRewards(): Promise<VoucherItem[]> {
    const baseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
    const url = `${baseUrl}/api/MemberReward/GetRewards`;

    try {
      const rawText = await firstValueFrom(this.http.get(url, { responseType: 'text' }));
      const list = this.parseJsonArrayOrEmpty<VoucherApiResponse>(rawText, 'Unable to load rewards.');
      const rewards = list
        .map((item) => this.mapVoucher(item))
        .filter((item) => item.type !== 'Voucher' && item.rewardId && this.isAvailable(item))
        .map((item) => ({ ...item, type: 'Reward' }));
      return rewards.sort((a, b) => a.point - b.point);
    } catch (error) {
      return firstValueFrom(this.handleHttpError(error, 'Unable to load rewards.'));
    }
  }

  // Returns true for items that are active and not expired
  private isAvailable(item: VoucherItem): boolean {
    const status = item.status.trim().toLowerCase() || 'active';
    return status === 'active' && !item.isExpired;
  }

  // Redeems a reward: checks the balance, records it with ScanReward, then makes sure the points
  // were really spent. Returns the new balance read back from the API.
  async redeemReward(input: RedeemRewardInput): Promise<RedeemRewardResult> {
    const { reward, phoneNumber, staffName, staffPassword } = input;

    const pointsBefore = await this.readPoints(phoneNumber);
    if (pointsBefore < reward.point) {
      throw new PosApiError(
        `Not enough points: ${reward.point} needed, the customer has ${pointsBefore}.`
      );
    }

    const recorded = await firstValueFrom(
      this.redeemVoucher({
        rewardId: reward.rewardId,
        phoneNumber,
        staffName,
        staffPassword,
        voucher: reward,
      })
    );
    const referenceNumber = recorded.referenceNumber;

    // From here on the reward is already recorded, so every error must warn against a second try
    try {
      const targetPoints = pointsBefore - reward.point;
      let pointsNow = await this.readPoints(phoneNumber);

      // If ScanReward did not take the points itself, take what is missing with a negative AssignPoint
      if (pointsNow > targetPoints) {
        const body: AssignPointRequest = {
          PhoneNumber: phoneNumber,
          Point: targetPoints - pointsNow,
          MerchantId: this.requireMerchantId(),
          Description: `Redeemed ${reward.name}`,
          StaffName: staffName,
          StaffPassword: staffPassword,
        };
        const rawText = await firstValueFrom(this.postText('/api/ManagePoint/AssignPoint', body));
        this.parsePlainOrJsonSuccess(rawText, 'Points could not be taken.');
        pointsNow = await this.readPoints(phoneNumber);
      }

      if (pointsNow > targetPoints) {
        throw new PosApiError(`the balance is still ${pointsNow} points`);
      }
      return { referenceNumber, newTotalPoints: pointsNow };
    } catch (error) {
      const reason = error instanceof PosApiError ? ` (${error.message})` : '';
      throw new PosApiError(
        `Reward recorded (Ref: ${referenceNumber}), but the points could not be confirmed as spent${reason}. Check the customer's points before trying again.`
      );
    }
  }

  // Reads the customer's current points from the API
  private async readPoints(phoneNumber: string): Promise<number> {
    const member = await firstValueFrom(this.getMemberDetails(phoneNumber));
    if (member.point === null) {
      throw new PosApiError('The customer\'s points could not be read.');
    }
    return member.point;
  }

  getCustomerTransactions(phoneNumber: string): Observable<CustomerTransactionItem[]> {
    const trimmedPhone = phoneNumber.trim();
    if (!trimmedPhone) {
      return throwError(() => new PosApiError('Select a customer first.'));
    }

    const spends$ = this.postText('/api/MerchantTransactionHistories/GetMemberSpendRecords', {
      PhoneNumber: trimmedPhone,
    }).pipe(
      map((rawText) =>
        this.parseJsonArrayOrEmpty<SpendRecordApiResponse>(
          rawText,
          'Unable to load sales history.'
        )
      ),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return of<SpendRecordApiResponse[]>([]);
        }
        return this.handleHttpError(error, 'Unable to load sales history.');
      })
    );

    const points$ = this.postText('/api/History/GetAssignPointRecordByPhoneNumber', {
      PhoneNumber: trimmedPhone,
    }).pipe(
      map((rawText) =>
        this.parseJsonArrayOrEmpty<AssignPointRecordApiResponse>(
          rawText,
          'Unable to load point history.'
        )
      ),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return of<AssignPointRecordApiResponse[]>([]);
        }
        return this.handleHttpError(error, 'Unable to load point history.');
      })
    );

    return forkJoin([spends$, points$]).pipe(
      map(([spends, pointRecords]) => {
        const saleItems = spends.map((spend) => this.mapSpendRecord(spend));
        const pointItems = pointRecords.map((record) => this.mapPointRecord(record));
        return [...saleItems, ...pointItems].sort((a, b) => b.timestampMs - a.timestampMs);
      })
    );
  }

  private postText(path: string, body: unknown): Observable<string> {
    const baseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
    return this.http.post(`${baseUrl}${path}`, body, { responseType: 'text' });
  }

  private requireMerchantId(): string {
    const merchantId = this.posState.merchant?.merchantId?.trim() ?? '';
    if (!merchantId) {
      throw new PosApiError('Please log in as a merchant first.', 401);
    }
    return merchantId;
  }

  private parseJsonStrict<T>(rawText: string, fallbackError: string, status = 200): T {
    const trimmed = rawText?.trim() ?? '';
    if (!trimmed) {
      throw new PosApiError(fallbackError, status, rawText);
    }

    try {
      return JSON.parse(trimmed) as T;
    } catch {
      const message = looksLikeFailureText(trimmed) ? trimmed : fallbackError;
      throw new PosApiError(message, status, rawText);
    }
  }

  private parseJsonArrayOrEmpty<T>(rawText: string, fallbackError: string): T[] {
    const trimmed = rawText?.trim() ?? '';
    if (!trimmed) {
      return [];
    }

    try {
      const parsed: unknown = JSON.parse(trimmed);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      if (/\b(no\s+(voucher|reward|record|history|spend|point)|not found)\b/i.test(trimmed)) {
        return [];
      }
      throw new PosApiError(
        looksLikeFailureText(trimmed) ? trimmed : fallbackError,
        200,
        rawText
      );
    }
  }

  // CashSpend returns HTTP 200 text/plain even on success ("Spend-<guid>"),
  // so only reject empty text or recognized failure wording.
  private parsePlainOrJsonSuccess(rawText: string, fallbackError: string): unknown {
    const trimmed = rawText?.trim() ?? '';
    if (!trimmed) {
      throw new PosApiError(fallbackError, 200, rawText);
    }

    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (typeof parsed === 'string' && looksLikeFailureText(parsed)) {
        throw new PosApiError(parsed.trim(), 200, rawText);
      }
      return parsed;
    } catch (error) {
      if (error instanceof PosApiError) {
        throw error;
      }
      if (looksLikeFailureText(trimmed)) {
        throw new PosApiError(trimmed, 200, rawText);
      }
      return trimmed;
    }
  }

  private handleHttpError(error: unknown, fallbackMessage: string): Observable<never> {
    if (error instanceof PosApiError) {
      return throwError(() => error);
    }
    if (error instanceof HttpErrorResponse) {
      const rawBody = typeof error.error === 'string' ? error.error : '';
      const message = rawBody
        ? parseJsonOrTextError(rawBody, fallbackMessage)
        : fallbackMessage;
      return throwError(() => new PosApiError(message, error.status, rawBody));
    }
    return throwError(() => new PosApiError(fallbackMessage));
  }

  private mapMerchantProfile(raw: MerchantLoginApiResponse): MerchantProfile {
    return {
      id: typeof raw.Id === 'number' ? raw.Id : 0,
      merchantId: String(raw.MerchantId ?? '').trim(),
      merchantName: String(raw.MerchantName ?? '').trim(),
      phone1: String(raw.Phone1 ?? ''),
      phone2: String(raw.Phone2 ?? ''),
      fax: String(raw.Fax ?? ''),
      image: String(raw.Image ?? ''),
      imageByte: String(raw.ImageByte ?? ''),
      address: String(raw.Address ?? ''),
      createDate: String(raw.CreateDate ?? ''),
      status: String(raw.Status ?? ''),
    };
  }

  private mapScannedCustomer(raw: ScanMemberApiResponse, fallbackPhone: string): SelectedCustomer {
    return {
      userId: String(raw.UserId ?? ''),
      name: String(raw.FullName ?? '').trim(),
      email: String(raw.Email ?? ''),
      phoneNumber: String(raw.Phone ?? fallbackPhone).trim(),
      birthDate: String(raw.BirthDate ?? ''),
      tier: String(raw.VIPTier ?? raw.Tier ?? ''),
      accountStatus: String(raw.AccountStatus ?? ''),
      point: this.toNullableNumber(raw.Point),
      balance: this.toNullableNumber(raw.Balance),
      totalTopupAmount: this.toNullableNumber(raw.TotalTopupAmount),
      totalStamp: null,
      pointBonus: this.toNullableNumber(raw.PointBonus),
      walletId: raw.WalletId ? String(raw.WalletId) : null,
      walletStatus: raw.Status ? String(raw.Status) : null,
      walletCreateDate: raw.WalletCreateDate ? String(raw.WalletCreateDate) : null,
      referralCode: String(raw.ReferralCode ?? ''),
      image: raw.Image ? String(raw.Image) : null,
      notificationStatus: this.toNullableBoolean(raw.NotificationStatus),
    };
  }

  private mapFoundCustomer(raw: FindMemberApiResponse, fallbackPhone: string): SelectedCustomer {
    return {
      userId: String(raw.UserId ?? ''),
      name: String(raw.Name ?? '').trim(),
      email: String(raw.Email ?? ''),
      phoneNumber: String(raw.PhoneNumber ?? fallbackPhone).trim(),
      birthDate: String(raw.BirthDate ?? ''),
      tier: String(raw.Tier ?? ''),
      accountStatus: String(raw.AccountStatus ?? ''),
      point: null,
      balance: null,
      totalTopupAmount: null,
      totalStamp: null,
      pointBonus: null,
      walletId: null,
      walletStatus: null,
      walletCreateDate: null,
      referralCode: String(raw.ReferralCode ?? ''),
      image: raw.Image ? String(raw.Image) : null,
      notificationStatus: this.toNullableBoolean(raw.NotificationStatus),
    };
  }

  private mapMemberDetails(raw: MemberDetailsApiResponse, fallbackPhone: string): SelectedCustomer {
    return {
      userId: String(raw.UserId ?? ''),
      name: String(raw.Name ?? '').trim(),
      email: String(raw.Email ?? ''),
      phoneNumber: String(raw.PhoneNumber ?? fallbackPhone).trim(),
      birthDate: String(raw.BirthDate ?? ''),
      tier: String(raw.Tier ?? ''),
      accountStatus: String(raw.AccountStatus ?? ''),
      point: this.toNullableNumber(raw.Point),
      balance: this.toNullableNumber(raw.Balance),
      totalTopupAmount: this.toNullableNumber(raw.TotalTopupAmount),
      totalStamp: this.toNullableNumber(raw.TotalStamp),
      pointBonus: this.toNullableNumber(raw.PointBonus),
      walletId: raw.WalletId ? String(raw.WalletId) : null,
      walletStatus: raw.Status ? String(raw.Status) : null,
      walletCreateDate: raw.CreateDate ? String(raw.CreateDate) : null,
      referralCode: String(raw.ReferralCode ?? ''),
      image: raw.Image ? String(raw.Image) : null,
      notificationStatus: this.toNullableBoolean(raw.NotificationStatus),
    };
  }

  private mapVoucher(raw: VoucherApiResponse): VoucherItem {
    const image = String(raw.Image ?? '').trim();
    const apiOrigin = environment.apiBaseUrl
      ? environment.apiBaseUrl.replace(/\/+$/, '')
      : DEFAULT_API_ORIGIN;
    const expireDate = String(raw.ExpireDate ?? '');
    const status = String(raw.Status ?? '');

    return {
      id: typeof raw.Id === 'number' ? raw.Id : 0,
      rewardId: String(raw.RewardId ?? '').trim(),
      name: String(raw.Name ?? raw.Title ?? 'Voucher').trim(),
      image,
      imageUrl: image ? `${apiOrigin}/${image.replace(/^\/+/, '')}` : null,
      imageByte: String(raw.ImageByte ?? ''),
      title: String(raw.Title ?? raw.Name ?? '').trim(),
      subTitle: String(raw.SubTitle ?? ''),
      type: getItemType(String(raw.Type ?? ''), String(raw.Category ?? '')),
      point: typeof raw.Point === 'number' && Number.isFinite(raw.Point) ? raw.Point : 0,
      shortTitle: String(raw.ShortTitle ?? ''),
      description: String(raw.Description ?? ''),
      tnc: String(raw.TnC ?? ''),
      createDate: String(raw.CreateDate ?? ''),
      expireDate,
      status,
      category: String(raw.Category ?? ''),
      discountAmount: this.toNullableNumber(raw.DiscountAmount),
      isExpired: isVoucherExpired(expireDate, status),
    };
  }

  private mapSpendRecord(raw: SpendRecordApiResponse): CustomerTransactionItem {
    // Use SpendTime (ISO local); UpdateTime uses DD/MM/YYYY format on the live API.
    const timestamp = String(raw.SpendTime ?? '');
    const parsedDate = parseApiDate(timestamp);
    const paymentMethod = String(raw.PaymentMethod ?? 'Cash').trim();

    return {
      id: String(raw.SpendId ?? `spend-${raw.Id ?? 0}`),
      type: 'sale',
      timestamp,
      timestampMs: parsedDate?.getTime() ?? 0,
      description: paymentMethod ? `${paymentMethod} sale` : 'Sale',
      amount: this.toNullableNumber(raw.GrandAmount ?? raw.Amount),
      points: this.toNullableNumber(raw.RewardPoint),
      referenceNumber: String(raw.ReferenceNumber ?? ''),
      staffName: String(raw.StaffName ?? ''),
      merchantId: String(raw.MerchantId ?? ''),
      status: String(raw.Status ?? raw.IsPaid ?? ''),
      paymentMethod,
    };
  }

  private mapPointRecord(raw: AssignPointRecordApiResponse): CustomerTransactionItem {
    const timestamp = String(raw.DateAssign ?? '');
    const parsedDate = parseApiDate(timestamp);

    return {
      id: String(raw.PointRecordId ?? `point-${raw.Id ?? 0}`),
      type: 'points',
      timestamp,
      timestampMs: parsedDate?.getTime() ?? 0,
      description: String(raw.Description ?? 'Points added').trim() || 'Points added',
      amount: null,
      points: this.toNullableNumber(raw.Point),
      referenceNumber: String(raw.PointRecordId ?? ''),
      staffName: String(raw.StaffName ?? ''),
      merchantId: String(raw.MerchantId ?? ''),
      status: 'Completed',
      paymentMethod: '',
    };
  }

  private toNullableNumber(value: unknown): number | null {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }
    return null;
  }

  private toNullableBoolean(value: unknown): boolean | null {
    if (typeof value === 'boolean') {
      return value;
    }
    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();
      if (normalized === 'true') {
        return true;
      }
      if (normalized === 'false') {
        return false;
      }
    }
    return null;
  }
}
