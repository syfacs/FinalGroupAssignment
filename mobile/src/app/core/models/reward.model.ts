// Clean reward object shown on the Rewards shelf & redeem ticket
export interface CustomerReward {
  id: string;
  name: string;
  description: string;
  category: string;
  points: number;
  imageUrl: string;
  expiryDateText: string;
}

// Staff account from the environment file, used to record a redeemed reward
export interface RedeemAccount {
  apiBaseUrl: string;
  redeemMerchantId?: string;
  redeemStaffName?: string;
  redeemStaffPassword?: string;
}

// What the customer gets back after redeeming a reward
export interface RedeemReceipt {
  referenceNumber: string;
  pointsLeft: number;
}
