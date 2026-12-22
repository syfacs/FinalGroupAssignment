import {
  createColorClasses
} from "./chunk-O3ZUWIRN.js";
import {
  inheritAttributes
} from "./chunk-NERAVKD2.js";
import "./chunk-ATNGXJ3M.js";
import {
  getIonMode
} from "./chunk-VBPNK3PZ.js";
import {
  Host,
  getElement,
  h,
  registerInstance
} from "./chunk-PRJWMHOI.js";
import "./chunk-NTFRDR5S.js";

// node_modules/@ionic/core/dist/esm/ion-picker-column-option.entry.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var pickerColumnOptionIosCss = () => `.picker-column-option-button{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;width:100%;height:34px;border:0px;outline:none;background:transparent;color:inherit;font-family:var(--ion-font-family, inherit);font-size:inherit;line-height:34px;text-align:inherit;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;overflow:hidden}:host(.option-disabled){opacity:0.4}:host(.option-disabled) .picker-column-option-button{cursor:default}`;
var pickerColumnOptionMdCss = () => `.picker-column-option-button{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;width:100%;height:34px;border:0px;outline:none;background:transparent;color:inherit;font-family:var(--ion-font-family, inherit);font-size:inherit;line-height:34px;text-align:inherit;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;overflow:hidden}:host(.option-disabled){opacity:0.4}:host(.option-disabled) .picker-column-option-button{cursor:default}:host(.option-active),:host([part~=active]){color:var(--ion-color-primary, #0054e9)}:host(.ion-color.option-active),:host(.ion-color[part~=active]){color:var(--ion-color-base)}`;
var PickerColumnOption = class {
  constructor(hostRef) {
    if (new.target === PickerColumnOption)
      registerInstance(this, hostRef);
    this.pickerColumn = null;
    this.ariaLabel = null;
    this.disabled = false;
  }
  /**
   * The aria-label of the option has changed after the
   * first render and needs to be updated within the component.
   *
   * @param ariaLbl The new aria-label value.
   */
  onAriaLabelChange(ariaLbl) {
    this.ariaLabel = ariaLbl;
  }
  componentWillLoad() {
    const inheritedAttributes = inheritAttributes(this.el, ["aria-label"]);
    this.ariaLabel = inheritedAttributes["aria-label"] || null;
  }
  connectedCallback() {
    this.pickerColumn = this.el.closest("ion-picker-column");
  }
  disconnectedCallback() {
    this.pickerColumn = null;
  }
  /**
   * The column options can load at any time
   * so the options needs to tell the
   * parent picker column when it is loaded
   * so the picker column can ensure it is
   * centered in the view.
   *
   * We intentionally run this for every
   * option. If we only ran this from
   * the selected option then if the newly
   * loaded options were not selected then
   * scrollActiveItemIntoView would not be called.
   */
  componentDidLoad() {
    const { pickerColumn } = this;
    if (pickerColumn !== null) {
      pickerColumn.scrollActiveItemIntoView();
    }
  }
  /**
   * When an option is clicked, update the
   * parent picker column value. This
   * component will handle centering the option
   * in the column view.
   */
  onClick() {
    const { pickerColumn } = this;
    if (pickerColumn !== null) {
      pickerColumn.setValue(this.value);
    }
  }
  render() {
    const { color, disabled, ariaLabel } = this;
    const mode = getIonMode(this);
    return h(Host, { key: "d170c932c13716c1b383feb551efda3171de7b37", class: createColorClasses(color, {
      [mode]: true,
      ["option-disabled"]: disabled
    }) }, h("div", { key: "e598afe231cefe9cf0cd90d9283093ed06080d20", class: "picker-column-option-button", role: "button", "aria-label": ariaLabel, onClick: () => this.onClick() }, h("slot", { key: "f2d18c46d237d08dd066728c339c960f6ada4c29" })));
  }
  get el() {
    return getElement(this);
  }
  static get watchers() {
    return {
      "aria-label": [{
        "onAriaLabelChange": 0
      }]
    };
  }
};
PickerColumnOption.style = {
  ios: pickerColumnOptionIosCss(),
  md: pickerColumnOptionMdCss()
};
export {
  PickerColumnOption as ion_picker_column_option
};
//# debugId=130190b1-b13b-5995-85ee-1a86dee24354
//# sourceMappingURL=ion-picker-column-option.entry-XTRZMZ5D.js.map
