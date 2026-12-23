// Expiry information shown on vouchers and rewards
export interface ExpiryInfo {
  text: string;
  isExpired: boolean;
  isExpiringSoon: boolean;
}

// Formats an API expiry date into "31 Dec 2026" and flags expired or expiring-within-7-days items
export function formatExpiryDate(rawDate: any): ExpiryInfo {
  if (!rawDate) {
    return { text: 'No expiry date', isExpired: false, isExpiringSoon: false };
  }

  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return { text: String(rawDate), isExpired: false, isExpiringSoon: false };
  }

  const formatted = parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // Compare expiry date against start of today to classify expired vs expiring within 7 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = parsed.getTime() - today.getTime();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;

  const isExpired = diffMs < 0;
  const isExpiringSoon = !isExpired && diffMs <= sevenDaysMs;

  return { text: formatted, isExpired, isExpiringSoon };
}
