import { cleanPhoneNumber, isEmail, isPhoneNumber } from './login-id';

describe('login with email or phone number', () => {
  it('recognises an email address', () => {
    expect(isEmail(' aina@example.com ')).toBe(true);
    expect(isEmail('0123456789')).toBe(false);
  });

  it('recognises a phone number, with or without dashes and spaces', () => {
    expect(isPhoneNumber('0123456789')).toBe(true);
    expect(isPhoneNumber('012-345 6789')).toBe(true);
    expect(cleanPhoneNumber('012-345 6789')).toBe('0123456789');
    expect(isPhoneNumber('12345')).toBe(false);
    expect(isPhoneNumber('aina')).toBe(false);
  });
});
