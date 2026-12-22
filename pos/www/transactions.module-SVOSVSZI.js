import {
  LoyaltyApiService
} from "./chunk-EHLRP6KI.js";
import {
  alertCircleOutline,
  personOutline,
  receiptOutline,
  sparklesOutline
} from "./chunk-PBBPNKFQ.js";
import {
  addIcons
} from "./chunk-4J3H47RE.js";
import {
  parseApiDate
} from "./chunk-MNW2R74O.js";
import {
  CommonModule,
  Component,
  IonContent,
  IonIcon,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonicModule,
  NgClass,
  NgModule,
  PosStateService,
  Router,
  RouterModule,
  computed,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/pages/transactions/transactions.page.ts
var _forTrack0 = ($index, $item) => $item.id + "-" + $item.type;
function TransactionsPage_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-refresher", 3);
    \u0275\u0275listener("ionRefresh", function TransactionsPage_Conditional_1_Template_ion_refresher_ionRefresh_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.refreshTransactions($event));
    });
    \u0275\u0275element(1, "ion-refresher-content");
    \u0275\u0275elementEnd();
  }
}
function TransactionsPage_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4, "No customer selected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6, " Scan a customer QR code or look up a phone number to review past sales and points. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 8);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToFind());
    });
    \u0275\u0275text(8, "Find customer");
    \u0275\u0275elementEnd()();
  }
}
function TransactionsPage_Conditional_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11);
    \u0275\u0275element(1, "ion-spinner", 15);
    \u0275\u0275elementStart(2, "p", 16);
    \u0275\u0275text(3, "Loading transactions...");
    \u0275\u0275elementEnd()();
  }
}
function TransactionsPage_Conditional_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 12)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4, "Could not load transactions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 18);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_4_Conditional_8_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.retryLoad());
    });
    \u0275\u0275text(8, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.loadError());
  }
}
function TransactionsPage_Conditional_4_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4, "No transactions yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6, "Sales and point records for this customer will appear here.");
    \u0275\u0275elementEnd()();
  }
}
function TransactionsPage_Conditional_4_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 18);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_4_Conditional_10_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setFilter("all"));
    });
    \u0275\u0275text(6, " Show all ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", ctx_r1.activeFilter() === "sale" ? "receipt-outline" : "sparkles-outline");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.activeFilter() === "sale" ? "No sales yet" : "No point records yet", " ");
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.pointsBadgeClass(item_r7.points));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPoints(item_r7.points), " ");
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatAmount(item_r7.amount));
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Ref: ", item_r7.referenceNumber);
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " \xB7 ");
    \u0275\u0275elementEnd();
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Staff: ", item_r7.staffName);
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275conditionalCreate(1, TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Conditional_1_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(2, TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.referenceNumber ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.referenceNumber && item_r7.staffName ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.staffName ? 3 : -1);
  }
}
function TransactionsPage_Conditional_4_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 21)(1, "div", 22);
    \u0275\u0275element(2, "ion-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 23)(4, "div", 24)(5, "h3", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_7_Template, 2, 2, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 27)(9, "span", 28);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_11_Template, 2, 1, "span", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, TransactionsPage_Conditional_4_Conditional_11_For_2_Conditional_12_Template, 4, 3, "p", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-points", item_r7.type === "points");
    \u0275\u0275advance();
    \u0275\u0275property("name", item_r7.type === "sale" ? "receipt-outline" : "sparkles-outline");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r7.description);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.points !== null ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatTimestamp(item_r7.timestamp));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.type === "sale" && item_r7.amount !== null ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.referenceNumber || item_r7.staffName ? 12 : -1);
  }
}
function TransactionsPage_Conditional_4_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, TransactionsPage_Conditional_4_Conditional_11_For_2_Template, 13, 8, "article", 21, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredTransactions());
  }
}
function TransactionsPage_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "button", 10);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("all"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 10);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_4_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("sale"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 10);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("points"));
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, TransactionsPage_Conditional_4_Conditional_7_Template, 4, 0, "section", 11)(8, TransactionsPage_Conditional_4_Conditional_8_Template, 9, 1, "section", 12)(9, TransactionsPage_Conditional_4_Conditional_9_Template, 7, 0, "section", 2)(10, TransactionsPage_Conditional_4_Conditional_10_Template, 7, 2, "section", 2)(11, TransactionsPage_Conditional_4_Conditional_11_Template, 3, 0, "div", 13);
    \u0275\u0275elementStart(12, "button", 14);
    \u0275\u0275listener("click", function TransactionsPage_Conditional_4_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextCustomer());
    });
    \u0275\u0275text(13, " Next customer ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeFilter() === "all");
    \u0275\u0275attribute("aria-pressed", ctx_r1.activeFilter() === "all");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" All (", ctx_r1.transactions().length, ") ");
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeFilter() === "sale");
    \u0275\u0275attribute("aria-pressed", ctx_r1.activeFilter() === "sale");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Sales (", ctx_r1.saleCount(), ") ");
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeFilter() === "points");
    \u0275\u0275attribute("aria-pressed", ctx_r1.activeFilter() === "points");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Points (", ctx_r1.pointCount(), ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 7 : ctx_r1.loadError() ? 8 : ctx_r1.transactions().length === 0 ? 9 : ctx_r1.filteredTransactions().length === 0 ? 10 : 11);
  }
}
var DATE_TIME_FORMAT = new Intl.DateTimeFormat("en-MY", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit"
});
var _TransactionsPage = class _TransactionsPage {
  constructor() {
    this.posState = inject(PosStateService);
    this.loyaltyApi = inject(LoyaltyApiService);
    this.router = inject(Router);
    this.lastCustomerPhone = "";
    this.loadRequestId = 0;
    this.customer = signal(
      this.posState.selectedCustomer,
      ...ngDevMode ? [{ debugName: "customer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.transactions = signal(
      [],
      ...ngDevMode ? [{ debugName: "transactions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeFilter = signal(
      "all",
      ...ngDevMode ? [{ debugName: "activeFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadError = signal(
      "",
      ...ngDevMode ? [{ debugName: "loadError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.saleCount = computed(
      () => this.transactions().filter((item) => item.type === "sale").length,
      ...ngDevMode ? [{ debugName: "saleCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pointCount = computed(
      () => this.transactions().filter((item) => item.type === "points").length,
      ...ngDevMode ? [{ debugName: "pointCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredTransactions = computed(
      () => {
        const filter = this.activeFilter();
        const all = this.transactions();
        if (filter === "all") {
          return all;
        }
        return all.filter((item) => item.type === filter);
      },
      ...ngDevMode ? [{ debugName: "filteredTransactions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    addIcons({
      alertCircleOutline,
      personOutline,
      receiptOutline,
      sparklesOutline
    });
    this.lastCustomerPhone = this.posState.selectedCustomer?.phoneNumber ?? "";
    this.customerSub = this.posState.selectedCustomer$.subscribe((selected) => {
      const nextPhone = selected?.phoneNumber ?? "";
      if (nextPhone !== this.lastCustomerPhone) {
        this.lastCustomerPhone = nextPhone;
        this.resetState();
      }
      this.customer.set(selected);
    });
  }
  ionViewWillEnter() {
    const active = this.customer();
    if (active) {
      this.loadTransactions(active.phoneNumber, this.transactions().length === 0);
    }
  }
  ngOnDestroy() {
    this.customerSub.unsubscribe();
  }
  setFilter(filter) {
    this.activeFilter.set(filter);
  }
  refreshTransactions(event) {
    const active = this.customer();
    if (!active) {
      void event.target.complete();
      return;
    }
    this.loadTransactions(active.phoneNumber, false, () => void event.target.complete());
  }
  retryLoad() {
    const active = this.customer();
    if (active) {
      this.loadTransactions(active.phoneNumber, true);
    }
  }
  formatTimestamp(timestamp) {
    const parsed = parseApiDate(timestamp);
    if (!parsed) {
      return timestamp.trim() || "Date unavailable";
    }
    return DATE_TIME_FORMAT.format(parsed);
  }
  formatAmount(amount) {
    return `RM${amount.toFixed(2)}`;
  }
  pointsBadgeClass(points) {
    if (points > 0) {
      return "lm-points-plus";
    }
    if (points < 0) {
      return "lm-points-minus";
    }
    return "lm-points-zero";
  }
  formatPoints(points) {
    if (points > 0) {
      return `+${points} pts`;
    }
    return `${points} pts`;
  }
  goToFind() {
    void this.router.navigateByUrl("/find");
  }
  nextCustomer() {
    this.resetState();
    this.posState.clearSelectedCustomer();
    void this.router.navigateByUrl("/find");
  }
  loadTransactions(phoneNumber, showSpinner, onDone) {
    const requestId = ++this.loadRequestId;
    if (showSpinner) {
      this.loading.set(true);
    }
    this.loadError.set("");
    this.loyaltyApi.getCustomerTransactions(phoneNumber).pipe(finalize(() => {
      if (requestId === this.loadRequestId) {
        this.loading.set(false);
      }
      onDone?.();
    })).subscribe({
      next: (items) => {
        if (requestId === this.loadRequestId) {
          this.transactions.set(items);
        }
      },
      error: (err) => {
        if (requestId === this.loadRequestId) {
          const message = err instanceof Error && err.message ? err.message : "Unable to load transactions.";
          this.loadError.set(message);
        }
      }
    });
  }
  resetState() {
    this.loadRequestId++;
    this.transactions.set([]);
    this.activeFilter.set("all");
    this.loading.set(false);
    this.loadError.set("");
  }
};
_TransactionsPage.\u0275fac = function TransactionsPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TransactionsPage)();
};
_TransactionsPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TransactionsPage, selectors: [["app-transactions"]], standalone: false, decls: 5, vars: 2, consts: [["slot", "fixed"], [1, "page-wrap"], [1, "lm-card", "lm-empty-state"], ["slot", "fixed", 3, "ionRefresh"], [1, "lm-empty-icon"], ["name", "person-outline", "aria-hidden", "true"], [1, "empty-title"], [1, "empty-copy"], ["type", "button", 1, "lm-btn-primary", 3, "click"], ["role", "group", "aria-label", "Filter transactions", 1, "lm-filter-bar"], ["type", "button", 1, "lm-filter-pill", "lm-tabular", 3, "click"], ["aria-live", "polite", 1, "lm-card", "lm-empty-state"], ["role", "alert", 1, "lm-card", "lm-empty-state"], [1, "tx-list"], ["type", "button", 1, "lm-btn-primary", "next-btn", 3, "click"], ["name", "crescent", "color", "primary", "aria-hidden", "true"], [1, "state-label"], ["name", "alert-circle-outline", "aria-hidden", "true"], ["type", "button", 1, "lm-btn-secondary", 3, "click"], ["name", "receipt-outline", "aria-hidden", "true"], ["aria-hidden", "true", 3, "name"], [1, "lm-card", "tx-card"], [1, "tx-icon"], [1, "tx-body"], [1, "tx-top"], [1, "tx-desc"], [3, "ngClass"], [1, "tx-mid"], [1, "tx-time", "lm-tabular"], [1, "tx-amount", "lm-tabular"], [1, "tx-meta", "lm-tabular"]], template: function TransactionsPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-content");
    \u0275\u0275conditionalCreate(1, TransactionsPage_Conditional_1_Template, 2, 0, "ion-refresher", 0);
    \u0275\u0275elementStart(2, "div", 1);
    \u0275\u0275conditionalCreate(3, TransactionsPage_Conditional_3_Template, 9, 0, "section", 2)(4, TransactionsPage_Conditional_4_Template, 14, 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.customer() ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.customer() ? 3 : 4);
  }
}, dependencies: [NgClass, IonContent, IonIcon, IonRefresher, IonRefresherContent, IonSpinner], styles: ["\n.page-wrap[_ngcontent-%COMP%] {\n  max-width: 560px;\n  margin: 0 auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.lm-filter-bar[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n.lm-filter-pill[_ngcontent-%COMP%] {\n  min-height: 44px;\n  padding: 7px 8px;\n  border-radius: 10px;\n  border: 1px solid var(--%NS%lm-border);\n  background: var(--%NS%lm-surface);\n  color: var(--%NS%lm-text-muted);\n  font-size: 0.82rem;\n  font-weight: 700;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.lm-filter-pill.is-active[_ngcontent-%COMP%] {\n  background: var(--%NS%lm-ink);\n  border-color: var(--%NS%lm-ink);\n  color: #fff;\n}\n.state-label[_ngcontent-%COMP%] {\n  margin: 10px 0 0;\n}\n.empty-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  color: var(--%NS%lm-ink);\n  font-size: 1.18rem;\n}\n.empty-copy[_ngcontent-%COMP%] {\n  margin: 0 auto 16px;\n  max-width: 300px;\n}\n.tx-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n.tx-card[_ngcontent-%COMP%] {\n  padding: 14px;\n  display: flex;\n  gap: 12px;\n  align-items: flex-start;\n}\n.tx-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: var(--%NS%lm-surface-muted);\n  color: var(--%NS%lm-primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  font-size: 1.2rem;\n}\n.tx-icon.is-points[_ngcontent-%COMP%] {\n  background: var(--%NS%lm-accent-wash);\n  color: var(--%NS%lm-accent);\n}\n.tx-body[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n}\n.tx-top[_ngcontent-%COMP%], \n.tx-mid[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.tx-mid[_ngcontent-%COMP%] {\n  margin-top: 5px;\n  align-items: center;\n}\n.tx-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.96rem;\n  font-weight: 700;\n}\n.tx-time[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--%NS%lm-text-muted);\n}\n.tx-amount[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 0.9rem;\n  white-space: nowrap;\n}\n.tx-meta[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 0.76rem;\n  color: var(--%NS%lm-text-muted);\n  word-break: break-word;\n}\n.next-btn[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=transactions.page.css.map */"] });
var TransactionsPage = _TransactionsPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionsPage, [{
    type: Component,
    args: [{ selector: "app-transactions", standalone: false, template: `<ion-content>
  @if (customer()) {
    <ion-refresher slot="fixed" (ionRefresh)="refreshTransactions($event)">
      <ion-refresher-content></ion-refresher-content>
    </ion-refresher>
  }

  <div class="page-wrap">
    @if (!customer()) {
      <section class="lm-card lm-empty-state">
        <div class="lm-empty-icon">
          <ion-icon name="person-outline" aria-hidden="true"></ion-icon>
        </div>
        <h2 class="empty-title">No customer selected</h2>
        <p class="empty-copy">
          Scan a customer QR code or look up a phone number to review past sales and points.
        </p>
        <button type="button" class="lm-btn-primary" (click)="goToFind()">Find customer</button>
      </section>
    } @else {
      <div class="lm-filter-bar" role="group" aria-label="Filter transactions">
        <button
          type="button"
          class="lm-filter-pill lm-tabular"
          [class.is-active]="activeFilter() === 'all'"
          [attr.aria-pressed]="activeFilter() === 'all'"
          (click)="setFilter('all')"
        >
          All ({{ transactions().length }})
        </button>
        <button
          type="button"
          class="lm-filter-pill lm-tabular"
          [class.is-active]="activeFilter() === 'sale'"
          [attr.aria-pressed]="activeFilter() === 'sale'"
          (click)="setFilter('sale')"
        >
          Sales ({{ saleCount() }})
        </button>
        <button
          type="button"
          class="lm-filter-pill lm-tabular"
          [class.is-active]="activeFilter() === 'points'"
          [attr.aria-pressed]="activeFilter() === 'points'"
          (click)="setFilter('points')"
        >
          Points ({{ pointCount() }})
        </button>
      </div>

      @if (loading()) {
        <section class="lm-card lm-empty-state" aria-live="polite">
          <ion-spinner name="crescent" color="primary" aria-hidden="true"></ion-spinner>
          <p class="state-label">Loading transactions...</p>
        </section>
      } @else if (loadError()) {
        <section class="lm-card lm-empty-state" role="alert">
          <div class="lm-empty-icon">
            <ion-icon name="alert-circle-outline" aria-hidden="true"></ion-icon>
          </div>
          <h2 class="empty-title">Could not load transactions</h2>
          <p class="empty-copy">{{ loadError() }}</p>
          <button type="button" class="lm-btn-secondary" (click)="retryLoad()">Retry</button>
        </section>
      } @else if (transactions().length === 0) {
        <section class="lm-card lm-empty-state">
          <div class="lm-empty-icon">
            <ion-icon name="receipt-outline" aria-hidden="true"></ion-icon>
          </div>
          <h2 class="empty-title">No transactions yet</h2>
          <p class="empty-copy">Sales and point records for this customer will appear here.</p>
        </section>
      } @else if (filteredTransactions().length === 0) {
        <section class="lm-card lm-empty-state">
          <div class="lm-empty-icon">
            <ion-icon
              [name]="activeFilter() === 'sale' ? 'receipt-outline' : 'sparkles-outline'"
              aria-hidden="true"
            ></ion-icon>
          </div>
          <h2 class="empty-title">
            {{ activeFilter() === 'sale' ? 'No sales yet' : 'No point records yet' }}
          </h2>
          <button type="button" class="lm-btn-secondary" (click)="setFilter('all')">
            Show all
          </button>
        </section>
      } @else {
        <div class="tx-list">
          @for (item of filteredTransactions(); track item.id + '-' + item.type) {
            <article class="lm-card tx-card">
              <div class="tx-icon" [class.is-points]="item.type === 'points'">
                <ion-icon
                  [name]="item.type === 'sale' ? 'receipt-outline' : 'sparkles-outline'"
                  aria-hidden="true"
                ></ion-icon>
              </div>

              <div class="tx-body">
                <div class="tx-top">
                  <h3 class="tx-desc">{{ item.description }}</h3>
                  @if (item.points !== null) {
                    <span [ngClass]="pointsBadgeClass(item.points)">
                      {{ formatPoints(item.points) }}
                    </span>
                  }
                </div>

                <div class="tx-mid">
                  <span class="tx-time lm-tabular">{{ formatTimestamp(item.timestamp) }}</span>
                  @if (item.type === 'sale' && item.amount !== null) {
                    <span class="tx-amount lm-tabular">{{ formatAmount(item.amount) }}</span>
                  }
                </div>

                @if (item.referenceNumber || item.staffName) {
                  <p class="tx-meta lm-tabular">
                    @if (item.referenceNumber) {
                      <span>Ref: {{ item.referenceNumber }}</span>
                    }
                    @if (item.referenceNumber && item.staffName) {
                      <span> \xB7 </span>
                    }
                    @if (item.staffName) {
                      <span>Staff: {{ item.staffName }}</span>
                    }
                  </p>
                }
              </div>
            </article>
          }
        </div>
      }

      <button type="button" class="lm-btn-primary next-btn" (click)="nextCustomer()">
        Next customer
      </button>
    }
  </div>
</ion-content>
`, styles: ["/* src/app/pages/transactions/transactions.page.scss */\n.page-wrap {\n  max-width: 560px;\n  margin: 0 auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.lm-filter-bar {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n.lm-filter-pill {\n  min-height: 44px;\n  padding: 7px 8px;\n  border-radius: 10px;\n  border: 1px solid var(--lm-border);\n  background: var(--lm-surface);\n  color: var(--lm-text-muted);\n  font-size: 0.82rem;\n  font-weight: 700;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.lm-filter-pill.is-active {\n  background: var(--lm-ink);\n  border-color: var(--lm-ink);\n  color: #fff;\n}\n.state-label {\n  margin: 10px 0 0;\n}\n.empty-title {\n  margin: 0 0 6px;\n  color: var(--lm-ink);\n  font-size: 1.18rem;\n}\n.empty-copy {\n  margin: 0 auto 16px;\n  max-width: 300px;\n}\n.tx-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n.tx-card {\n  padding: 14px;\n  display: flex;\n  gap: 12px;\n  align-items: flex-start;\n}\n.tx-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: var(--lm-surface-muted);\n  color: var(--lm-primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  font-size: 1.2rem;\n}\n.tx-icon.is-points {\n  background: var(--lm-accent-wash);\n  color: var(--lm-accent);\n}\n.tx-body {\n  min-width: 0;\n  flex: 1;\n}\n.tx-top,\n.tx-mid {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.tx-mid {\n  margin-top: 5px;\n  align-items: center;\n}\n.tx-desc {\n  margin: 0;\n  font-size: 0.96rem;\n  font-weight: 700;\n}\n.tx-time {\n  font-size: 0.8rem;\n  color: var(--lm-text-muted);\n}\n.tx-amount {\n  font-weight: 700;\n  font-size: 0.9rem;\n  white-space: nowrap;\n}\n.tx-meta {\n  margin: 6px 0 0;\n  font-size: 0.76rem;\n  color: var(--lm-text-muted);\n  word-break: break-word;\n}\n.next-btn {\n  width: 100%;\n}\n/*# sourceMappingURL=transactions.page.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TransactionsPage, { className: "TransactionsPage", filePath: "pos/src/app/pages/transactions/transactions.page.ts", lineNumber: 33 });
})();

// src/app/pages/transactions/transactions-routing.module.ts
var routes = [
  {
    path: "",
    component: TransactionsPage
  }
];
var _TransactionsPageRoutingModule = class _TransactionsPageRoutingModule {
};
_TransactionsPageRoutingModule.\u0275fac = function TransactionsPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TransactionsPageRoutingModule)();
};
_TransactionsPageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TransactionsPageRoutingModule });
_TransactionsPageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var TransactionsPageRoutingModule = _TransactionsPageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionsPageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/pages/transactions/transactions.module.ts
var _TransactionsPageModule = class _TransactionsPageModule {
};
_TransactionsPageModule.\u0275fac = function TransactionsPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TransactionsPageModule)();
};
_TransactionsPageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TransactionsPageModule });
_TransactionsPageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, IonicModule, TransactionsPageRoutingModule] });
var TransactionsPageModule = _TransactionsPageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionsPageModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, IonicModule, TransactionsPageRoutingModule],
      declarations: [TransactionsPage]
    }]
  }], null, null);
})();
export {
  TransactionsPageModule
};
//# debugId=c2fa8044-5ab4-5b10-b2b9-9e33508f2d9d
//# sourceMappingURL=transactions.module-SVOSVSZI.js.map
