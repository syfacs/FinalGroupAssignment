// Production environment (safe to commit — keep credentials empty).
export const environment = {
  production: true,
  apiBaseUrl: 'https://xcodeappapi.xcode.com.my',
  apiUserName: '',
  apiPassword: '',

  // Staff account the app uses to record a redeemed reward (the API asks for one)
  redeemMerchantId: '',
  redeemStaffName: '',
  redeemStaffPassword: '',
};
