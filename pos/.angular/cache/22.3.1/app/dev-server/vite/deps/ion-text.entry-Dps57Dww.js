import { p as h, r as Host, v as registerInstance } from "./index-BChJkQUV-DnRemHD2.js";
import { t as createColorClasses } from "./theme-byZM6qHV-DE4X4IwO.js";
import { t as getIonMode } from "./ionic-global-BupWH3dE-Db6vAjZY.js";
// node_modules/@ionic/core/dist/esm/ion-text.entry.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var textCss = () => `:host(.ion-color){color:var(--ion-color-base)}`;
var Text = class {
	constructor(hostRef) {
		if (new.target === Text) registerInstance(this, hostRef);
	}
	render() {
		const mode = getIonMode(this);
		return h(Host, {
			key: "54fc089c6b77f7c4a8e0c4441d06507e7a0489c4",
			class: createColorClasses(this.color, { [mode]: true })
		}, h("slot", { key: "308480aa067e52eb4bf7dc619fb7e3b89fcdb62b" }));
	}
};
Text.style = textCss();
export { Text as ion_text };
