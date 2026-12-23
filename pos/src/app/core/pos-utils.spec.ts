import { extractPhoneFromQr, getItemType } from './pos-utils';

describe('customer QR code', () => {
  it('reads the phone number', () => {
    expect(extractPhoneFromQr('0123456789')).toBe('0123456789');
    expect(extractPhoneFromQr('tel:0123456789')).toBe('0123456789');
  });
});

describe('getItemType', () => {
  it('uses Type first and Category when Type is empty', () => {
    expect(getItemType('Reward', 'Food')).toBe('Reward');
    expect(getItemType('', 'Voucher')).toBe('Voucher');
    expect(getItemType('', 'Food')).toBe('');
  });
});
