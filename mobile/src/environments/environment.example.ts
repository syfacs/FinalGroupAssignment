// Copy this file to environment.local.ts and fill in your lecturer-provided API credentials.
// Never commit environment.local.ts or any real credentials to Git.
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
