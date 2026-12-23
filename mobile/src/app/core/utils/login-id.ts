// Returns true when the text looks like an email address
export function isEmail(text: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim());
}

// Removes the spaces and dashes people type inside a phone number
export function cleanPhoneNumber(text: string): string {
  return text.replace(/[\s-]/g, '');
}

// Returns true when the text looks like a phone number, for example "012-345 6789"
export function isPhoneNumber(text: string): boolean {
  return /^\+?[0-9]{9,15}$/.test(cleanPhoneNumber(text));
}
