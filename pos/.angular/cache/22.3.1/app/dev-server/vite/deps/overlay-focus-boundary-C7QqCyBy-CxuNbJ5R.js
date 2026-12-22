import { p as h } from "./index-BChJkQUV-DnRemHD2.js";
import { m as focusLastDescendant, p as focusFirstDescendant } from "./overlays-CkOq66l6-ZgN-xjKQ.js";
// node_modules/@ionic/core/dist/esm/overlay-focus-boundary-C7QqCyBy.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
/**
* Moves focus off a boundary. Focus arriving from inside the overlay
* wraps to the opposite end. Focus arriving from outside enters at the
* nearest end.
*/
var onBoundaryFocus = (overlay, ev, edge) => {
	/**
	* Shadow overlays search their slotted content. Scoped overlays search
	* their wrapper, since the boundaries are siblings of it in the same
	* tree and would otherwise be found first.
	*/
	const container = overlay.shadowRoot ? overlay : overlay.querySelector(".ion-overlay-wrapper");
	if (!container) return;
	const from = ev.relatedTarget;
	const fromInside = from !== null && from !== overlay && (overlay.contains(from) || overlay.shadowRoot?.contains(from) === true);
	if (edge === "start" ? !fromInside : fromInside) focusFirstDescendant(container, overlay);
	else focusLastDescendant(container, overlay);
};
/**
* Renders a focusable element before or after an overlay's content that
* keeps Tab inside the overlay. The document focus listener in overlays.ts
* cannot do this alone, since browsers can move focus past the end of the
* page without firing a focus event.
*/
var OverlayFocusBoundary = ({ overlay, edge }) => h("div", {
	class: "ion-overlay-focus-boundary",
	tabIndex: 0,
	"aria-hidden": "true",
	onFocus: (ev) => onBoundaryFocus(overlay, ev, edge)
});
export { OverlayFocusBoundary as t };
