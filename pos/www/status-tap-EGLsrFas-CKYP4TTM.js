import {
  findClosestIonContent,
  scrollToTop
} from "./chunk-OXA6IVLW.js";
import {
  componentOnReady
} from "./chunk-NERAVKD2.js";
import "./chunk-ATNGXJ3M.js";
import {
  readTask,
  writeTask
} from "./chunk-PRJWMHOI.js";
import "./chunk-NTFRDR5S.js";

// node_modules/@ionic/core/dist/esm/status-tap-EGLsrFas.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var startStatusTap = () => {
  const win = window;
  win.addEventListener("statusTap", () => {
    readTask(() => {
      const width = win.innerWidth;
      const height = win.innerHeight;
      const el = document.elementFromPoint(width / 2, height / 2);
      if (!el) {
        return;
      }
      const contentEl = findClosestIonContent(el);
      if (contentEl) {
        new Promise((resolve) => componentOnReady(contentEl, resolve)).then(() => {
          writeTask(async () => {
            contentEl.style.setProperty("--overflow", "hidden");
            await scrollToTop(contentEl, 300);
            contentEl.style.removeProperty("--overflow");
          });
        });
      }
    });
  });
};
export {
  startStatusTap
};
//# debugId=5b069dde-14a4-55a6-93cf-fdc625ecb167
//# sourceMappingURL=status-tap-EGLsrFas-CKYP4TTM.js.map
