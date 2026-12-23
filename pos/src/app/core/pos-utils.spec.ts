import { extractPhoneFromQr, getItemType, parseRewardQr } from './pos-utils';

describe('reward QR code', () => {
  it('reads the phone number and reward from the Mobile App code', () => {
    const code = 'LOYALMAN-REWARD|0123456789|RW1';
    expect(parseRewardQr(code)).toEqual({ phoneNumber: '0123456789', rewardId: 'RW1' });
    expect(extractPhoneFromQr(code)).toBe('0123456789');
  });

  it('treats a normal customer QR code as just a phone number', () => {
    expect(parseRewardQr('0123456789')).toBeNull();
    expect(extractPhoneFromQr('0123456789')).toBe('0123456789');
  });
});

describe('getItemType', () => {
  it('uses Type first and Category when Type is empty', () => {
    expect(getItemType('Reward', 'Food')).toBe('Reward');
    expect(getItemType('', 'Voucher')).toBe('Voucher');
    expect(getItemType('', 'Food')).toBe('');
  });
});
