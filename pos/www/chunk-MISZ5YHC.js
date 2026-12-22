// node_modules/@ionic/core/dist/esm/item-multiple-inputs-CxgMvbCL.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var createItemMultipleInputsObserver = (el, onChange, classNames = ["item-multiple-inputs"]) => {
  const item = el.closest("ion-item");
  if (!item || false || typeof MutationObserver === "undefined") {
    return void 0;
  }
  const readClasses = () => classNames.map((name) => item.classList.contains(name)).join(",");
  let previousClasses = readClasses();
  const observer = new MutationObserver(() => {
    const currentClasses = readClasses();
    if (currentClasses !== previousClasses) {
      previousClasses = currentClasses;
      onChange();
    }
  });
  observer.observe(item, { attributes: true, attributeFilter: ["class"] });
  return observer;
};

export {
  createItemMultipleInputsObserver
};
//# debugId=89f949a9-314e-55b3-bc51-b5d2f9db613d
//# sourceMappingURL=chunk-MISZ5YHC.js.map
