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
