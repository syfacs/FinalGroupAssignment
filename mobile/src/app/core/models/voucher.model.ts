// Clean customer voucher object shown on the Vouchers list & detail modal (M6)
export interface CustomerVoucher {
  id: string;
  name: string;
  description: string;
  discountText: string;
  expiryDateText: string;
  isExpired: boolean;
  isExpiringSoon: boolean;
  isUsed: boolean;
  statusText: string;
}
