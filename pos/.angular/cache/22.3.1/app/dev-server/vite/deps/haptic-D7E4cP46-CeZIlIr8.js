import { a as config } from "./index-BChJkQUV-DnRemHD2.js";
import { t as getCapacitor } from "./capacitor-BZzii6Bk-CvjCETkr.js";
// node_modules/@ionic/core/dist/esm/haptic-D7E4cP46.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var ImpactStyle;
(function(ImpactStyle) {
	/**
	* A collision between large, heavy user interface elements
	*
	* @since 1.0.0
	*/
	ImpactStyle["Heavy"] = "HEAVY";
	/**
	* A collision between moderately sized user interface elements
	*
	* @since 1.0.0
	*/
	ImpactStyle["Medium"] = "MEDIUM";
	/**
	* A collision between small, light user interface elements
	*
	* @since 1.0.0
	*/
	ImpactStyle["Light"] = "LIGHT";
})(ImpactStyle || (ImpactStyle = {}));
var NotificationType;
(function(NotificationType) {
	/**
	* A notification feedback type indicating that a task has completed successfully
	*
	* @since 1.0.0
	*/
	NotificationType["Success"] = "SUCCESS";
	/**
	* A notification feedback type indicating that a task has produced a warning
	*
	* @since 1.0.0
	*/
	NotificationType["Warning"] = "WARNING";
	/**
	* A notification feedback type indicating that a task has failed
	*
	* @since 1.0.0
	*/
	NotificationType["Error"] = "ERROR";
})(NotificationType || (NotificationType = {}));
var HapticEngine = {
	getEngine() {
		const capacitor = getCapacitor();
		if (capacitor?.isPluginAvailable("Haptics")) return capacitor.Plugins.Haptics;
	},
	available() {
		if (!this.getEngine()) return false;
		/**
		* Developers can manually import the
		* Haptics plugin in their app which will cause
		* getEngine to return the Haptics engine. However,
		* the Haptics engine will throw an error if
		* used in a web browser that does not support
		* the Vibrate API. This check avoids that error
		* if the browser does not support the Vibrate API.
		*/
		if (getCapacitor()?.getPlatform() === "web") return typeof navigator !== "undefined" && navigator.vibrate !== void 0;
		return true;
	},
	impact(options) {
		const engine = this.getEngine();
		if (!engine) return;
		engine.impact({ style: options.style });
	},
	notification(options) {
		const engine = this.getEngine();
		if (!engine) return;
		engine.notification({ type: options.type });
	},
	selection() {
		this.impact({ style: ImpactStyle.Light });
	},
	selectionStart() {
		const engine = this.getEngine();
		if (!engine) return;
		engine.selectionStart();
	},
	selectionChanged() {
		const engine = this.getEngine();
		if (!engine) return;
		engine.selectionChanged();
	},
	selectionEnd() {
		const engine = this.getEngine();
		if (!engine) return;
		engine.selectionEnd();
	}
};
/**
* Check to see if haptics are enabled and the Haptic Plugin is available
* @return Returns `true` if haptics can be triggered
*/
var hapticAvailable = () => {
	if (!config.getBoolean("haptics", true)) return false;
	return HapticEngine.available();
};
/**
* Dispatch `ionHaptic` from `el`.
* @returns `true` if the built-in haptic should play.
*/
var emitHaptic = (el, detail) => {
	const ev = new CustomEvent("ionHaptic", {
		bubbles: true,
		composed: true,
		cancelable: true,
		detail
	});
	el.dispatchEvent(ev);
	/**
	* Read defaultPrevented instead of the dispatchEvent return value:
	* Stencil's mock-doc always returns true from dispatchEvent.
	*/
	return !ev.defaultPrevented && hapticAvailable();
};
/**
* Trigger a selection changed haptic event. Good for one-time events
* (not for gestures)
*/
var hapticSelection = (el) => {
	emitHaptic(el, { type: "selection" }) && HapticEngine.selection();
};
/**
* Tell the haptic engine that a gesture for a selection change is starting.
*/
var hapticSelectionStart = (el) => {
	emitHaptic(el, { type: "selectionStart" }) && HapticEngine.selectionStart();
};
/**
* Tell the haptic engine that a selection changed during a gesture.
*/
var hapticSelectionChanged = (el) => {
	emitHaptic(el, { type: "selectionChanged" }) && HapticEngine.selectionChanged();
};
/**
* Tell the haptic engine we're done with a gesture. This releases the
* engine, so it runs even when `ionHaptic` is canceled.
*/
var hapticSelectionEnd = (el) => {
	emitHaptic(el, { type: "selectionEnd" });
	hapticAvailable() && HapticEngine.selectionEnd();
};
/**
* Use this to indicate success/failure/warning to the user.
* options should be of the type `{ style: ImpactStyle.LIGHT }` (or `MEDIUM`/`HEAVY`)
*/
var hapticImpact = (el, options) => {
	emitHaptic(el, {
		type: "impact",
		style: options.style
	}) && HapticEngine.impact(options);
};
export { hapticSelectionEnd as a, hapticSelectionChanged as i, hapticImpact as n, hapticSelectionStart as o, hapticSelection as r, ImpactStyle as t };
