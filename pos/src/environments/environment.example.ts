// Set apiBaseUrl to '' to route /api/* through proxy.conf.json for local web dev.
// Use the full API URL (https://xcodeappapi.xcode.com.my) for native builds and production.
export const environment = {
  production: false,
  apiBaseUrl: 'https://xcodeappapi.xcode.com.my',
  jwtUserName: '',
  jwtPassword: '',
  groupPrefix: ''
};
