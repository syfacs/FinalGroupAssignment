import { a as config, c as createEvent, d as getElement, l as forceUpdate, m as printIonError, p as h, r as Host, v as registerInstance } from "./index-BChJkQUV-DnRemHD2.js";
import { t as getTimeGivenProgression } from "./cubic-bezier-hHmYLOfE-Dq59ynzI.js";
import { D as shouldUseCloseWatcher, g as getPresentedOverlay, k as updateCloseWatcher, m as focusLastDescendant, p as focusFirstDescendant, r as GESTURE, t as BACKDROP } from "./overlays-CkOq66l6-ZgN-xjKQ.js";
import { n as GESTURE_CONTROLLER } from "./gesture-controller-B_gJaBk0-CJKNoG6V.js";
import { h as isEndSide, i as clamp, p as inheritAriaAttributes, r as assert } from "./helpers-B-7MQdF9-M-UhgBCC.js";
import { t as menuController } from "./index-CZBhk2XQ-hS95TaQu.js";
import { i as isPlatform, t as getIonMode } from "./ionic-global-BupWH3dE-Db6vAjZY.js";
import { r as createTabindexController } from "./attribute-controller-DeVzsroq-Dm3UQN09.js";
import { r as hostContext, t as createColorClasses } from "./theme-byZM6qHV-DE4X4IwO.js";
import { b as menuSharp, y as menuOutline } from "./index-ByzJUXRA-C6b2i7yg.js";
import "./framework-delegate-BjrEc4Ys-BAYhR9Pk.js";
import "./animation-CXW_TZf0-DlkK68Zn.js";
// node_modules/@ionic/core/dist/esm/ion-menu_3.entry.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var menuIosCss = () => `:host{--width:304px;--min-width:auto;--max-width:auto;--height:100%;--min-height:auto;--max-height:auto;--background:var(--ion-background-color, #fff);left:0;right:0;top:0;bottom:0;display:none;position:absolute;contain:strict}:host(.show-menu){display:block}.menu-inner{-webkit-transform:translateX(-9999px);transform:translateX(-9999px);display:-ms-flexbox;display:flex;position:absolute;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:justify;justify-content:space-between;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:strict}:host(.menu-side-start) .menu-inner{--ion-safe-area-right:0px;top:0;bottom:0}:host(.menu-side-start) .menu-inner{inset-inline-start:0;inset-inline-end:auto}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.menu-side-start) .menu-inner,:host-context([dir=rtl]).menu-side-start .menu-inner{--ion-safe-area-right:unset;--ion-safe-area-left:0px}}@supports selector(:dir(rtl)){:host(.menu-side-start:dir(rtl)) .menu-inner{--ion-safe-area-right:unset;--ion-safe-area-left:0px}}:host(.menu-side-end) .menu-inner{--ion-safe-area-left:0px;top:0;bottom:0}:host(.menu-side-end) .menu-inner{inset-inline-start:auto;inset-inline-end:0}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.menu-side-end) .menu-inner,:host-context([dir=rtl]).menu-side-end .menu-inner{--ion-safe-area-left:unset;--ion-safe-area-right:0px}}@supports selector(:dir(rtl)){:host(.menu-side-end:dir(rtl)) .menu-inner{--ion-safe-area-left:unset;--ion-safe-area-right:0px}}ion-backdrop{display:none;opacity:0.01;z-index:-1}@media (max-width: 340px){.menu-inner{--width:264px}}:host(.menu-type-reveal){z-index:0}:host(.menu-type-reveal.show-menu) .menu-inner{-webkit-transform:translate3d(0,  0,  0);transform:translate3d(0,  0,  0)}:host(.menu-type-overlay){z-index:1000}:host(.menu-type-overlay) .show-backdrop{display:block;cursor:pointer}:host(.menu-pane-visible){-ms-flex:0 1 auto;flex:0 1 auto;width:var(--side-width, var(--width));min-width:var(--side-min-width, var(--min-width));max-width:var(--side-max-width, var(--max-width))}:host(.menu-pane-visible.split-pane-side){left:0;right:0;top:0;bottom:0;position:relative;-webkit-box-shadow:none;box-shadow:none;z-index:0}:host(.menu-pane-visible.split-pane-side.menu-enabled){display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0}:host(.menu-pane-visible.split-pane-side){-ms-flex-order:-1;order:-1}:host(.menu-pane-visible.split-pane-side[side=end]){-ms-flex-order:1;order:1}:host(.menu-pane-visible) .menu-inner{left:0;right:0;width:auto;-webkit-transform:none;transform:none;-webkit-box-shadow:none;box-shadow:none}:host(.menu-pane-visible) ion-backdrop{display:hidden !important}:host(.menu-pane-visible.split-pane-side){-webkit-border-start:0;border-inline-start:0;-webkit-border-end:var(--border);border-inline-end:var(--border);border-top:0;border-bottom:0;min-width:var(--side-min-width);max-width:var(--side-max-width)}:host(.menu-pane-visible.split-pane-side[side=end]){-webkit-border-start:var(--border);border-inline-start:var(--border);-webkit-border-end:0;border-inline-end:0;border-top:0;border-bottom:0;min-width:var(--side-min-width);max-width:var(--side-max-width)}:host(.menu-type-push){z-index:1000}:host(.menu-type-push) .show-backdrop{display:block}`;
var menuMdCss = () => `:host{--width:304px;--min-width:auto;--max-width:auto;--height:100%;--min-height:auto;--max-height:auto;--background:var(--ion-background-color, #fff);left:0;right:0;top:0;bottom:0;display:none;position:absolute;contain:strict}:host(.show-menu){display:block}.menu-inner{-webkit-transform:translateX(-9999px);transform:translateX(-9999px);display:-ms-flexbox;display:flex;position:absolute;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:justify;justify-content:space-between;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:strict}:host(.menu-side-start) .menu-inner{--ion-safe-area-right:0px;top:0;bottom:0}:host(.menu-side-start) .menu-inner{inset-inline-start:0;inset-inline-end:auto}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.menu-side-start) .menu-inner,:host-context([dir=rtl]).menu-side-start .menu-inner{--ion-safe-area-right:unset;--ion-safe-area-left:0px}}@supports selector(:dir(rtl)){:host(.menu-side-start:dir(rtl)) .menu-inner{--ion-safe-area-right:unset;--ion-safe-area-left:0px}}:host(.menu-side-end) .menu-inner{--ion-safe-area-left:0px;top:0;bottom:0}:host(.menu-side-end) .menu-inner{inset-inline-start:auto;inset-inline-end:0}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.menu-side-end) .menu-inner,:host-context([dir=rtl]).menu-side-end .menu-inner{--ion-safe-area-left:unset;--ion-safe-area-right:0px}}@supports selector(:dir(rtl)){:host(.menu-side-end:dir(rtl)) .menu-inner{--ion-safe-area-left:unset;--ion-safe-area-right:0px}}ion-backdrop{display:none;opacity:0.01;z-index:-1}@media (max-width: 340px){.menu-inner{--width:264px}}:host(.menu-type-reveal){z-index:0}:host(.menu-type-reveal.show-menu) .menu-inner{-webkit-transform:translate3d(0,  0,  0);transform:translate3d(0,  0,  0)}:host(.menu-type-overlay){z-index:1000}:host(.menu-type-overlay) .show-backdrop{display:block;cursor:pointer}:host(.menu-pane-visible){-ms-flex:0 1 auto;flex:0 1 auto;width:var(--side-width, var(--width));min-width:var(--side-min-width, var(--min-width));max-width:var(--side-max-width, var(--max-width))}:host(.menu-pane-visible.split-pane-side){left:0;right:0;top:0;bottom:0;position:relative;-webkit-box-shadow:none;box-shadow:none;z-index:0}:host(.menu-pane-visible.split-pane-side.menu-enabled){display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0}:host(.menu-pane-visible.split-pane-side){-ms-flex-order:-1;order:-1}:host(.menu-pane-visible.split-pane-side[side=end]){-ms-flex-order:1;order:1}:host(.menu-pane-visible) .menu-inner{left:0;right:0;width:auto;-webkit-transform:none;transform:none;-webkit-box-shadow:none;box-shadow:none}:host(.menu-pane-visible) ion-backdrop{display:hidden !important}:host(.menu-pane-visible.split-pane-side){-webkit-border-start:0;border-inline-start:0;-webkit-border-end:var(--border);border-inline-end:var(--border);border-top:0;border-bottom:0;min-width:var(--side-min-width);max-width:var(--side-max-width)}:host(.menu-pane-visible.split-pane-side[side=end]){-webkit-border-start:var(--border);border-inline-start:var(--border);-webkit-border-end:0;border-inline-end:0;border-top:0;border-bottom:0;min-width:var(--side-min-width);max-width:var(--side-max-width)}:host(.menu-type-overlay) .menu-inner{-webkit-box-shadow:4px 0px 16px rgba(0, 0, 0, 0.18);box-shadow:4px 0px 16px rgba(0, 0, 0, 0.18)}`;
var iosEasing = "cubic-bezier(0.32,0.72,0,1)";
var mdEasing = "cubic-bezier(0.0,0.0,0.2,1)";
var iosEasingReverse = "cubic-bezier(1, 0, 0.68, 0.28)";
var mdEasingReverse = "cubic-bezier(0.4, 0, 0.6, 1)";
var Menu = class {
	constructor(hostRef) {
		if (new.target === Menu) registerInstance(this, hostRef);
		this.ionWillOpen = createEvent(this, "ionWillOpen", 7);
		this.ionWillClose = createEvent(this, "ionWillClose", 7);
		this.ionDidOpen = createEvent(this, "ionDidOpen", 7);
		this.ionDidClose = createEvent(this, "ionDidClose", 7);
		this.ionMenuChange = createEvent(this, "ionMenuChange", 7);
		this.lastOnEnd = 0;
		this.blocker = GESTURE_CONTROLLER.createBlocker({ disableScroll: true });
		this.didLoad = false;
		/**
		* Flag used to determine if an open/close
		* operation was cancelled. For example, if
		* an app calls "menu.open" then disables the menu
		* part way through the animation, then this would
		* be considered a cancelled operation.
		*/
		this.operationCancelled = false;
		this.isAnimating = false;
		this._isOpen = false;
		this.inheritedAttributes = {};
		this.handleFocus = (ev) => {
			/**
			* Overlays have their own focus trapping listener
			* so we do not want the two listeners to conflict
			* with each other. If the top-most overlay that is
			* open does not contain this ion-menu, then ion-menu's
			* focus trapping should not run.
			*/
			const lastOverlay = getPresentedOverlay(document);
			if (lastOverlay && !lastOverlay.contains(this.el)) return;
			this.trapKeyboardFocus(ev, document);
		};
		/**
		* If true, then the menu should be
		* visible within a split pane.
		* If false, then the menu is hidden.
		* However, the menu-button/menu-toggle
		* components can be used to open the
		* menu.
		*/
		this.isPaneVisible = false;
		this.isEndSide = false;
		/**
		* If `true`, the menu is disabled.
		*/
		this.disabled = false;
		/**
		* Which side of the view the menu should be placed.
		*/
		this.side = "start";
		/**
		* If `true`, swiping the menu is enabled.
		*/
		this.swipeGesture = true;
		/**
		* The edge threshold for dragging the menu open.
		* If a drag/swipe happens over this value, the menu is not triggered.
		*/
		this.maxEdgeStart = 50;
	}
	typeChanged(type, oldType) {
		const contentEl = this.contentEl;
		if (contentEl) {
			if (oldType !== void 0) contentEl.classList.remove(`menu-content-${oldType}`);
			contentEl.classList.add(`menu-content-${type}`);
			contentEl.removeAttribute("style");
		}
		if (this.menuInnerEl) this.menuInnerEl.removeAttribute("style");
		this.animation = void 0;
	}
	disabledChanged() {
		this.updateState();
		this.ionMenuChange.emit({
			disabled: this.disabled,
			open: this._isOpen
		});
	}
	sideChanged() {
		this.isEndSide = isEndSide(this.side, this.el);
		/**
		* Menu direction animation is calculated based on the document direction.
		* If the document direction changes, we need to create a new animation.
		*/
		this.animation = void 0;
	}
	swipeGestureChanged() {
		this.updateState();
	}
	async connectedCallback() {
		if (typeof customElements !== "undefined" && customElements != null) await customElements.whenDefined("ion-menu");
		if (this.type === void 0) this.type = config.get("menuType", "overlay");
		const content = this.contentId !== void 0 ? document.getElementById(this.contentId) : null;
		if (content === null) {
			printIonError("[ion-menu] - Must have a \"content\" element to listen for drag events on.");
			return;
		}
		if (this.el.contains(content)) printIonError(`[ion-menu] - The "contentId" should refer to the main view's ion-content, not the ion-content inside of the ion-menu.`);
		this.contentEl = content;
		content.classList.add("menu-content");
		this.typeChanged(this.type, void 0);
		this.sideChanged();
		menuController._register(this);
		this.menuChanged();
		this.gesture = (await import("./index-BYyRPIrb-qXU2yDEq.js").then((n) => n.n)).createGesture({
			el: document,
			gestureName: "menu-swipe",
			gesturePriority: 30,
			threshold: 10,
			blurOnStart: true,
			canStart: (ev) => this.canStart(ev),
			onWillStart: () => this.onWillStart(),
			onStart: () => this.onStart(),
			onMove: (ev) => this.onMove(ev),
			onEnd: (ev) => this.onEnd(ev)
		});
		this.updateState();
	}
	componentWillLoad() {
		this.inheritedAttributes = inheritAriaAttributes(this.el);
	}
	async componentDidLoad() {
		this.didLoad = true;
		/**
		* A menu inside of a split pane is assumed
		* to be a side pane.
		*
		* When the menu is loaded it needs to
		* see if it should be considered visible inside
		* of the split pane. If the split pane is
		* hidden then the menu should be too.
		*/
		const splitPane = this.getSplitPane();
		if (splitPane !== null) this.isPaneVisible = await splitPane.isVisible();
		this.menuChanged();
		this.updateState();
	}
	menuChanged() {
		/**
		* Inform dependent components such as ion-menu-button
		* that the menu is ready. Note that we only want to do this
		* once the menu has been rendered which is why we check for didLoad.
		*/
		if (this.didLoad) this.ionMenuChange.emit({
			disabled: this.disabled,
			open: this._isOpen
		});
	}
	async disconnectedCallback() {
		/**
		* The menu should be closed when it is
		* unmounted from the DOM.
		* This is an async call, so we need to wait for
		* this to finish otherwise contentEl
		* will not have MENU_CONTENT_OPEN removed.
		*/
		await this.close(false);
		this.blocker.destroy();
		menuController._unregister(this);
		if (this.animation) this.animation.destroy();
		if (this.gesture) {
			this.gesture.destroy();
			this.gesture = void 0;
		}
		this.animation = void 0;
		this.contentEl = void 0;
	}
	onSplitPaneChanged(ev) {
		const splitPane = this.getSplitPane();
		if (splitPane !== null && splitPane === ev.target) {
			this.isPaneVisible = ev.detail.visible;
			this.updateState();
		}
	}
	onBackdropClick(ev) {
		if (this._isOpen && this.lastOnEnd < ev.timeStamp - 100) {
			if (ev.composedPath ? !ev.composedPath().includes(this.menuInnerEl) : false) {
				ev.preventDefault();
				ev.stopPropagation();
				this.close(void 0, BACKDROP);
			}
		}
	}
	onKeydown(ev) {
		if (ev.key === "Escape") this.close(void 0, BACKDROP);
	}
	/**
	* Returns `true` is the menu is open.
	*/
	isOpen() {
		return Promise.resolve(this._isOpen);
	}
	/**
	* Returns `true` if the menu is active.
	*
	* A menu is active when it can be opened or closed, meaning it's enabled
	* and it's not part of a `ion-split-pane`.
	*/
	isActive() {
		return Promise.resolve(this._isActive());
	}
	/**
	* Opens the menu. If the menu is already open or it can't be opened,
	* it returns `false`.
	*
	* @param animated If `true`, the menu will animate when opening.
	* If `false`, the menu will open instantly without animation.
	* Defaults to `true`.
	*/
	open(animated = true) {
		return this.setOpen(true, animated);
	}
	/**
	* Closes the menu. If the menu is already closed or it can't be closed,
	* it returns `false`.
	*
	* @param animated If `true`, the menu will animate when closing. If `false`,
	* the menu will close instantly without animation. Defaults to `true`.
	* @param role The role of the element that is closing the menu.
	* This can be useful in a button handler for determining which button was
	* clicked to close the menu. Some examples include:
	* `"cancel"`, `"destructive"`, `"selected"`, and `"backdrop"`.
	*/
	close(animated = true, role) {
		return this.setOpen(false, animated, role);
	}
	/**
	* Toggles the menu. If the menu is already open, it will try to close,
	* otherwise it will try to open it.
	* If the operation can't be completed successfully, it returns `false`.
	*
	* @param animated If `true`, the menu will animate when opening/closing.
	* If `false`, the menu will open/close instantly without animation.
	* Defaults to `true`.
	*/
	toggle(animated = true) {
		return this.setOpen(!this._isOpen, animated);
	}
	/**
	* Opens or closes the menu.
	* If the operation can't be completed successfully, it returns `false`.
	*
	* @param shouldOpen If `true`, the menu will open. If `false`, the menu
	* will close.
	* @param animated If `true`, the menu will animate when opening/closing.
	* If `false`, the menu will open/close instantly without animation.
	* @param role The role of the element that is closing the menu.
	*/
	setOpen(shouldOpen, animated = true, role) {
		document.activeElement?.blur();
		return menuController._setOpen(this, shouldOpen, animated, role);
	}
	trapKeyboardFocus(ev, doc) {
		const target = ev.target;
		if (!target) return;
		/**
		* If the target is inside the menu contents, let the browser
		* focus as normal and keep a log of the last focused element.
		*/
		if (this.el.contains(target)) this.lastFocus = target;
		else {
			/**
			* Otherwise, we are about to have focus go out of the menu.
			* Wrap the focus to either the first or last element.
			*/
			const { el } = this;
			/**
			* Once we call `focusFirstDescendant`, another focus event
			* will fire, which will cause `lastFocus` to be updated
			* before we can run the code after that. We cache the value
			* here to avoid that.
			*/
			focusFirstDescendant(el);
			/**
			* If the cached last focused element is the same as the now-
			* active element, that means the user was on the first element
			* already and pressed Shift + Tab, so we need to wrap to the
			* last descendant.
			*/
			if (this.lastFocus === doc.activeElement) focusLastDescendant(el);
		}
	}
	async _setOpen(shouldOpen, animated = true, role) {
		if (!this._isActive() || this.isAnimating || shouldOpen === this._isOpen) return false;
		/**
		* A pointer that went down before this call may already have passed
		* `canStart`. Disabling the gesture drops that pointer, so it cannot
		* start a swipe while the menu animates and call `beforeAnimation`
		* a second time. `updateState` turns the gesture back on.
		*/
		if (this.gesture) this.gesture.enable(false);
		this.updateState();
		this.beforeAnimation(shouldOpen, role);
		await this.loadAnimation();
		await this.startAnimation(shouldOpen, animated);
		/**
		* If the animation was cancelled then
		* return false because the operation
		* did not succeed.
		*/
		if (this.operationCancelled) {
			this.operationCancelled = false;
			return false;
		}
		this.afterAnimation(shouldOpen, role);
		return true;
	}
	async loadAnimation() {
		const width = this.menuInnerEl.offsetWidth;
		/**
		* Menu direction animation is calculated based on the document direction.
		* If the document direction changes, we need to create a new animation.
		*/
		const isEndSide$1 = isEndSide(this.side, this.el);
		if (width === this.width && this.animation !== void 0 && isEndSide$1 === this.isEndSide) return;
		this.width = width;
		this.isEndSide = isEndSide$1;
		if (this.animation) {
			this.animation.destroy();
			this.animation = void 0;
		}
		const animation = this.animation = await menuController._createAnimation(this.type, this);
		if (!config.getBoolean("animated", true)) animation.duration(0);
		animation.fill("both");
	}
	async startAnimation(shouldOpen, animated) {
		const isReversed = !shouldOpen;
		const mode = getIonMode(this);
		const easing = mode === "ios" ? iosEasing : mdEasing;
		const easingReverse = mode === "ios" ? iosEasingReverse : mdEasingReverse;
		const ani = this.animation.direction(isReversed ? "reverse" : "normal").easing(isReversed ? easingReverse : easing);
		if (animated) await ani.play();
		else ani.play({ sync: true });
		/**
		* We run this after the play invocation
		* instead of using ani.onFinish so that
		* multiple onFinish callbacks do not get
		* run if an animation is played, stopped,
		* and then played again.
		*/
		if (ani.getDirection() === "reverse") ani.direction("normal");
	}
	_isActive() {
		return !this.disabled && !this.isPaneVisible;
	}
	/**
	* Returns the split pane this menu is a side pane of.
	* A menu inside the split pane's main content, such as one
	* in a page, is a regular menu. The menu doesn't need to be
	* a direct child, since it can be wrapped in a component.
	*/
	getSplitPane() {
		const splitPane = this.el.closest("ion-split-pane");
		const main = this.el.closest(".split-pane-main");
		/**
		* A split pane can be the main content of an outer split
		* pane, so only this split pane's main content counts.
		*/
		if (splitPane === null || main !== null && main !== splitPane && splitPane.contains(main)) return null;
		return splitPane;
	}
	canSwipe() {
		return this.swipeGesture && !this.isAnimating && this._isActive();
	}
	canStart(detail) {
		if (!!document.querySelector("ion-modal.show-modal") || !this.canSwipe()) return false;
		if (this._isOpen) return true;
		else if (menuController._getOpenSync()) return false;
		return checkEdgeSide(window, detail.currentX, this.isEndSide, this.maxEdgeStart);
	}
	onWillStart() {
		this.beforeAnimation(!this._isOpen, GESTURE);
		return this.loadAnimation();
	}
	onStart() {
		if (!this.isAnimating || !this.animation) {
			assert(false, "isAnimating has to be true");
			return;
		}
		this.animation.progressStart(true, this._isOpen ? 1 : 0);
	}
	onMove(detail) {
		if (!this.isAnimating || !this.animation) {
			assert(false, "isAnimating has to be true");
			return;
		}
		const stepValue = computeDelta(detail.deltaX, this._isOpen, this.isEndSide) / this.width;
		this.animation.progressStep(this._isOpen ? 1 - stepValue : stepValue);
	}
	onEnd(detail) {
		if (!this.isAnimating || !this.animation) {
			assert(false, "isAnimating has to be true");
			return;
		}
		const isOpen = this._isOpen;
		const isEndSide = this.isEndSide;
		const delta = computeDelta(detail.deltaX, isOpen, isEndSide);
		const width = this.width;
		const stepValue = delta / width;
		const velocity = detail.velocityX;
		const z = width / 2;
		const shouldCompleteRight = velocity >= 0 && (velocity > .2 || detail.deltaX > z);
		const shouldCompleteLeft = velocity <= 0 && (velocity < -.2 || detail.deltaX < -z);
		const shouldComplete = isOpen ? isEndSide ? shouldCompleteRight : shouldCompleteLeft : isEndSide ? shouldCompleteLeft : shouldCompleteRight;
		let shouldOpen = !isOpen && shouldComplete;
		if (isOpen && !shouldComplete) shouldOpen = true;
		this.lastOnEnd = detail.currentTime;
		let newStepValue = shouldComplete ? .001 : -.001;
		/**
		* Animation will be reversed here, so need to
		* reverse the easing curve as well
		*
		* Additionally, we need to account for the time relative
		* to the new easing curve, as `stepValue` is going to be given
		* in terms of a linear curve.
		*/
		newStepValue += getTimeGivenProgression([0, 0], [.4, 0], [.6, 1], [1, 1], clamp(0, stepValue < 0 ? .01 : stepValue, .9999))[0] || 0;
		const playTo = this._isOpen ? !shouldComplete : shouldComplete;
		this.animation.easing("cubic-bezier(0.4, 0.0, 0.6, 1)").onFinish(() => this.afterAnimation(shouldOpen, GESTURE), { oneTimeCallback: true }).progressEnd(playTo ? 1 : 0, this._isOpen ? 1 - newStepValue : newStepValue, 300);
	}
	beforeAnimation(shouldOpen, role) {
		assert(!this.isAnimating, "_before() should not be called while animating");
		/**
		* When the menu is presented on an Android device, TalkBack's focus rings
		* may appear in the wrong position due to the transition (specifically
		* `transform` styles). This occurs because the focus rings are initially
		* displayed at the starting position of the elements before the transition
		* begins. This workaround ensures the focus rings do not appear in the
		* incorrect location.
		*
		* If this solution is applied to iOS devices, then it leads to a bug where
		* the overlays cannot be accessed by screen readers. This is due to
		* VoiceOver not being able to update the accessibility tree when the
		* `aria-hidden` is removed.
		*/
		if (isPlatform("android")) this.el.setAttribute("aria-hidden", "true");
		this.el.classList.add(SHOW_MENU);
		/**
		* We add a tabindex here so that focus trapping
		* still works even if the menu does not have
		* any focusable elements slotted inside. The
		* focus trapping utility will fallback to focusing
		* the menu so focus does not leave when the menu
		* is open.
		*/
		this.el.setAttribute("tabindex", "0");
		if (this.backdropEl) this.backdropEl.classList.add(SHOW_BACKDROP);
		if (this.contentEl) {
			this.contentEl.classList.add(MENU_CONTENT_OPEN);
			/**
			* When the menu is open and overlaying the main
			* content, the main content should not be announced
			* by the screenreader as the menu is the main
			* focus. This is useful with screenreaders that have
			* "read from top" gestures that read the entire
			* page from top to bottom when activated.
			* This should be done before the animation starts
			* so that users cannot accidentally scroll
			* the content while dragging a menu open.
			*/
			this.contentEl.setAttribute("aria-hidden", "true");
		}
		this.blocker.block();
		this.isAnimating = true;
		if (shouldOpen) this.ionWillOpen.emit();
		else this.ionWillClose.emit({ role });
	}
	afterAnimation(isOpen, role) {
		this._isOpen = isOpen;
		this.isAnimating = false;
		updateCloseWatcher();
		if (!this._isOpen) this.blocker.unblock();
		if (isOpen) {
			/**
			* When the menu is presented on an Android device, TalkBack's focus rings
			* may appear in the wrong position due to the transition (specifically
			* `transform` styles). The menu is hidden from screen readers during the
			* transition to prevent this. Once the transition is complete, the menu
			* is shown again.
			*/
			if (isPlatform("android")) this.el.removeAttribute("aria-hidden");
			this.ionDidOpen.emit();
			if (document.activeElement?.closest("ion-menu") !== this.el) this.el.focus();
			document.addEventListener("focus", this.handleFocus, true);
		} else {
			this.el.removeAttribute("aria-hidden");
			this.el.classList.remove(SHOW_MENU);
			/**
			* Remove tabindex from the menu component
			* so that is cannot be tabbed to.
			*/
			this.el.removeAttribute("tabindex");
			if (this.contentEl) {
				this.contentEl.classList.remove(MENU_CONTENT_OPEN);
				/**
				* Remove aria-hidden so screen readers
				* can announce the main content again
				* now that the menu is not the main focus.
				*/
				this.contentEl.removeAttribute("aria-hidden");
			}
			if (this.backdropEl) this.backdropEl.classList.remove(SHOW_BACKDROP);
			if (this.animation) this.animation.stop();
			this.ionDidClose.emit({ role });
			document.removeEventListener("focus", this.handleFocus, true);
		}
	}
	updateState() {
		const isActive = this._isActive();
		if (this.gesture) this.gesture.enable(isActive && this.swipeGesture);
		/**
		* If the menu is disabled but it is still open
		* then we should close the menu immediately.
		* Additionally, if the menu is in the process
		* of animating {open, close} and the menu is disabled
		* then it should still be closed immediately.
		*/
		if (!isActive) {
			/**
			* It is possible to disable the menu while
			* it is mid-animation. When this happens, we
			* need to set the operationCancelled flag
			* so that this._setOpen knows to return false
			* and not run the "afterAnimation" callback.
			*/
			if (this.isAnimating) this.operationCancelled = true;
			/**
			* If the menu is disabled then we should
			* forcibly close the menu even if it is open.
			*/
			this.afterAnimation(false, GESTURE);
		}
	}
	render() {
		const { type, disabled, isPaneVisible, inheritedAttributes, side } = this;
		const mode = getIonMode(this);
		/**
		* If the Close Watcher is enabled then
		* the ionBackButton listener in the menu controller
		* will handle closing the menu when Escape is pressed.
		*/
		return h(Host, {
			key: "a0d185749c7e5a53ee6e7563525c31a41bd39f61",
			onKeyDown: shouldUseCloseWatcher() ? null : this.onKeydown,
			role: "navigation",
			"aria-label": inheritedAttributes["aria-label"] || "menu",
			class: {
				[mode]: true,
				[`menu-type-${type}`]: true,
				"menu-enabled": !disabled,
				[`menu-side-${side}`]: true,
				"menu-pane-visible": isPaneVisible,
				"split-pane-side": this.getSplitPane() !== null
			}
		}, h("div", {
			key: "e4049359ce4fe35ffc761538715a78bf4d58accb",
			class: "menu-inner",
			part: "container",
			ref: (el) => this.menuInnerEl = el
		}, h("slot", { key: "c7a1ea07a14cc1eca5945817ce6ce5766fdc191e" })), h("ion-backdrop", {
			key: "16b0c8bda4cd0f8a76616737a158525730d26772",
			ref: (el) => this.backdropEl = el,
			class: "menu-backdrop",
			tappable: false,
			stopPropagation: false,
			part: "backdrop"
		}));
	}
	get el() {
		return getElement(this);
	}
	static get watchers() {
		return {
			"type": [{ "typeChanged": 0 }],
			"disabled": [{ "disabledChanged": 0 }],
			"side": [{ "sideChanged": 0 }],
			"swipeGesture": [{ "swipeGestureChanged": 0 }]
		};
	}
};
var computeDelta = (deltaX, isOpen, isEndSide) => {
	return Math.max(0, isOpen !== isEndSide ? -deltaX : deltaX);
};
var checkEdgeSide = (win, posX, isEndSide, maxEdgeStart) => {
	if (isEndSide) return posX >= win.innerWidth - maxEdgeStart;
	else return posX <= maxEdgeStart;
};
var SHOW_MENU = "show-menu";
var SHOW_BACKDROP = "show-backdrop";
var MENU_CONTENT_OPEN = "menu-content-open";
Menu.style = {
	ios: menuIosCss(),
	md: menuMdCss()
};
var updateVisibility = async (menu) => {
	const menuEl = await menuController.get(menu);
	return !!(menuEl && await menuEl.isActive());
};
var menuButtonIosCss = () => `:host{--background:transparent;--color-focused:currentColor;--border-radius:initial;--padding-top:0;--padding-bottom:0;color:var(--color);text-align:center;text-decoration:none;text-overflow:ellipsis;text-transform:none;white-space:nowrap;-webkit-font-kerning:none;font-kerning:none}.button-native{border-radius:var(--border-radius);font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:-ms-flexbox;display:flex;position:relative;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit;border:0;outline:none;background:var(--background);line-height:1;cursor:pointer;overflow:hidden;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:0;-webkit-appearance:none;-moz-appearance:none;appearance:none}.button-inner{display:-ms-flexbox;display:flex;position:relative;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit;z-index:1}ion-icon{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;pointer-events:none}:host(.menu-button-hidden){display:none}:host(.menu-button-disabled){cursor:default;opacity:0.5;pointer-events:none}:host(.ion-focused) .button-native{color:var(--color-focused)}:host(.ion-focused) .button-native::after{background:var(--background-focused);opacity:var(--background-focused-opacity)}.button-native::after{left:0;right:0;top:0;bottom:0;position:absolute;content:"";opacity:0}@media (any-hover: hover){:host(:hover) .button-native{color:var(--color-hover)}:host(:hover) .button-native::after{background:var(--background-hover);opacity:var(--background-hover-opacity, 0)}}:host(.ion-color) .button-native{color:var(--ion-color-base)}:host(.in-toolbar:not(.in-toolbar-color)){color:var(--ion-toolbar-color, var(--color))}:host{--background-focused:currentColor;--background-focused-opacity:.1;--border-radius:4px;--color:var(--ion-color-primary, #0054e9);--padding-start:5px;--padding-end:5px;min-height:32px;font-size:clamp(31px, 1.9375rem, 38.13px)}:host(.ion-activated){opacity:0.4}@media (any-hover: hover){:host(:hover){opacity:0.6}}`;
var menuButtonMdCss = () => `:host{--background:transparent;--color-focused:currentColor;--border-radius:initial;--padding-top:0;--padding-bottom:0;color:var(--color);text-align:center;text-decoration:none;text-overflow:ellipsis;text-transform:none;white-space:nowrap;-webkit-font-kerning:none;font-kerning:none}.button-native{border-radius:var(--border-radius);font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:-ms-flexbox;display:flex;position:relative;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit;border:0;outline:none;background:var(--background);line-height:1;cursor:pointer;overflow:hidden;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:0;-webkit-appearance:none;-moz-appearance:none;appearance:none}.button-inner{display:-ms-flexbox;display:flex;position:relative;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit;z-index:1}ion-icon{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;pointer-events:none}:host(.menu-button-hidden){display:none}:host(.menu-button-disabled){cursor:default;opacity:0.5;pointer-events:none}:host(.ion-focused) .button-native{color:var(--color-focused)}:host(.ion-focused) .button-native::after{background:var(--background-focused);opacity:var(--background-focused-opacity)}.button-native::after{left:0;right:0;top:0;bottom:0;position:absolute;content:"";opacity:0}@media (any-hover: hover){:host(:hover) .button-native{color:var(--color-hover)}:host(:hover) .button-native::after{background:var(--background-hover);opacity:var(--background-hover-opacity, 0)}}:host(.ion-color) .button-native{color:var(--ion-color-base)}:host(.in-toolbar:not(.in-toolbar-color)){color:var(--ion-toolbar-color, var(--color))}:host{--background-focused:currentColor;--background-focused-opacity:.12;--background-hover:currentColor;--background-hover-opacity:.04;--border-radius:50%;--color:initial;--padding-start:8px;--padding-end:8px;width:3rem;height:3rem;font-size:1.5rem}:host(.ion-color.ion-focused)::after{background:var(--ion-color-base)}@media (any-hover: hover){:host(.ion-color:hover) .button-native::after{background:var(--ion-color-base)}}`;
var MenuButton = class {
	constructor(hostRef) {
		if (new.target === MenuButton) registerInstance(this, hostRef);
		this.inheritedAttributes = {};
		this.visible = false;
		/**
		* If `true`, the user cannot interact with the menu button.
		*/
		this.disabled = false;
		/**
		* Automatically hides the menu button when the corresponding menu is not active
		*/
		this.autoHide = true;
		/**
		* The type of the button.
		*/
		this.type = "button";
		this.onClick = async () => {
			return menuController.toggle(this.menu);
		};
	}
	componentWillLoad() {
		this.inheritedAttributes = inheritAriaAttributes(this.el);
		this.tabindexController = createTabindexController(this.el, () => forceUpdate(this));
	}
	connectedCallback() {
		this.tabindexController?.init();
	}
	disconnectedCallback() {
		this.tabindexController?.destroy();
	}
	componentDidLoad() {
		this.visibilityChanged();
	}
	async visibilityChanged() {
		this.visible = await updateVisibility(this.menu);
	}
	render() {
		const { color, disabled, inheritedAttributes } = this;
		const tabindexAttributes = this.tabindexController?.attributes ?? {};
		const mode = getIonMode(this);
		const menuIcon = config.get("menuIcon", mode === "ios" ? menuOutline : menuSharp);
		const hidden = this.autoHide && !this.visible;
		const attrs = { type: this.type };
		const ariaLabel = inheritedAttributes["aria-label"] || "menu";
		return h(Host, {
			key: "bccc30d2a1e67e484f493211f950391c82f28b00",
			onClick: this.onClick,
			"aria-disabled": disabled ? "true" : null,
			"aria-hidden": hidden ? "true" : null,
			class: createColorClasses(color, {
				[mode]: true,
				button: true,
				"menu-button-hidden": hidden,
				"menu-button-disabled": disabled,
				"in-toolbar": hostContext("ion-toolbar", this.el),
				"in-toolbar-color": hostContext("ion-toolbar[color]", this.el),
				"ion-activatable": true,
				"ion-focusable": true
			})
		}, h("button", {
			key: "c2479290c5fee434c12c75fe47b2a10c58908bcb",
			...attrs,
			disabled,
			class: "button-native",
			part: "native",
			"aria-label": ariaLabel,
			...tabindexAttributes
		}, h("span", {
			key: "ab2a5aa0aced1e551f5571dbfd3dabe8b3558370",
			class: "button-inner"
		}, h("slot", { key: "7e7f827910287e11ffe716639c069e977df64d6a" }, h("ion-icon", {
			key: "ec4677e9b71d4b2167c64aebef269a58994262d1",
			part: "icon",
			icon: menuIcon,
			mode,
			lazy: false,
			"aria-hidden": "true"
		}))), mode === "md" && h("ion-ripple-effect", {
			key: "5b88e62b6cb4530f7b63dde0352cb0b7ef73cbff",
			type: "unbounded"
		})));
	}
	get el() {
		return getElement(this);
	}
};
MenuButton.style = {
	ios: menuButtonIosCss(),
	md: menuButtonMdCss()
};
var menuToggleCss = () => `:host(.menu-toggle-hidden){display:none}`;
var MenuToggle = class {
	constructor(hostRef) {
		if (new.target === MenuToggle) registerInstance(this, hostRef);
		this.visible = false;
		/**
		* Automatically hides the content when the corresponding menu is not active.
		*
		* By default, it's `true`. Change it to `false` in order to
		* keep `ion-menu-toggle` always visible regardless the state of the menu.
		*/
		this.autoHide = true;
		this.onClick = () => {
			return menuController.toggle(this.menu);
		};
	}
	connectedCallback() {
		this.visibilityChanged();
	}
	async visibilityChanged() {
		this.visible = await updateVisibility(this.menu);
	}
	render() {
		const mode = getIonMode(this);
		const hidden = this.autoHide && !this.visible;
		return h(Host, {
			key: "76d21ea6493b8161860c941e3754fef1e20395cc",
			onClick: this.onClick,
			"aria-hidden": hidden ? "true" : null,
			class: {
				[mode]: true,
				"menu-toggle-hidden": hidden
			}
		}, h("slot", { key: "9383610fd3105e1928a38788eb596e313e2b07f8" }));
	}
};
MenuToggle.style = menuToggleCss();
export { Menu as ion_menu, MenuButton as ion_menu_button, MenuToggle as ion_menu_toggle };
