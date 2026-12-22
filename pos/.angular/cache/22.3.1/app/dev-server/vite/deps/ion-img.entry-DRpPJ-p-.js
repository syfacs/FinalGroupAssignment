import { c as createEvent, d as getElement, h as printIonWarning, p as h, r as Host, v as registerInstance } from "./index-BChJkQUV-DnRemHD2.js";
import { m as inheritAttributes } from "./helpers-B-7MQdF9-M-UhgBCC.js";
import { t as getIonMode } from "./ionic-global-BupWH3dE-Db6vAjZY.js";
// node_modules/@ionic/core/dist/esm/ion-img.entry.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var imgCss = () => `:host{display:block;-o-object-fit:contain;object-fit:contain}img{display:block;width:100%;height:100%;-o-object-fit:inherit;object-fit:inherit;-o-object-position:inherit;object-position:inherit}`;
var Img = class {
	constructor(hostRef) {
		if (new.target === Img) registerInstance(this, hostRef);
		this.ionImgWillLoad = createEvent(this, "ionImgWillLoad", 7);
		this.ionImgDidLoad = createEvent(this, "ionImgDidLoad", 7);
		this.ionError = createEvent(this, "ionError", 7);
		this.inheritedAttributes = {};
		this.onLoad = () => {
			this.ionImgDidLoad.emit();
		};
		this.onError = () => {
			this.ionError.emit();
		};
	}
	srcChanged() {
		this.addIO();
	}
	componentWillLoad() {
		this.inheritedAttributes = inheritAttributes(this.el, ["draggable"]);
	}
	componentDidLoad() {
		printIonWarning("[ion-img] - This component is deprecated and will be removed in Ionic v10. Use a native <img> with the loading=\"lazy\" attribute instead.", this.el);
		this.addIO();
	}
	disconnectedCallback() {
		if (this.loadTimeout) clearTimeout(this.loadTimeout);
	}
	addIO() {
		if (this.loadTimeout) {
			clearTimeout(this.loadTimeout);
			this.loadTimeout = void 0;
		}
		if (this.src === void 0) return;
		if (typeof window !== "undefined" && "IntersectionObserver" in window && "IntersectionObserverEntry" in window && "isIntersecting" in window.IntersectionObserverEntry.prototype) {
			this.removeIO();
			this.io = new IntersectionObserver((data) => {
				/**
				* On slower devices, it is possible for an intersection observer entry to contain multiple
				* objects in the array. This happens when quickly scrolling an image into view and then out of
				* view. In this case, the last object represents the current state of the component.
				*/
				if (data[data.length - 1].isIntersecting) {
					this.load();
					this.removeIO();
				}
			});
			this.io.observe(this.el);
		} else this.loadTimeout = setTimeout(() => this.load(), 200);
	}
	load() {
		this.loadError = this.onError;
		this.loadSrc = this.src;
		this.ionImgWillLoad.emit();
	}
	removeIO() {
		if (this.io) {
			this.io.disconnect();
			this.io = void 0;
		}
	}
	render() {
		const { loadSrc, alt, onLoad, loadError, inheritedAttributes } = this;
		const { draggable } = inheritedAttributes;
		return h(Host, {
			key: "57bfb44d9850381fe7b6fcf0c9019b03f7ef86ec",
			class: getIonMode(this)
		}, h("img", {
			key: "888ec06a266fa2751fc0147ede6a567f4e2b29a6",
			decoding: "async",
			src: loadSrc,
			alt,
			onLoad,
			onError: loadError,
			part: "image",
			draggable: isDraggable(draggable)
		}));
	}
	get el() {
		return getElement(this);
	}
	static get watchers() {
		return { "src": [{ "srcChanged": 0 }] };
	}
};
/**
* Enumerated strings must be set as booleans
* as Stencil will not render 'false' in the DOM.
* The need to explicitly render draggable="true"
* as only certain elements are draggable by default.
* https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/draggable.
*/
var isDraggable = (draggable) => {
	switch (draggable) {
		case "true": return true;
		case "false": return false;
		default: return;
	}
};
Img.style = imgCss();
export { Img as ion_img };
