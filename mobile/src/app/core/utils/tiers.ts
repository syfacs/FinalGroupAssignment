// Member tiers from lowest to highest. The restaurant sets a member's tier in the Admin Portal.
export const TIERS = ['Bronze', 'Silver', 'Gold', 'Platinum'];

// The API gives this tier to everyone who registers; it sits below the first step
export const STARTER_TIER = 'Member';

// Cleans the API's Tier text; a member without a tier counts as a starter
export function getTierName(rawTier: any): string {
  return String(rawTier || '').trim() || STARTER_TIER;
}

// Returns the step of a tier (0 = Bronze ... 3 = Platinum), or -1 for a starter or unknown tier
export function getTierStep(tierName: string): number {
  return TIERS.findIndex((tier) => tier.toLowerCase() === tierName.toLowerCase());
}
