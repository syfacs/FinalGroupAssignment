import {
  focusFirstDescendant,
  focusLastDescendant
} from "./chunk-EH6MF6TM.js";
import {
  h
} from "./chunk-PRJWMHOI.js";

// node_modules/@ionic/core/dist/esm/overlay-focus-boundary-C7QqCyBy.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var onBoundaryFocus = (overlay, ev, edge) => {
  const container = overlay.shadowRoot ? overlay : overlay.querySelector(".ion-overlay-wrapper");
  if (!container) {
    return;
  }
  const from = ev.relatedTarget;
  const fromInside = from !== null && from !== overlay && (overlay.contains(from) || overlay.shadowRoot?.contains(from) === true);
  const focusFirst = edge === "start" ? !fromInside : fromInside;
  if (focusFirst) {
    focusFirstDescendant(container, overlay);
  } else {
    focusLastDescendant(container, overlay);
  }
};
var OverlayFocusBoundary = ({ overlay, edge }) => h("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (ev) => onBoundaryFocus(overlay, ev, edge) });

export {
  OverlayFocusBoundary
};
//# debugId=f6af0ac3-1b4b-58b2-90ea-43253548ce6f
//# sourceMappingURL=chunk-EOR4XW6J.js.map
