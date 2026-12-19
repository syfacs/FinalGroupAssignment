// Clean transaction item displayed on the History list & receipt detail modal (M5)
export interface TransactionRecord {
  description: string;
  points: number;
  dateText: string;
  fullDateText: string;
  timestamp: number;
  typeText: string;
  amountText: string;
  staffOrMerchant: string;
  referenceId: string;
}
