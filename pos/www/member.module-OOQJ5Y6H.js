import {
  arrowBackOutline,
  cardOutline,
  pricetagOutline,
  receiptOutline
} from "./chunk-PBBPNKFQ.js";
import {
  addIcons
} from "./chunk-4J3H47RE.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonLabel,
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgModule,
  PosStateService,
  Router,
  RouterModule,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalBranchCreate,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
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

// src/app/pages/member/member.page.ts
function MemberPage_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const customer_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", customer_r1.tier);
  }
}
function MemberPage_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "strong", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small", 13);
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, MemberPage_Conditional_8_Conditional_5_Template, 2, 1, "span");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const customer_r1 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r1.name || "Customer");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", customer_r1.phoneNumber, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(customer_r1.tier ? 5 : -1);
  }
}
function MemberPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Customer");
    \u0275\u0275elementEnd();
  }
}
var _MemberPage = class _MemberPage {
  constructor() {
    this.posState = inject(PosStateService);
    this.router = inject(Router);
    this.selectedCustomer$ = this.posState.selectedCustomer$;
    addIcons({ arrowBackOutline, cardOutline, pricetagOutline, receiptOutline });
  }
  onBack() {
    this.posState.clearSelectedCustomer();
    void this.router.navigateByUrl("/find", { replaceUrl: true });
  }
};
_MemberPage.\u0275fac = function MemberPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MemberPage)();
};
_MemberPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MemberPage, selectors: [["app-member"]], standalone: false, decls: 25, vars: 3, consts: [["slot", "start"], ["fill", "clear", "color", "light", "aria-label", "Back to Find customer", 1, "lm-back-btn", 3, "click"], ["slot", "start", "name", "arrow-back-outline", "aria-hidden", "true"], [1, "lm-member-title"], [1, "member-tabs"], ["slot", "bottom", 1, "lm-tab-bar"], ["tab", "sale"], ["name", "card-outline", "aria-hidden", "true"], ["tab", "vouchers"], ["name", "pricetag-outline", "aria-hidden", "true"], ["tab", "transactions"], ["name", "receipt-outline", "aria-hidden", "true"], [1, "lm-display"], [1, "lm-tabular"]], template: function MemberPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0)(3, "ion-button", 1);
    \u0275\u0275listener("click", function MemberPage_Template_ion_button_click_3_listener() {
      return ctx.onBack();
    });
    \u0275\u0275element(4, "ion-icon", 2);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Back");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "ion-title");
    \u0275\u0275conditionalCreate(8, MemberPage_Conditional_8_Template, 6, 3, "div", 3);
    \u0275\u0275pipe(9, "async");
    \u0275\u0275conditionalBranchCreate(10, MemberPage_Conditional_10_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ion-tabs", 4)(12, "ion-tab-bar", 5)(13, "ion-tab-button", 6);
    \u0275\u0275element(14, "ion-icon", 7);
    \u0275\u0275elementStart(15, "ion-label");
    \u0275\u0275text(16, "Sale & Points");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "ion-tab-button", 8);
    \u0275\u0275element(18, "ion-icon", 9);
    \u0275\u0275elementStart(19, "ion-label");
    \u0275\u0275text(20, "Vouchers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "ion-tab-button", 10);
    \u0275\u0275element(22, "ion-icon", 11);
    \u0275\u0275elementStart(23, "ion-label");
    \u0275\u0275text(24, "History");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_0_0;
    \u0275\u0275advance(8);
    \u0275\u0275conditional((tmp_0_0 = \u0275\u0275pipeBind1(9, 1, ctx.selectedCustomer$)) ? 8 : 10, tmp_0_0);
  }
}, dependencies: [IonButton, IonButtons, IonHeader, IonIcon, IonLabel, IonTabBar, IonTabButton, IonTitle, IonToolbar, IonTabs, AsyncPipe], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.lm-back-btn[_ngcontent-%COMP%] {\n  min-width: 44px;\n  min-height: 44px;\n  --%NS%color: #fff;\n  font-weight: 600;\n}\n.lm-member-title[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.15;\n  overflow: hidden;\n}\n.lm-member-title[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.lm-member-title[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.lm-member-title[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n.lm-member-title[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  font-weight: 500;\n  opacity: 0.74;\n}\n.member-tabs[_ngcontent-%COMP%] {\n  position: relative;\n  inset: auto;\n  flex: 1 1 0;\n  height: auto;\n  min-height: 0;\n  width: 100%;\n}\n.lm-tab-bar[_ngcontent-%COMP%] {\n  --%NS%background: var(--%NS%lm-surface);\n  --%NS%border: 1px solid var(--%NS%lm-border);\n  --%NS%color: var(--%NS%lm-text-muted);\n  --%NS%color-selected: var(--%NS%lm-primary);\n  min-height: 58px;\n}\nion-tab-button[_ngcontent-%COMP%] {\n  --%NS%padding-top: 6px;\n  --%NS%padding-bottom: 6px;\n  font-size: 0.72rem;\n  font-weight: 600;\n}\nion-tab-button[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  margin-bottom: 2px;\n}\n/*# sourceMappingURL=member.page.css.map */"] });
var MemberPage = _MemberPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberPage, [{
    type: Component,
    args: [{ selector: "app-member", standalone: false, template: `<ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-button
        fill="clear"
        color="light"
        class="lm-back-btn"
        aria-label="Back to Find customer"
        (click)="onBack()"
      >
        <ion-icon slot="start" name="arrow-back-outline" aria-hidden="true"></ion-icon>
        <span>Back</span>
      </ion-button>
    </ion-buttons>

    <ion-title>
      @if (selectedCustomer$ | async; as customer) {
        <div class="lm-member-title">
          <strong class="lm-display">{{ customer.name || 'Customer' }}</strong>
          <small class="lm-tabular">
            {{ customer.phoneNumber }}
            @if (customer.tier) {
              <span>&middot; {{ customer.tier }}</span>
            }
          </small>
        </div>
      } @else {
        <span>Customer</span>
      }
    </ion-title>
  </ion-toolbar>
</ion-header>

<ion-tabs class="member-tabs">
  <ion-tab-bar slot="bottom" class="lm-tab-bar">
    <ion-tab-button tab="sale">
      <ion-icon name="card-outline" aria-hidden="true"></ion-icon>
      <ion-label>Sale &amp; Points</ion-label>
    </ion-tab-button>

    <ion-tab-button tab="vouchers">
      <ion-icon name="pricetag-outline" aria-hidden="true"></ion-icon>
      <ion-label>Vouchers</ion-label>
    </ion-tab-button>

    <ion-tab-button tab="transactions">
      <ion-icon name="receipt-outline" aria-hidden="true"></ion-icon>
      <ion-label>History</ion-label>
    </ion-tab-button>
  </ion-tab-bar>
</ion-tabs>
`, styles: ["/* src/app/pages/member/member.page.scss */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.lm-back-btn {\n  min-width: 44px;\n  min-height: 44px;\n  --color: #fff;\n  font-weight: 600;\n}\n.lm-member-title {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.15;\n  overflow: hidden;\n}\n.lm-member-title strong,\n.lm-member-title small {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.lm-member-title strong {\n  font-size: 1rem;\n  font-weight: 700;\n}\n.lm-member-title small {\n  font-size: 0.74rem;\n  font-weight: 500;\n  opacity: 0.74;\n}\n.member-tabs {\n  position: relative;\n  inset: auto;\n  flex: 1 1 0;\n  height: auto;\n  min-height: 0;\n  width: 100%;\n}\n.lm-tab-bar {\n  --background: var(--lm-surface);\n  --border: 1px solid var(--lm-border);\n  --color: var(--lm-text-muted);\n  --color-selected: var(--lm-primary);\n  min-height: 58px;\n}\nion-tab-button {\n  --padding-top: 6px;\n  --padding-bottom: 6px;\n  font-size: 0.72rem;\n  font-weight: 600;\n}\nion-tab-button ion-icon {\n  font-size: 1.35rem;\n  margin-bottom: 2px;\n}\n/*# sourceMappingURL=member.page.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MemberPage, { className: "MemberPage", filePath: "pos/src/app/pages/member/member.page.ts", lineNumber: 13 });
})();

// src/app/pages/member/member-routing.module.ts
var routes = [
  {
    path: "",
    component: MemberPage,
    children: [
      {
        path: "sale",
        loadChildren: () => import("./sale.module-FNSYZNOH.js").then((m) => m.SalePageModule)
      },
      {
        path: "vouchers",
        loadChildren: () => import("./vouchers.module-WJ35LWGB.js").then((m) => m.VouchersPageModule)
      },
      {
        path: "transactions",
        loadChildren: () => import("./transactions.module-SVOSVSZI.js").then((m) => m.TransactionsPageModule)
      },
      {
        path: "",
        redirectTo: "sale",
        pathMatch: "full"
      }
    ]
  }
];
var _MemberPageRoutingModule = class _MemberPageRoutingModule {
};
_MemberPageRoutingModule.\u0275fac = function MemberPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MemberPageRoutingModule)();
};
_MemberPageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MemberPageRoutingModule });
_MemberPageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var MemberPageRoutingModule = _MemberPageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberPageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/pages/member/member.module.ts
var _MemberPageModule = class _MemberPageModule {
};
_MemberPageModule.\u0275fac = function MemberPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MemberPageModule)();
};
_MemberPageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MemberPageModule });
_MemberPageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, IonicModule, MemberPageRoutingModule] });
var MemberPageModule = _MemberPageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberPageModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, IonicModule, MemberPageRoutingModule],
      declarations: [MemberPage]
    }]
  }], null, null);
})();
export {
  MemberPageModule
};
//# debugId=9def03b2-3fd4-57bd-b200-8fa3f8ab9a32
//# sourceMappingURL=member.module-OOQJ5Y6H.js.map
