import {
  LoyaltyApiService
} from "./chunk-EHLRP6KI.js";
import {
  alertCircleOutline
} from "./chunk-PBBPNKFQ.js";
import {
  addIcons
} from "./chunk-4J3H47RE.js";
import "./chunk-MNW2R74O.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  FormsModule,
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonSpinner,
  IonicModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgModule,
  PosStateService,
  Router,
  RouterModule,
  TextValueAccessorDirective,
  finalize,
  inject,
  setClassMetadata,
  ɵNgNoValidate,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-YMDGW5JY.js";
import "./chunk-B4ALWZZG.js";
import "./chunk-7T2WXWTL.js";
import "./chunk-ZTFOERK3.js";
import "./chunk-UGUZQALC.js";
import "./chunk-ELCIVIEU.js";
import "./chunk-M5U6UJZG.js";
import "./chunk-KY4QYCXR.js";
import "./chunk-IKTBTO32.js";
import "./chunk-26J6L4SP.js";
import "./chunk-SRKKWA4J.js";
import "./chunk-UYGQ5UG5.js";
import "./chunk-TRZWLQXI.js";
import "./chunk-EH6MF6TM.js";
import "./chunk-V727O2QA.js";
import "./chunk-HCYEB4TZ.js";
import "./chunk-O3ZUWIRN.js";
import "./chunk-NERAVKD2.js";
import "./chunk-ATNGXJ3M.js";
import "./chunk-VBPNK3PZ.js";
import "./chunk-PRJWMHOI.js";
import "./chunk-NTFRDR5S.js";

// src/app/pages/login/login.page.ts
function LoginPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "ion-icon", 20);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function LoginPage_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ion-spinner", 21);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Logging in...");
    \u0275\u0275elementEnd();
  }
}
function LoginPage_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Log in");
    \u0275\u0275elementEnd();
  }
}
var _LoginPage = class _LoginPage {
  constructor() {
    this.loyaltyApi = inject(LoyaltyApiService);
    this.posState = inject(PosStateService);
    this.router = inject(Router);
    this.cdr = inject(ChangeDetectorRef);
    this.merchantId = "";
    this.password = "";
    this.errorMessage = "";
    this.isSubmitting = false;
    addIcons({ alertCircleOutline });
  }
  ionViewWillEnter() {
    if (this.posState.isAuthenticated) {
      void this.router.navigateByUrl("/find", { replaceUrl: true });
      return;
    }
    this.errorMessage = "";
    this.password = "";
    this.cdr.markForCheck();
  }
  onSubmit() {
    if (this.isSubmitting) {
      return;
    }
    const trimmedId = this.merchantId.trim();
    if (!trimmedId || !this.password) {
      this.errorMessage = "Enter both Merchant ID and password.";
      this.cdr.markForCheck();
      return;
    }
    this.errorMessage = "";
    this.isSubmitting = true;
    this.cdr.markForCheck();
    this.loyaltyApi.loginMerchant(trimmedId, this.password).pipe(finalize(() => {
      this.isSubmitting = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (profile) => {
        this.posState.setMerchant(profile);
        this.password = "";
        void this.router.navigateByUrl("/find", { replaceUrl: true });
      },
      error: (error) => {
        this.errorMessage = error instanceof Error && error.message ? error.message : "Unable to log in. Please try again.";
        this.cdr.markForCheck();
      }
    });
  }
};
_LoginPage.\u0275fac = function LoginPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoginPage)();
};
_LoginPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginPage, selectors: [["app-login"]], standalone: false, decls: 28, vars: 8, consts: [[3, "fullscreen"], [1, "lm-auth-shell"], [1, "lm-auth-card"], [1, "lm-auth-banner"], [1, "lm-login-brand"], ["aria-hidden", "true", 1, "lm-brand-mark"], ["width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "currentColor"], ["d", "M12 2.4l2.75 5.57 6.15.89-4.45 4.34 1.05 6.12L12 16.43l-5.5 2.89 1.05-6.12L3.1 8.86l6.15-.89L12 2.4z"], [1, "lm-login-brand-name"], [1, "lm-login-title"], [1, "lm-login-subtitle"], [1, "lm-auth-body"], ["role", "alert", 1, "lm-alert-danger", "lm-login-alert"], ["novalidate", "", 3, "ngSubmit"], [1, "lm-field"], ["for", "merchant-id", 1, "lm-label"], ["id", "merchant-id", "name", "merchantId", "type", "text", "aria-label", "Merchant ID", "autocomplete", "username", "autocapitalize", "off", "enterkeyhint", "next", "placeholder", "Enter Merchant ID", 1, "lm-input", 3, "ngModelChange", "ngModel", "disabled"], ["for", "merchant-password", 1, "lm-label"], ["id", "merchant-password", "name", "password", "type", "password", "aria-label", "Password", "autocomplete", "current-password", "enterkeyhint", "go", "placeholder", "Enter password", 1, "lm-input", 3, "ngModelChange", "ngModel", "disabled"], ["type", "submit", "expand", "block", 1, "lm-btn-primary", "lm-login-submit", 3, "disabled"], ["name", "alert-circle-outline", "aria-hidden", "true"], ["name", "crescent", "aria-hidden", "true"]], template: function LoginPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-content", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "span", 5);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(6, "svg", 6);
    \u0275\u0275element(7, "path", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "span", 8);
    \u0275\u0275text(9, "LoyalMan");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "h1", 9);
    \u0275\u0275text(11, "Cashier POS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 10);
    \u0275\u0275text(13, "Sign in with your merchant account to serve customers.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11);
    \u0275\u0275conditionalCreate(15, LoginPage_Conditional_15_Template, 4, 1, "div", 12);
    \u0275\u0275elementStart(16, "form", 13);
    \u0275\u0275listener("ngSubmit", function LoginPage_Template_form_ngSubmit_16_listener() {
      return ctx.onSubmit();
    });
    \u0275\u0275elementStart(17, "div", 14)(18, "label", 15);
    \u0275\u0275text(19, "Merchant ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "ion-input", 16);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_ion_input_ngModelChange_20_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.merchantId, $event) || (ctx.merchantId = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 14)(22, "label", 17);
    \u0275\u0275text(23, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "ion-input", 18);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_ion_input_ngModelChange_24_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "ion-button", 19);
    \u0275\u0275conditionalCreate(26, LoginPage_Conditional_26_Template, 3, 0)(27, LoginPage_Conditional_27_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(15);
    \u0275\u0275conditional(ctx.errorMessage ? 15 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.merchantId);
    \u0275\u0275property("disabled", ctx.isSubmitting);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.password);
    \u0275\u0275property("disabled", ctx.isSubmitting);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isSubmitting ? 26 : 27);
  }
}, dependencies: [\u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, IonButton, IonContent, IonIcon, IonInput, IonSpinner, TextValueAccessorDirective], styles: ['\n.lm-login-brand[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  margin-bottom: 0.9rem;\n}\n.lm-login-brand-name[_ngcontent-%COMP%] {\n  font-family:\n    "Bricolage Grotesque",\n    "Plus Jakarta Sans",\n    sans-serif;\n  font-weight: 800;\n  font-size: 1.3rem;\n  letter-spacing: -0.02em;\n  color: #FFFFFF;\n}\n.lm-login-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #FFFFFF;\n}\n.lm-login-subtitle[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  font-size: 0.9rem;\n  color: rgba(255, 255, 255, 0.78);\n}\n.lm-login-alert[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  align-items: center;\n}\n.lm-login-alert[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  flex-shrink: 0;\n}\n.lm-field[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n.lm-login-submit[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n}\n.lm-login-submit[_ngcontent-%COMP%]   ion-spinner[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  margin-inline-end: 0.5rem;\n}\n/*# sourceMappingURL=login.page.css.map */'] });
var LoginPage = _LoginPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPage, [{
    type: Component,
    args: [{ selector: "app-login", standalone: false, template: '<ion-content [fullscreen]="true">\n  <div class="lm-auth-shell">\n    <div class="lm-auth-card">\n      <div class="lm-auth-banner">\n        <div class="lm-login-brand">\n          <span class="lm-brand-mark" aria-hidden="true">\n            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">\n              <path\n                d="M12 2.4l2.75 5.57 6.15.89-4.45 4.34 1.05 6.12L12 16.43l-5.5 2.89 1.05-6.12L3.1 8.86l6.15-.89L12 2.4z"\n              />\n            </svg>\n          </span>\n          <span class="lm-login-brand-name">LoyalMan</span>\n        </div>\n        <h1 class="lm-login-title">Cashier POS</h1>\n        <p class="lm-login-subtitle">Sign in with your merchant account to serve customers.</p>\n      </div>\n\n      <div class="lm-auth-body">\n        @if (errorMessage) {\n          <div class="lm-alert-danger lm-login-alert" role="alert">\n            <ion-icon name="alert-circle-outline" aria-hidden="true"></ion-icon>\n            <span>{{ errorMessage }}</span>\n          </div>\n        }\n\n        <form (ngSubmit)="onSubmit()" novalidate>\n          <div class="lm-field">\n            <label class="lm-label" for="merchant-id">Merchant ID</label>\n            <ion-input\n              id="merchant-id"\n              name="merchantId"\n              class="lm-input"\n              type="text"\n              aria-label="Merchant ID"\n              autocomplete="username"\n              autocapitalize="off"\n              enterkeyhint="next"\n              placeholder="Enter Merchant ID"\n              [(ngModel)]="merchantId"\n              [disabled]="isSubmitting"\n            ></ion-input>\n          </div>\n\n          <div class="lm-field">\n            <label class="lm-label" for="merchant-password">Password</label>\n            <ion-input\n              id="merchant-password"\n              name="password"\n              class="lm-input"\n              type="password"\n              aria-label="Password"\n              autocomplete="current-password"\n              enterkeyhint="go"\n              placeholder="Enter password"\n              [(ngModel)]="password"\n              [disabled]="isSubmitting"\n            ></ion-input>\n          </div>\n\n          <ion-button\n            type="submit"\n            expand="block"\n            class="lm-btn-primary lm-login-submit"\n            [disabled]="isSubmitting"\n          >\n            @if (isSubmitting) {\n              <ion-spinner name="crescent" aria-hidden="true"></ion-spinner>\n              <span>Logging in...</span>\n            } @else {\n              <span>Log in</span>\n            }\n          </ion-button>\n        </form>\n      </div>\n    </div>\n  </div>\n</ion-content>\n', styles: ['/* src/app/pages/login/login.page.scss */\n.lm-login-brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  margin-bottom: 0.9rem;\n}\n.lm-login-brand-name {\n  font-family:\n    "Bricolage Grotesque",\n    "Plus Jakarta Sans",\n    sans-serif;\n  font-weight: 800;\n  font-size: 1.3rem;\n  letter-spacing: -0.02em;\n  color: #FFFFFF;\n}\n.lm-login-title {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #FFFFFF;\n}\n.lm-login-subtitle {\n  margin: 0.35rem 0 0;\n  font-size: 0.9rem;\n  color: rgba(255, 255, 255, 0.78);\n}\n.lm-login-alert {\n  margin-bottom: 1rem;\n  align-items: center;\n}\n.lm-login-alert ion-icon {\n  font-size: 1.2rem;\n  flex-shrink: 0;\n}\n.lm-field {\n  margin-bottom: 1rem;\n}\n.lm-login-submit {\n  margin-top: 1.25rem;\n}\n.lm-login-submit ion-spinner {\n  width: 18px;\n  height: 18px;\n  margin-inline-end: 0.5rem;\n}\n/*# sourceMappingURL=login.page.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "pos/src/app/pages/login/login.page.ts", lineNumber: 15 });
})();

// src/app/pages/login/login-routing.module.ts
var routes = [
  {
    path: "",
    component: LoginPage
  }
];
var _LoginPageRoutingModule = class _LoginPageRoutingModule {
};
_LoginPageRoutingModule.\u0275fac = function LoginPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoginPageRoutingModule)();
};
_LoginPageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LoginPageRoutingModule });
_LoginPageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var LoginPageRoutingModule = _LoginPageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/pages/login/login.module.ts
var _LoginPageModule = class _LoginPageModule {
};
_LoginPageModule.\u0275fac = function LoginPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoginPageModule)();
};
_LoginPageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LoginPageModule });
_LoginPageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, IonicModule, LoginPageRoutingModule] });
var LoginPageModule = _LoginPageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPageModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, FormsModule, IonicModule, LoginPageRoutingModule],
      declarations: [LoginPage]
    }]
  }], null, null);
})();
export {
  LoginPageModule
};
//# debugId=f9fffa40-3340-5dc8-aa3a-4d310a48e30a
//# sourceMappingURL=login.module-MYSM7PQY.js.map
