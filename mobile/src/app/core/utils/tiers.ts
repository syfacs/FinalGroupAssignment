// Member tiers from lowest to highest. The restaurant sets a member's tier in the Admin Portal.
export const TIERS = ['Bronze', 'Silver', 'Gold', 'Platinum'];

// Cleans the API's Tier text; a member without a tier starts at Bronze, same as in the Admin Portal
export function getTierName(rawTier: any): string {
  return String(rawTier || '').trim() || TIERS[0];
}

// Returns the step of a tier (0 = Bronze ... 3 = Platinum), or -1 for a tier we do not know
export function getTierStep(tierName: string): number {
  return TIERS.findIndex((tier) => tier.toLowerCase() === tierName.toLowerCase());
}
