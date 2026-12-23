// Picks the little status object (see .lm-tag in whimsy.css) that matches a voucher's status text
export function statusTag(status: string): string {
  const text = status.trim().toLowerCase();

  if (text === '' || text === 'active' || text === 'available' || text === 'valid') {
    return 'lm-tag-active';
  }
  if (text === 'expiring soon') {
    return 'lm-tag-soon';
  }
  if (text === 'claimed' || text === 'redeemed' || text === 'used') {
    return 'lm-tag-claimed';
  }
  if (text === 'expired') {
    return 'lm-tag-expired';
  }
  if (text === 'inactive') {
    return 'lm-tag-inactive';
  }
  return 'lm-tag-other';
}

// Picks the ribbon colour for a member tier, e.g. "Silver" gives a silver ribbon (gold is the default)
export function tierTag(tier: string): string {
  return `lm-tag-tier lm-tag-${tier.trim().toLowerCase()}`;
}
