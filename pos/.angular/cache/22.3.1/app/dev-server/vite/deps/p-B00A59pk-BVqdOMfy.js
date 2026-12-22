// node_modules/@ionic/core/components/p-D5PHz5l0.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var n$2 = class {
	constructor() {
		this.m = /* @__PURE__ */ new Map();
	}
	reset(t) {
		this.m = new Map(Object.entries(t));
	}
	get(t, n) {
		const e = this.m.get(t);
		return void 0 !== e ? e : n;
	}
	getBoolean(t, n = !1) {
		const e = this.m.get(t);
		return void 0 === e ? n : "string" == typeof e ? "true" === e : !!e;
	}
	getNumber(t, n) {
		const e = parseFloat(this.m.get(t));
		return isNaN(e) ? void 0 !== n ? n : NaN : e;
	}
	set(t, n) {
		this.m.set(t, n);
	}
};
var e = new n$2();
var u;
(function(t) {
	t.OFF = "OFF", t.ERROR = "ERROR", t.WARN = "WARN", t.DEBUG = "DEBUG";
})(u || (u = {}));
var f$1 = {
	[u.OFF]: 0,
	[u.ERROR]: 1,
	[u.WARN]: 2,
	[u.DEBUG]: 3
};
var a = (t) => {
	return f$1[String(e.get("logLevel", u.WARN)).toUpperCase()] >= f$1[t];
};
var d$1 = (t, ...n) => {
	if (a(u.WARN)) return console.warn(`[Ionic Warning]: ${t}`, ...n);
};
var h = (t, ...n) => {
	if (a(u.ERROR)) return console.error(`[Ionic Error]: ${t}`, ...n);
};
var b = ((t) => (t.Undefined = "undefined", t.Null = "null", t.String = "string", t.Number = "number", t.SpecialNumber = "number", t.Boolean = "boolean", t.BigInt = "bigint", t))(b || {});
var $$1 = ((t) => (t.Array = "array", t.Date = "date", t.Map = "map", t.Object = "object", t.RegularExpression = "regexp", t.Set = "set", t.Channel = "channel", t.Symbol = "symbol", t))($$1 || {});
var S = (t) => {
	if (t.__stencil__getHostRef) return t.__stencil__getHostRef();
};
var x = (t, n) => (0, console.error)(t, n);
var L = "undefined" != typeof window ? window : {};
L.HTMLElement;
var R = {
	i: 0,
	u: "",
	jmp: (t) => t(),
	raf: (t) => requestAnimationFrame(t),
	ael: (t, n, e, o) => t.addEventListener(n, e, o),
	rel: (t, n, e, o) => t.removeEventListener(n, e, o),
	ce: (t, n) => new CustomEvent(t, n)
};
(() => {
	var t;
	let n = !1;
	try {
		null == (t = L.document) || t.addEventListener("e", null, Object.defineProperty({}, "passive", { get() {
			n = !0;
		} }));
	} catch (t) {}
	return n;
})();
(() => {
	try {
		return !!L.document.adoptedStyleSheets && (new CSSStyleSheet(), "function" == typeof new CSSStyleSheet().replaceSync);
	} catch (t) {}
	return !1;
})() && (() => !!L.document && Object.getOwnPropertyDescriptor(L.document.adoptedStyleSheets, "length").writable)();
var D = [];
var H = [];
var W = () => {
	var t;
	return (null == (t = L.document) ? void 0 : t.hidden) ? setTimeout(q, 16) : R.raf(q);
};
var P = (t) => {
	for (let n = 0; n < t.length; n++) try {
		t[n](performance.now());
	} catch (t) {
		x(t);
	}
	t.length = 0;
};
var q = () => {
	P(D), P(H), D.length > 0 && W();
};
var Yt = (t) => {
	var n;
	return null == (n = S(t)) ? void 0 : n.L;
};
// node_modules/@ionic/core/components/p-ZjP4CjeZ.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var d = "undefined" != typeof window ? window : void 0;
var o = "undefined" != typeof document ? document : void 0;
// node_modules/@ionic/core/components/p-Bg09nEQP.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var t$1;
var i = (e, o, i) => {
	const n = o.startsWith("animation") ? (r = e, void 0 === t$1 && (t$1 = void 0 === r.style.animationName && void 0 !== r.style.webkitAnimationName ? "-webkit-" : ""), t$1) : "";
	var r;
	e.style.setProperty(n + o, i);
};
var n$1 = (e = [], o) => {
	if (void 0 !== o) {
		const t = Array.isArray(o) ? o : [o];
		return [...e, ...t];
	}
	return e;
};
var r$1 = (t) => {
	let r, a, s, d$2, f, l, c, v, m, u, p, y = [], g = [], A = [], b = !1, C = {}, E = [], h$1 = [], S = {}, k = 0, R = !1, j = !1, w = !0, D = !1, T = !0, F = !1;
	const P = t, W = [], I = [], K = [], M = [], Z = [], x = [], z = [], H = [], q = [], B = [], G = [], J = "function" == typeof AnimationEffect || void 0 !== d && "function" == typeof d.AnimationEffect, L = "function" == typeof Element && "function" == typeof Element.prototype.animate && J, N = () => G, O = (e, o) => {
		const t = o.findIndex(((o) => o.c === e));
		t > -1 && o.splice(t, 1);
	}, Q = (e, o) => ((o?.oneTimeCallback ? I : W).push({
		c: e,
		o
	}), p), U = () => {
		L && (G.forEach(((e) => {
			e.cancel();
		})), G.length = 0);
	}, V = () => {
		x.forEach(((e) => {
			e?.parentNode && e.parentNode.removeChild(e);
		})), x.length = 0;
	}, X = () => void 0 !== f ? f : c ? c.getFill() : "both", Y = () => void 0 !== v ? v : void 0 !== l ? l : c ? c.getDirection() : "normal", $ = () => R ? "linear" : void 0 !== s ? s : c ? c.getEasing() : "linear", _ = () => j ? 0 : void 0 !== m ? m : void 0 !== a ? a : c ? c.getDuration() : 0, ee = () => void 0 !== d$2 ? d$2 : c ? c.getIterations() : 1, oe = () => void 0 !== u ? u : void 0 !== r ? r : c ? c.getDelay() : 0, te = () => {
		0 !== k && (k--, 0 === k && ((() => {
			q.forEach(((e) => e())), B.forEach(((e) => e()));
			const e = w ? 1 : 0, o = E, t = h$1, n = S;
			M.forEach(((e) => {
				const r = e.classList;
				o.forEach(((e) => r.add(e))), t.forEach(((e) => r.remove(e)));
				for (const o in n) n.hasOwnProperty(o) && i(e, o, n[o]);
			})), m = void 0, v = void 0, u = void 0, W.forEach(((o) => o.c(e, p))), I.forEach(((o) => o.c(e, p))), I.length = 0, T = !0, w && (D = !0), w = !0;
		})(), c && c.animationFinish()));
	}, ie = () => {
		(() => {
			z.forEach(((e) => e())), H.forEach(((e) => e()));
			const e = g, o = A, t = C;
			M.forEach(((n) => {
				const r = n.classList;
				e.forEach(((e) => r.add(e))), o.forEach(((e) => r.remove(e)));
				for (const e in t) t.hasOwnProperty(e) && i(n, e, t[e]);
			}));
		})(), y.length > 0 && L && (M.forEach(((e) => {
			const o = e.animate(y, {
				id: P,
				delay: oe(),
				duration: _(),
				easing: $(),
				iterations: ee(),
				fill: X(),
				direction: Y()
			});
			o.pause(), G.push(o);
		})), G.length > 0 && (G[0].onfinish = () => {
			te();
		})), b = !0;
	}, ne = (e) => {
		e = Math.min(Math.max(e, 0), .9999), L && G.forEach(((o) => {
			o.currentTime = o.effect.getComputedTiming().delay + _() * e, o.pause();
		}));
	}, re = (e) => {
		G.forEach(((e) => {
			e.effect.updateTiming({
				delay: oe(),
				duration: _(),
				easing: $(),
				iterations: ee(),
				fill: X(),
				direction: Y()
			});
		})), void 0 !== e && ne(e);
	}, ae = (e = !1, o = !0, t) => (e && Z.forEach(((i) => {
		i.update(e, o, t);
	})), L && re(t), p), se = () => {
		b && (L ? G.forEach(((e) => {
			e.pause();
		})) : M.forEach(((e) => {
			i(e, "animation-play-state", "paused");
		})), F = !0);
	}, de = (e) => new Promise(((o) => {
		e?.sync && (j = !0, Q((() => j = !1), { oneTimeCallback: !0 })), b || ie(), D && (L && (ne(0), re()), D = !1), T && (k = Z.length + 1, T = !1);
		const t = () => {
			O(i, I), o();
		}, i = () => {
			O(t, K), o();
		};
		Q(i, { oneTimeCallback: !0 }), K.push({
			c: t,
			o: { oneTimeCallback: !0 }
		}), Z.forEach(((e) => {
			e.play();
		})), L ? (G.forEach(((e) => {
			e.play();
		})), 0 !== y.length && 0 !== M.length || te()) : te(), F = !1;
	})), fe = (e, o) => {
		const t = y[0];
		return void 0 === t || void 0 !== t.offset && 0 !== t.offset ? y = [{
			offset: 0,
			[e]: o
		}, ...y] : t[e] = o, p;
	};
	return p = {
		parentAnimation: c,
		elements: M,
		childAnimations: Z,
		id: P,
		animationFinish: te,
		from: fe,
		to: (e, o) => {
			const t = y[y.length - 1];
			return void 0 === t || void 0 !== t.offset && 1 !== t.offset ? y = [...y, {
				offset: 1,
				[e]: o
			}] : t[e] = o, p;
		},
		fromTo: (e, o, t) => fe(e, o).to(e, t),
		parent: (e) => (c = e, p),
		play: de,
		pause: () => (Z.forEach(((e) => {
			e.pause();
		})), se(), p),
		stop: () => {
			Z.forEach(((e) => {
				e.stop();
			})), b && (U(), b = !1), R = !1, j = !1, T = !0, v = void 0, m = void 0, u = void 0, k = 0, D = !1, w = !0, F = !1, K.forEach(((e) => e.c(0, p))), K.length = 0;
		},
		destroy: (e) => (Z.forEach(((o) => {
			o.destroy(e);
		})), ((e) => {
			U(), e && V();
		})(e), M.length = 0, Z.length = 0, y.length = 0, W.length = 0, I.length = 0, b = !1, T = !0, p),
		keyframes: (e) => {
			const o = y !== e;
			return y = e, o && ((e) => {
				L && N().forEach(((o) => {
					const t = o.effect;
					if (t.setKeyframes) t.setKeyframes(e);
					else o.effect = new KeyframeEffect(t.target, e, t.getTiming());
				}));
			})(y), p;
		},
		addAnimation: (e) => {
			if (null != e) if (Array.isArray(e)) for (const o of e) o.parent(p), Z.push(o);
			else e.parent(p), Z.push(e);
			return p;
		},
		addElement: (o) => {
			if (null != o) if (1 === o.nodeType) M.push(o);
			else if (o.length >= 0) for (let e = 0; e < o.length; e++) M.push(o[e]);
			else h("createAnimation - Invalid addElement value.");
			return p;
		},
		update: ae,
		fill: (e) => (f = e, ae(!0), p),
		direction: (e) => (l = e, ae(!0), p),
		iterations: (e) => (d$2 = e, ae(!0), p),
		duration: (e) => (L || 0 !== e || (e = 1), a = e, ae(!0), p),
		easing: (e) => (s = e, ae(!0), p),
		delay: (e) => (r = e, ae(!0), p),
		getWebAnimations: N,
		getKeyframes: () => y,
		getFill: X,
		getDirection: Y,
		getDelay: oe,
		getIterations: ee,
		getEasing: $,
		getDuration: _,
		afterAddRead: (e) => (q.push(e), p),
		afterAddWrite: (e) => (B.push(e), p),
		afterClearStyles: (e = []) => {
			for (const o of e) S[o] = "";
			return p;
		},
		afterStyles: (e = {}) => (S = e, p),
		afterRemoveClass: (e) => (h$1 = n$1(h$1, e), p),
		afterAddClass: (e) => (E = n$1(E, e), p),
		beforeAddRead: (e) => (z.push(e), p),
		beforeAddWrite: (e) => (H.push(e), p),
		beforeClearStyles: (e = []) => {
			for (const o of e) C[o] = "";
			return p;
		},
		beforeStyles: (e = {}) => (C = e, p),
		beforeRemoveClass: (e) => (A = n$1(A, e), p),
		beforeAddClass: (e) => (g = n$1(g, e), p),
		onFinish: Q,
		isRunning: () => 0 !== k && !F,
		progressStart: (e = !1, o) => (Z.forEach(((t) => {
			t.progressStart(e, o);
		})), se(), R = e, b || ie(), ae(!1, !0, o), p),
		progressStep: (e) => (Z.forEach(((o) => {
			o.progressStep(e);
		})), ne(e), p),
		progressEnd: (e, o, t) => (R = !1, Z.forEach(((i) => {
			i.progressEnd(e, o, t);
		})), void 0 !== t && (m = t), D = !1, w = !0, 0 === e ? (v = "reverse" === Y() ? "normal" : "reverse", "reverse" === v && (w = !1), L ? (ae(), ne(1 - o)) : (u = (1 - o) * _() * -1, ae(!1, !1))) : 1 === e && (L ? (ae(), ne(o)) : (u = o * _() * -1, ae(!1, !1))), void 0 === e || c || de(), p)
	};
};
// node_modules/@ionic/core/components/p-CAfEgd3V.js
var n = (a, i) => {
	/*!
	* (C) Ionic http://ionicframework.com - MIT License
	*/
	a.componentOnReady ? a.componentOnReady().then(((a) => i(a))) : f((() => i(a)));
};
var f = (a) => "function" == typeof __zone_symbol__requestAnimationFrame ? __zone_symbol__requestAnimationFrame(a) : "function" == typeof requestAnimationFrame ? requestAnimationFrame(a) : setTimeout(a);
// node_modules/@ionic/core/components/p-B00A59pk.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var t = "ionViewWillEnter";
var r = "ionViewDidEnter";
var s = "ionViewWillLeave";
var c = "ionViewDidLeave";
var l = "ionViewWillUnload";
var $ = (n) => {
	if (n.classList.contains("ion-page")) return n;
	return n.querySelector(":scope > .ion-page, :scope > ion-nav, :scope > ion-tabs") || n;
};
export { s as a, r$1 as c, d$1 as d, e as f, r as i, o as l, c as n, t as o, l as r, n as s, $ as t, Yt as u };
