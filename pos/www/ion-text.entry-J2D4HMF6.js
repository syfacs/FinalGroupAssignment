import {
  createColorClasses
} from "./chunk-O3ZUWIRN.js";
import {
  getIonMode
} from "./chunk-VBPNK3PZ.js";
import {
  Host,
  h,
  registerInstance
} from "./chunk-PRJWMHOI.js";
import "./chunk-NTFRDR5S.js";

// node_modules/@ionic/core/dist/esm/ion-text.entry.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var textCss = () => `:host(.ion-color){color:var(--ion-color-base)}`;
var Text = class {
  constructor(hostRef) {
    if (new.target === Text)
      registerInstance(this, hostRef);
  }
  render() {
    const mode = getIonMode(this);
    return h(Host, { key: "54fc089c6b77f7c4a8e0c4441d06507e7a0489c4", class: createColorClasses(this.color, {
      [mode]: true
    }) }, h("slot", { key: "308480aa067e52eb4bf7dc619fb7e3b89fcdb62b" }));
  }
};
Text.style = textCss();
export {
  Text as ion_text
};
//# debugId=903f0753-7c48-552c-a55a-f149819453ef
//# sourceMappingURL=ion-text.entry-J2D4HMF6.js.map
