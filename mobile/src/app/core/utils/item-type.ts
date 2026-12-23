// The API keeps vouchers and rewards in one table and tells them apart with Type ("Voucher" or
// "Reward"). New vouchers can have an empty Type, so Category decides for those.
export function getItemType(item: any): 'voucher' | 'reward' | 'unknown' {
  const type = String(item?.Type || item?.Category || '').trim().toLowerCase();

  if (type === 'voucher' || type === 'reward') {
    return type;
  }
  return 'unknown';
}
