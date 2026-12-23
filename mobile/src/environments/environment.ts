// Default development environment (safe to commit — keep credentials empty).
// Put your real lecturer-provided credentials in environment.local.ts (gitignored)
// and run `npm run start:local` (or `ionic serve -c local`).
export const environment = {
  production: false,
  apiBaseUrl: 'https://xcodeappapi.xcode.com.my',
  apiUserName: '',
  apiPassword: '',

  // Staff account the app uses to record a redeemed reward (the API asks for one)
  redeemMerchantId: '',
  redeemStaffName: '',
  redeemStaffPassword: '',
};
