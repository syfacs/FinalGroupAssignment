import {
  printIonError
} from "./chunk-PRJWMHOI.js";

// node_modules/@ionic/core/dist/esm/input.utils-DW8iX3hh.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var getCounterText = (value, maxLength, counterFormatter) => {
  const valueLength = value == null ? 0 : value.toString().length;
  const defaultCounterText = defaultCounterFormatter(valueLength, maxLength);
  if (counterFormatter === void 0) {
    return defaultCounterText;
  }
  try {
    return counterFormatter(valueLength, maxLength);
  } catch (e) {
    printIonError("[ion-input] - Exception in provided `counterFormatter`:", e);
    return defaultCounterText;
  }
};
var defaultCounterFormatter = (length, maxlength) => {
  return `${length} / ${maxlength}`;
};

export {
  getCounterText
};
//# debugId=2fa0f358-1c32-5d3e-8477-47e880bcfd37
//# sourceMappingURL=chunk-Q4Q22YI3.js.map
