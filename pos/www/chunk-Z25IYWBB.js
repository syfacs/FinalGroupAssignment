import {
  raf
} from "./chunk-NERAVKD2.js";

// node_modules/@ionic/core/dist/esm/page-restore-DoqjPCFK.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var PAGE_RESTORE_CHECK_DURATION = 500;
var syncValueOnPageRestore = (ev, nativeInput, getValue, onPasswordCleared) => {
  if (!ev.persisted || !nativeInput) {
    return;
  }
  const start = Date.now();
  const check = () => {
    const value = getValue();
    if (nativeInput.value !== value) {
      if (nativeInput.type === "password") {
        onPasswordCleared(nativeInput.value);
      } else {
        nativeInput.value = value;
      }
      return;
    }
    if (Date.now() - start < PAGE_RESTORE_CHECK_DURATION) {
      raf(check);
    }
  };
  raf(check);
};

export {
  syncValueOnPageRestore
};
//# debugId=9894ef7b-7283-5a86-ade0-b34797bc4e8f
//# sourceMappingURL=chunk-Z25IYWBB.js.map
