export interface JwtTokenResponse {
  SuccessToken?: string;
  TokenMinutes?: string;
  TokenRoles?: string;
  successToken?: string;
  tokenMinutes?: string;
  tokenRoles?: string;
}

export interface MerchantLoginApiResponse {
  Id?: number;
  MerchantId?: string;
  MerchantName?: string;
  Phone1?: string | null;
  Phone2?: string | null;
  Fax?: string | null;
  Image?: string | null;
  ImageByte?: string | null;
  Address?: string | null;
  CreateDate?: string | null;
  Status?: string | null;
  Password?: string | null;
  ManagerPassword?: string | null;
}

export interface MerchantProfile {
  id: number;
  merchantId: string;
  merchantName: string;
  phone1: string;
  phone2: string;
  fax: string;
  image: string;
  imageByte: string;
  address: string;
  createDate: string;
  status: string;
}

export interface ScanMemberApiResponse {
  UserId?: string | null;
  FullName?: string | null;
  Email?: string | null;
  Phone?: string | null;
  BirthDate?: string | null;
  VIPTier?: string | null;
  NotificationStatus?: boolean | string | null;
  AccountStatus?: string | null;
  RegisterTime?: string | null;
  Image?: string | null;
  DeviceId?: string | null;
  WalletId?: string | null;
  Balance?: number | null;
  TotalTopupAmount?: number | null;
  Point?: number | null;
  WalletCreateDate?: string | null;
  Status?: string | null;
  PointBonus?: number | null;
  ReferralCode?: string | null;
  ReferralBy?: string | null;
  Tier?: string | null;
  Password?: string | null;
}

export interface FindMemberApiResponse {
  Id?: number;
  UserId?: string | null;
  Name?: string | null;
  Email?: string | null;
  PhoneNumber?: string | null;
  BirthDate?: string | null;
  ReferralCode?: string | null;
  ReferralBy?: string | null;
  Tier?: string | null;
  Image?: string | null;
  ImageByte?: string | null;
  FirstLogin?: string | null;
  EmailSubcribe?: string | null;
  NotificationStatus?: string | boolean | null;
  AccountStatus?: string | null;
  RegisterTime?: string | null;
  DeviceId?: string | null;
  DeliveryStatus?: string | null;
  EmailVerified?: boolean | null;
  PhoneVerified?: boolean | null;
  Password?: string | null;
}

export interface MemberDetailsApiResponse {
  UserId?: string | null;
  Name?: string | null;
  Email?: string | null;
  PhoneNumber?: string | null;
  BirthDate?: string | null;
  ReferralCode?: string | null;
  ReferralBy?: string | null;
  Tier?: string | null;
  Image?: string | null;
  ImageByte?: string | null;
  FirstLogin?: string | null;
  EmailSubcribe?: string | null;
  NotificationStatus?: string | boolean | null;
  AccountStatus?: string | null;
  RegisterTime?: string | null;
  DeviceId?: string | null;
  WalletId?: string | null;
  Balance?: number | null;
  TotalTopupAmount?: number | null;
  Point?: number | null;
  CreateDate?: string | null;
  ExpireDate?: string | null;
  Status?: string | null;
  PointBonus?: number | null;
  TotalStamp?: number | null;
  EmailVerified?: boolean | null;
  PhoneVerified?: boolean | null;
  Password?: string | null;
}

export interface SelectedCustomer {
  userId: string;
  name: string;
  email: string;
  phoneNumber: string;
  birthDate: string;
  tier: string;
  accountStatus: string;
  point: number | null;
  balance: number | null;
  totalTopupAmount: number | null;
  totalStamp: number | null;
  pointBonus: number | null;
  walletId: string | null;
  walletStatus: string | null;
  walletCreateDate: string | null;
  referralCode: string;
  image: string | null;
  notificationStatus: boolean | null;
}

export interface CashSpendRequest {
  ReferenceNumber: string;
  Amount: number;
  PhoneNumber: string;
  PaymentMethod: string;
  ReceiptXaml: string;
  UseStampDiscount: boolean;
  DiscountAmount: number;
  GrandAmount: number;
  MerchantId: string;
  StampUseCount: number;
  StaffName: string;
  StaffPassword: string;
}

export interface AssignPointRequest {
  PhoneNumber: string;
  Point: number;
  MerchantId: string;
  Description: string;
  StaffName: string;
  StaffPassword: string;
}

export interface RecordSaleAndPointsInput {
  phoneNumber: string;
  amount: number;
  staffName: string;
  staffPassword: string;
  description?: string;
  referenceNumber?: string;
}

export interface RecordSaleAndPointsResult {
  referenceNumber: string;
  amount: number;
  expectedPoints: number;
  pointsBefore: number;
  pointsAfterCashSpend: number;
  autoCreditedPoints: number;
  assignedPoints: number;
  newTotalPoints: number;
  usedAssignPoint: boolean;
  cashSpendResponse: unknown;
  assignPointResponse: unknown | null;
}

export interface VoucherApiResponse {
  Id?: number;
  RewardId?: string | null;
  Name?: string | null;
  Image?: string | null;
  ImageByte?: string | null;
  Title?: string | null;
  SubTitle?: string | null;
  Type?: string | null;
  Point?: number | null;
  ShortTitle?: string | null;
  Description?: string | null;
  DescriptionIOS?: string | null;
  TnC?: string | null;
  CreateDate?: string | null;
  ExpireDate?: string | null;
  Status?: string | null;
  Category?: string | null;
  DiscountAmount?: number | null;
}

export interface VoucherItem {
  id: number;
  rewardId: string;
  name: string;
  image: string;
  imageUrl: string | null;
  imageByte: string;
  title: string;
  subTitle: string;
  type: string;
  point: number;
  shortTitle: string;
  description: string;
  tnc: string;
  createDate: string;
  expireDate: string;
  status: string;
  category: string;
  discountAmount: number | null;
  isExpired: boolean;
}

export interface ScanRewardRequest {
  Reward_Id: string;
  Merchant_Id: string;
  PhoneNumber: string;
  ReferenceNumber: string;
  StaffName: string;
  StaffPassword: string;
}

export interface RedeemVoucherInput {
  rewardId: string;
  phoneNumber: string;
  staffName: string;
  staffPassword: string;
  referenceNumber?: string;
  voucher?: Pick<VoucherItem, 'isExpired' | 'expireDate' | 'status'>;
}

export interface RedeemVoucherResult {
  rewardId: string;
  referenceNumber: string;
  response: unknown;
}

// One record from GetAllRewardsRecordsFilterByMember
export interface RedeemRecordApiResponse {
  Id?: number | string | null;
  Reward_Id?: string | null;
  Type?: string | null;
  RedeemDate?: string | null;
  Description?: string | null;
}

// A reward the customer already paid for with points in the Mobile App
export interface RedeemedReward {
  id: string;
  name: string;
  point: number;
  redeemDate: string;
}

export interface SpendRecordApiResponse {
  Id?: number;
  SpendId?: string | null;
  ReferenceNumber?: string | null;
  PhoneNumber?: string | null;
  Amount?: number | null;
  Status?: string | null;
  IsPaid?: string | null;
  SpendTime?: string | null;
  UpdateTime?: string | null;
  PaymentMethod?: string | null;
  ReceiptXaml?: string | null;
  RewardPoint?: number | null;
  UseStampDiscount?: boolean | null;
  DiscountAmount?: number | null;
  GrandAmount?: number | null;
  MerchantId?: string | null;
  StaffName?: string | null;
}

export interface AssignPointRecordApiResponse {
  Id?: number;
  PointRecordId?: string | null;
  Point?: number | null;
  MemberName?: string | null;
  MemberPhone?: string | null;
  DateAssign?: string | null;
  MerchantId?: string | null;
  Description?: string | null;
  StaffName?: string | null;
}

export interface CustomerTransactionItem {
  id: string;
  type: 'sale' | 'points';
  timestamp: string;
  timestampMs: number;
  description: string;
  amount: number | null;
  points: number | null;
  referenceNumber: string;
  staffName: string;
  merchantId: string;
  status: string;
  paymentMethod: string;
}

export interface QrScanResult {
  rawValue: string;
  phoneNumber: string;
  source: 'native' | 'barcode-detector' | 'jsqr';
}

export class PosApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly rawBody?: string
  ) {
    super(message);
    this.name = 'PosApiError';
  }
}
