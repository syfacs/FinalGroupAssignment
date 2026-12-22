// node_modules/@ionic/core/dist/esm/dir-Dj4J3LkD.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var isRTL = (hostEl) => {
  for (let el = hostEl; el; el = el.parentElement) {
    const dir = el.getAttribute("dir")?.toLowerCase();
    if (dir === "rtl") {
      return true;
    }
    if (dir === "ltr") {
      return false;
    }
  }
  return hostEl.ownerDocument?.dir?.toLowerCase() === "rtl";
};

export {
  isRTL
};
//# debugId=b1099e2b-71af-5b04-9307-9a07b1e17bb5
//# sourceMappingURL=chunk-ATNGXJ3M.js.map
