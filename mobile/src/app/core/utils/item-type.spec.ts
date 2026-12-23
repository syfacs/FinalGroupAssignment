import { getItemType } from './item-type';
import { getTierName, getTierStep } from './tiers';

describe('getItemType', () => {
  it('uses Type first and Category when Type is empty', () => {
    expect(getItemType({ Type: 'Reward', Category: 'Food' })).toBe('reward');
    expect(getItemType({ Type: null, Category: 'Voucher' })).toBe('voucher');
    expect(getItemType({ Type: null, Category: 'Food' })).toBe('unknown');
  });
});

describe('tiers', () => {
  it('starts as Member, below Bronze, and ignores upper or lower case', () => {
    expect(getTierName(null)).toBe('Member');
    expect(getTierStep('Member')).toBe(-1);
    expect(getTierStep('PLATINUM')).toBe(3);
    expect(getTierStep('VIP')).toBe(-1);
  });
});
