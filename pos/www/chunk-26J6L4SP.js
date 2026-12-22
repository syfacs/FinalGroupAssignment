import {
  __spreadValues
} from "./chunk-NTFRDR5S.js";

// node_modules/@ionic/core/dist/esm/config-DWCzVL3Y.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var setupConfig = (config) => {
  const win = window;
  const Ionic = win.Ionic;
  if (Ionic && Ionic.config && Ionic.config.constructor.name !== "Object") {
    return;
  }
  win.Ionic = win.Ionic || {};
  win.Ionic.config = __spreadValues(__spreadValues({}, win.Ionic.config), config);
  return win.Ionic.config;
};
var ENABLE_HTML_CONTENT_DEFAULT = false;

export {
  setupConfig,
  ENABLE_HTML_CONTENT_DEFAULT
};
//# debugId=aba6f41e-6056-5862-85b7-42e97134b6e8
//# sourceMappingURL=chunk-26J6L4SP.js.map
