import {
  LoyaltyApiService
} from "./chunk-EHLRP6KI.js";
import {
  alertCircleOutline,
  calendarOutline,
  checkmarkCircleOutline,
  giftOutline,
  personOutline,
  ticketOutline
} from "./chunk-PBBPNKFQ.js";
import {
  addIcons
} from "./chunk-4J3H47RE.js";
import {
  isVoucherExpired,
  parseApiDate
} from "./chunk-MNW2R74O.js";
import {
  AlertController,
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
  ToastController,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-NTFRDR5S.js";

// src/app/pages/vouchers/vouchers.page.ts
function _forTrack0($index, $item) {
  return this.voucherKey($item);
}
function VouchersPage_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-refresher", 3);
    \u0275\u0275listener("ionRefresh", function VouchersPage_Conditional_1_Template_ion_refresher_ionRefresh_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.refreshVouchers($event));
    });
    \u0275\u0275element(1, "ion-refresher-content");
    \u0275\u0275elementEnd();
  }
}
function VouchersPage_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4, "No customer selected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6, " Scan a customer QR code or search by phone number to view and give vouchers. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 8);
    \u0275\u0275listener("click", function VouchersPage_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToFind());
    });
    \u0275\u0275text(8, "Find customer");
    \u0275\u0275elementEnd()();
  }
}
function VouchersPage_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "ion-icon", 14);
    \u0275\u0275elementStart(2, "span", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.successMessage());
  }
}
function VouchersPage_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "ion-icon", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.actionError());
  }
}
function VouchersPage_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11);
    \u0275\u0275element(1, "ion-spinner", 17);
    \u0275\u0275elementStart(2, "p", 18);
    \u0275\u0275text(3, "Loading vouchers...");
    \u0275\u0275elementEnd()();
  }
}
function VouchersPage_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 12)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4, "Could not load vouchers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 20);
    \u0275\u0275listener("click", function VouchersPage_Conditional_4_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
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
function VouchersPage_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 4);
    \u0275\u0275element(2, "ion-icon", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 6);
    \u0275\u0275text(4, "No vouchers yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6, "This customer has no vouchers or rewards available right now.");
    \u0275\u0275elementEnd()();
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 38);
    \u0275\u0275listener("error", function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_3_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r6);
      const voucher_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.markImageFailed(voucher_r7));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const voucher_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", voucher_r7.imageUrl)("alt", voucher_r7.name);
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ion-icon", 27);
  }
  if (rf & 2) {
    const voucher_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("name", ctx_r1.isReward(voucher_r7) ? "gift-outline" : "ticket-outline");
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const voucher_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", voucher_r7.point, " pts");
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " \xB7 ");
    \u0275\u0275elementEnd();
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275conditionalCreate(1, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_17_Conditional_1_Template, 2, 1, "span", 39);
    \u0275\u0275conditionalCreate(2, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_17_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const voucher_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(voucher_r7.point > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(voucher_r7.point > 0 && (voucher_r7.shortTitle || voucher_r7.description) ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(voucher_r7.shortTitle || voucher_r7.description);
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ion-spinner", 40);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Recording...");
    \u0275\u0275elementEnd();
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Expired");
    \u0275\u0275elementEnd();
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Give voucher");
    \u0275\u0275elementEnd();
  }
}
function VouchersPage_Conditional_4_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 23)(1, "div", 24)(2, "div", 25);
    \u0275\u0275conditionalCreate(3, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_3_Template, 1, 2, "img", 26)(4, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_4_Template, 1, 1, "ion-icon", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 28)(6, "h3", 29);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 30)(9, "span", 31);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 32);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 33);
    \u0275\u0275element(14, "ion-icon", 34);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_17_Template, 5, 3, "p", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 36)(19, "button", 37);
    \u0275\u0275listener("click", function VouchersPage_Conditional_4_Conditional_5_For_2_Template_button_click_19_listener() {
      const voucher_r7 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.confirmGiveVoucher(voucher_r7));
    });
    \u0275\u0275conditionalCreate(20, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_20_Template, 3, 0)(21, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_21_Template, 2, 0, "span")(22, VouchersPage_Conditional_4_Conditional_5_For_2_Conditional_22_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const voucher_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const expired_r8 = ctx_r1.isExpired(voucher_r7);
    const busy_r9 = ctx_r1.redeemingKey() === ctx_r1.voucherKey(voucher_r7);
    \u0275\u0275classProp("is-expired", expired_r8);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-reward", ctx_r1.isReward(voucher_r7));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasThumbnail(voucher_r7) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(voucher_r7.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(voucher_r7.type || "Voucher");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.statusClass(voucher_r7));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.statusLabel(voucher_r7), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Expires ", ctx_r1.formatExpiry(voucher_r7.expireDate));
    \u0275\u0275advance();
    \u0275\u0275conditional(voucher_r7.point > 0 || voucher_r7.shortTitle || voucher_r7.description ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-active-action", !expired_r8);
    \u0275\u0275property("disabled", expired_r8 || ctx_r1.redeemingKey() !== null);
    \u0275\u0275attribute("aria-disabled", expired_r8 ? "true" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(busy_r9 ? 20 : expired_r8 ? 21 : 22);
  }
}
function VouchersPage_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, VouchersPage_Conditional_4_Conditional_5_For_2_Template, 23, 16, "article", 22, _forTrack0, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.vouchers());
  }
}
function VouchersPage_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, VouchersPage_Conditional_4_Conditional_0_Template, 4, 1, "div", 9);
    \u0275\u0275conditionalCreate(1, VouchersPage_Conditional_4_Conditional_1_Template, 4, 1, "div", 10);
    \u0275\u0275conditionalCreate(2, VouchersPage_Conditional_4_Conditional_2_Template, 4, 0, "section", 11)(3, VouchersPage_Conditional_4_Conditional_3_Template, 9, 1, "section", 12)(4, VouchersPage_Conditional_4_Conditional_4_Template, 7, 0, "section", 2)(5, VouchersPage_Conditional_4_Conditional_5_Template, 3, 0, "div", 13);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.successMessage() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.actionError() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 2 : ctx_r1.loadError() ? 3 : ctx_r1.vouchers().length === 0 ? 4 : 5);
  }
}
var DATE_FORMAT = new Intl.DateTimeFormat("en-MY", {
  day: "numeric",
  month: "short",
  year: "numeric"
});
var _VouchersPage = class _VouchersPage {
  constructor() {
    this.posState = inject(PosStateService);
    this.loyaltyApi = inject(LoyaltyApiService);
    this.router = inject(Router);
    this.alertCtrl = inject(AlertController);
    this.toastCtrl = inject(ToastController);
    this.lastCustomerPhone = "";
    this.loadRequestId = 0;
    this.customer = signal(
      this.posState.selectedCustomer,
      ...ngDevMode ? [{ debugName: "customer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.vouchers = signal(
      [],
      ...ngDevMode ? [{ debugName: "vouchers" }] : (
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
    this.actionError = signal(
      "",
      ...ngDevMode ? [{ debugName: "actionError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.successMessage = signal(
      "",
      ...ngDevMode ? [{ debugName: "successMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.redeemingKey = signal(
      null,
      ...ngDevMode ? [{ debugName: "redeemingKey" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.failedImages = signal(
      {},
      ...ngDevMode ? [{ debugName: "failedImages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    addIcons({
      alertCircleOutline,
      calendarOutline,
      checkmarkCircleOutline,
      giftOutline,
      personOutline,
      ticketOutline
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
      this.loadVouchers(active.phoneNumber, this.vouchers().length === 0);
    }
  }
  ngOnDestroy() {
    this.customerSub.unsubscribe();
  }
  refreshVouchers(event) {
    const active = this.customer();
    if (!active) {
      void event.target.complete();
      return;
    }
    this.loadVouchers(active.phoneNumber, false, () => void event.target.complete());
  }
  retryLoad() {
    const active = this.customer();
    if (active) {
      this.loadVouchers(active.phoneNumber, true);
    }
  }
  voucherKey(voucher) {
    return `${voucher.rewardId || "item"}-${voucher.id}`;
  }
  isReward(voucher) {
    return voucher.type.trim().toLowerCase() === "reward";
  }
  isExpired(voucher) {
    return voucher.isExpired || isVoucherExpired(voucher.expireDate, voucher.status);
  }
  statusLabel(voucher) {
    if (this.isExpired(voucher)) {
      return "Expired";
    }
    return voucher.status.trim() || "Active";
  }
  statusClass(voucher) {
    if (this.isExpired(voucher)) {
      return "lm-status-expired";
    }
    const normalized = voucher.status.trim().toLowerCase();
    if (!normalized || normalized === "active" || normalized === "available" || normalized === "valid") {
      return "lm-status-active";
    }
    return "lm-status-other";
  }
  formatExpiry(expireDate) {
    const parsed = parseApiDate(expireDate);
    if (!parsed) {
      return expireDate.trim() || "No expiry date";
    }
    return DATE_FORMAT.format(parsed);
  }
  markImageFailed(voucher) {
    const key = this.voucherKey(voucher);
    if (this.failedImages()[key]) {
      return;
    }
    this.failedImages.set(__spreadProps(__spreadValues({}, this.failedImages()), { [key]: true }));
  }
  hasThumbnail(voucher) {
    return !!voucher.imageUrl && !this.failedImages()[this.voucherKey(voucher)];
  }
  async confirmGiveVoucher(voucher) {
    if (this.redeemingKey() !== null) {
      return;
    }
    const active = this.customer();
    if (!active) {
      this.actionError.set("Select a customer first.");
      return;
    }
    if (this.isExpired(voucher)) {
      this.actionError.set(`"${voucher.name}" has expired and cannot be given.`);
      return;
    }
    this.actionError.set("");
    const customerLabel = active.name || active.phoneNumber;
    const baseMessage = `Record "${voucher.name}" for ${customerLabel}?`;
    let alertEl;
    alertEl = await this.alertCtrl.create({
      header: "Give voucher",
      message: baseMessage,
      inputs: [
        {
          name: "staffName",
          type: "text",
          placeholder: "Staff name",
          value: this.posState.staffName,
          attributes: { autocomplete: "name" }
        },
        {
          name: "staffPassword",
          type: "password",
          placeholder: "Staff password",
          attributes: { autocomplete: "off" }
        }
      ],
      buttons: [
        { text: "Cancel", role: "cancel" },
        {
          text: "Confirm",
          handler: (data) => {
            const staffName = (data?.staffName ?? "").trim();
            const staffPassword = data?.staffPassword ?? "";
            if (!staffName || !staffPassword) {
              if (alertEl) {
                alertEl.message = `${baseMessage} Please enter both staff name and staff password.`;
              }
              return false;
            }
            this.submitRedemption(active.phoneNumber, voucher, staffName, staffPassword);
            return true;
          }
        }
      ]
    });
    await alertEl.present();
  }
  goToFind() {
    void this.router.navigateByUrl("/find");
  }
  submitRedemption(phoneNumber, voucher, staffName, staffPassword) {
    if (this.isExpired(voucher)) {
      this.actionError.set(`"${voucher.name}" has expired and cannot be given.`);
      return;
    }
    const key = this.voucherKey(voucher);
    this.redeemingKey.set(key);
    this.actionError.set("");
    this.successMessage.set("");
    this.loyaltyApi.redeemVoucher({
      rewardId: voucher.rewardId,
      phoneNumber,
      staffName,
      staffPassword,
      voucher
    }).pipe(finalize(() => this.redeemingKey.set(null))).subscribe({
      next: (result) => {
        this.posState.setStaffName(staffName);
        const message = `Voucher recorded \u2014 ${voucher.name} (Ref: ${result.referenceNumber}).`;
        this.successMessage.set(message);
        void this.presentToast(`Voucher recorded (Ref: ${result.referenceNumber})`, "success");
        this.loadVouchers(phoneNumber, false);
      },
      error: (err) => {
        const message = err instanceof Error && err.message ? err.message : "Unable to record voucher.";
        this.actionError.set(message);
      }
    });
  }
  loadVouchers(phoneNumber, showSpinner, onDone) {
    const requestId = ++this.loadRequestId;
    if (showSpinner) {
      this.loading.set(true);
    }
    this.loadError.set("");
    this.loyaltyApi.getVouchersByPhone(phoneNumber).pipe(finalize(() => {
      if (requestId === this.loadRequestId) {
        this.loading.set(false);
      }
      onDone?.();
    })).subscribe({
      next: (items) => {
        if (requestId === this.loadRequestId) {
          this.vouchers.set(items);
        }
      },
      error: (err) => {
        if (requestId === this.loadRequestId) {
          const message = err instanceof Error && err.message ? err.message : "Unable to load vouchers.";
          this.loadError.set(message);
        }
      }
    });
  }
  resetState() {
    this.loadRequestId++;
    this.vouchers.set([]);
    this.loading.set(false);
    this.loadError.set("");
    this.actionError.set("");
    this.successMessage.set("");
    this.redeemingKey.set(null);
    this.failedImages.set({});
  }
  async presentToast(message, color) {
    const toast = await this.toastCtrl.create({
      message,
      color,
      duration: 2800,
      position: "bottom"
    });
    await toast.present();
  }
};
_VouchersPage.\u0275fac = function VouchersPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VouchersPage)();
};
_VouchersPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VouchersPage, selectors: [["app-vouchers"]], standalone: false, decls: 5, vars: 2, consts: [["slot", "fixed"], [1, "page-wrap"], [1, "lm-card", "lm-empty-state"], ["slot", "fixed", 3, "ionRefresh"], [1, "lm-empty-icon"], ["name", "person-outline", "aria-hidden", "true"], [1, "empty-title"], [1, "empty-copy"], ["type", "button", 1, "lm-btn-primary", 3, "click"], ["role", "status", "aria-live", "polite", 1, "lm-alert-success"], ["role", "alert", 1, "lm-alert-danger"], ["aria-live", "polite", 1, "lm-card", "lm-empty-state"], ["role", "alert", 1, "lm-card", "lm-empty-state"], [1, "voucher-list"], ["name", "checkmark-circle-outline", "aria-hidden", "true", 1, "alert-icon"], [1, "lm-tabular"], ["name", "alert-circle-outline", "aria-hidden", "true", 1, "alert-icon"], ["name", "crescent", "color", "primary", "aria-hidden", "true"], [1, "state-label"], ["name", "alert-circle-outline", "aria-hidden", "true"], ["type", "button", 1, "lm-btn-secondary", 3, "click"], ["name", "ticket-outline", "aria-hidden", "true"], [1, "lm-card", "voucher-card", 3, "is-expired"], [1, "lm-card", "voucher-card"], [1, "voucher-main"], [1, "voucher-thumb"], ["loading", "lazy", 3, "src", "alt"], ["aria-hidden", "true", 3, "name"], [1, "voucher-body"], [1, "voucher-name"], [1, "pill-row"], [1, "type-pill"], [1, "lm-status-pill", 3, "ngClass"], [1, "voucher-meta", "lm-tabular"], ["name", "calendar-outline", "aria-hidden", "true"], [1, "voucher-desc"], [1, "voucher-actions"], ["type", "button", 1, "lm-btn-secondary", "action-btn", 3, "click", "disabled"], ["loading", "lazy", 3, "error", "src", "alt"], [1, "lm-reward-points", "lm-tabular"], ["name", "crescent", "aria-hidden", "true"]], template: function VouchersPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-content");
    \u0275\u0275conditionalCreate(1, VouchersPage_Conditional_1_Template, 2, 0, "ion-refresher", 0);
    \u0275\u0275elementStart(2, "div", 1);
    \u0275\u0275conditionalCreate(3, VouchersPage_Conditional_3_Template, 9, 0, "section", 2)(4, VouchersPage_Conditional_4_Template, 6, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.customer() ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.customer() ? 3 : 4);
  }
}, dependencies: [NgClass, IonContent, IonIcon, IonRefresher, IonRefresherContent, IonSpinner], styles: ["\n.page-wrap[_ngcontent-%COMP%] {\n  max-width: 560px;\n  margin: 0 auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.alert-icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.state-label[_ngcontent-%COMP%] {\n  margin: 10px 0 0;\n}\n.empty-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  color: var(--%NS%lm-ink);\n  font-size: 1.18rem;\n}\n.empty-copy[_ngcontent-%COMP%] {\n  margin: 0 auto 16px;\n  max-width: 300px;\n}\n.voucher-list[_ngcontent-%COMP%], \n.voucher-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.voucher-card[_ngcontent-%COMP%] {\n  padding: 15px;\n}\n.voucher-card.is-expired[_ngcontent-%COMP%] {\n  background: var(--%NS%lm-surface-muted);\n  opacity: 0.72;\n}\n.voucher-main[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n}\n.voucher-thumb[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 12px;\n  background: var(--%NS%lm-surface-muted);\n  color: var(--%NS%lm-primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  font-size: 1.55rem;\n}\n.voucher-thumb.is-reward[_ngcontent-%COMP%] {\n  background: var(--%NS%lm-accent-wash);\n  color: var(--%NS%lm-accent);\n}\n.voucher-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.voucher-body[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n}\n.voucher-name[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.pill-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 7px;\n}\n.type-pill[_ngcontent-%COMP%] {\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 0.74rem;\n  font-weight: 700;\n  background: var(--%NS%lm-surface-muted);\n}\n.voucher-meta[_ngcontent-%COMP%], \n.voucher-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.82rem;\n  color: var(--%NS%lm-text-muted);\n}\n.voucher-meta[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n.voucher-desc[_ngcontent-%COMP%] {\n  margin-top: 6px;\n}\n.voucher-actions[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%lm-border);\n  padding-top: 12px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.action-btn.is-active-action[_ngcontent-%COMP%] {\n  border-color: var(--%NS%lm-primary);\n  color: var(--%NS%lm-primary);\n}\n.action-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=vouchers.page.css.map */"] });
var VouchersPage = _VouchersPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VouchersPage, [{
    type: Component,
    args: [{ selector: "app-vouchers", standalone: false, template: `<ion-content>
  @if (customer()) {
    <ion-refresher slot="fixed" (ionRefresh)="refreshVouchers($event)">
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
          Scan a customer QR code or search by phone number to view and give vouchers.
        </p>
        <button type="button" class="lm-btn-primary" (click)="goToFind()">Find customer</button>
      </section>
    } @else {
      @if (successMessage()) {
        <div class="lm-alert-success" role="status" aria-live="polite">
          <ion-icon name="checkmark-circle-outline" class="alert-icon" aria-hidden="true"></ion-icon>
          <span class="lm-tabular">{{ successMessage() }}</span>
        </div>
      }

      @if (actionError()) {
        <div class="lm-alert-danger" role="alert">
          <ion-icon name="alert-circle-outline" class="alert-icon" aria-hidden="true"></ion-icon>
          <span>{{ actionError() }}</span>
        </div>
      }

      @if (loading()) {
        <section class="lm-card lm-empty-state" aria-live="polite">
          <ion-spinner name="crescent" color="primary" aria-hidden="true"></ion-spinner>
          <p class="state-label">Loading vouchers...</p>
        </section>
      } @else if (loadError()) {
        <section class="lm-card lm-empty-state" role="alert">
          <div class="lm-empty-icon">
            <ion-icon name="alert-circle-outline" aria-hidden="true"></ion-icon>
          </div>
          <h2 class="empty-title">Could not load vouchers</h2>
          <p class="empty-copy">{{ loadError() }}</p>
          <button type="button" class="lm-btn-secondary" (click)="retryLoad()">Retry</button>
        </section>
      } @else if (vouchers().length === 0) {
        <section class="lm-card lm-empty-state">
          <div class="lm-empty-icon">
            <ion-icon name="ticket-outline" aria-hidden="true"></ion-icon>
          </div>
          <h2 class="empty-title">No vouchers yet</h2>
          <p class="empty-copy">This customer has no vouchers or rewards available right now.</p>
        </section>
      } @else {
        <div class="voucher-list">
          @for (voucher of vouchers(); track voucherKey(voucher)) {
            @let expired = isExpired(voucher);
            @let busy = redeemingKey() === voucherKey(voucher);

            <article class="lm-card voucher-card" [class.is-expired]="expired">
              <div class="voucher-main">
                <div class="voucher-thumb" [class.is-reward]="isReward(voucher)">
                  @if (hasThumbnail(voucher)) {
                    <img
                      [src]="voucher.imageUrl"
                      [alt]="voucher.name"
                      loading="lazy"
                      (error)="markImageFailed(voucher)"
                    />
                  } @else {
                    <ion-icon
                      [name]="isReward(voucher) ? 'gift-outline' : 'ticket-outline'"
                      aria-hidden="true"
                    ></ion-icon>
                  }
                </div>

                <div class="voucher-body">
                  <h3 class="voucher-name">{{ voucher.name }}</h3>
                  <div class="pill-row">
                    <span class="type-pill">{{ voucher.type || 'Voucher' }}</span>
                    <span class="lm-status-pill" [ngClass]="statusClass(voucher)">
                      {{ statusLabel(voucher) }}
                    </span>
                  </div>
                  <p class="voucher-meta lm-tabular">
                    <ion-icon name="calendar-outline" aria-hidden="true"></ion-icon>
                    <span>Expires {{ formatExpiry(voucher.expireDate) }}</span>
                  </p>
                  @if (voucher.point > 0 || voucher.shortTitle || voucher.description) {
                    <p class="voucher-desc">
                      @if (voucher.point > 0) {
                        <span class="lm-reward-points lm-tabular">{{ voucher.point }} pts</span>
                      }
                      @if (voucher.point > 0 && (voucher.shortTitle || voucher.description)) {
                        <span> \xB7 </span>
                      }
                      <span>{{ voucher.shortTitle || voucher.description }}</span>
                    </p>
                  }
                </div>
              </div>

              <div class="voucher-actions">
                <button
                  type="button"
                  class="lm-btn-secondary action-btn"
                  [class.is-active-action]="!expired"
                  [disabled]="expired || redeemingKey() !== null"
                  [attr.aria-disabled]="expired ? 'true' : null"
                  (click)="confirmGiveVoucher(voucher)"
                >
                  @if (busy) {
                    <ion-spinner name="crescent" aria-hidden="true"></ion-spinner>
                    <span>Recording...</span>
                  } @else if (expired) {
                    <span>Expired</span>
                  } @else {
                    <span>Give voucher</span>
                  }
                </button>
              </div>
            </article>
          }
        </div>
      }
    }
  </div>
</ion-content>
`, styles: ["/* src/app/pages/vouchers/vouchers.page.scss */\n.page-wrap {\n  max-width: 560px;\n  margin: 0 auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.alert-icon {\n  font-size: 1.2rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.state-label {\n  margin: 10px 0 0;\n}\n.empty-title {\n  margin: 0 0 6px;\n  color: var(--lm-ink);\n  font-size: 1.18rem;\n}\n.empty-copy {\n  margin: 0 auto 16px;\n  max-width: 300px;\n}\n.voucher-list,\n.voucher-card {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.voucher-card {\n  padding: 15px;\n}\n.voucher-card.is-expired {\n  background: var(--lm-surface-muted);\n  opacity: 0.72;\n}\n.voucher-main {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n}\n.voucher-thumb {\n  width: 56px;\n  height: 56px;\n  border-radius: 12px;\n  background: var(--lm-surface-muted);\n  color: var(--lm-primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  font-size: 1.55rem;\n}\n.voucher-thumb.is-reward {\n  background: var(--lm-accent-wash);\n  color: var(--lm-accent);\n}\n.voucher-thumb img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.voucher-body {\n  min-width: 0;\n  flex: 1;\n}\n.voucher-name {\n  margin: 0 0 6px;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.pill-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 7px;\n}\n.type-pill {\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 0.74rem;\n  font-weight: 700;\n  background: var(--lm-surface-muted);\n}\n.voucher-meta,\n.voucher-desc {\n  margin: 0;\n  font-size: 0.82rem;\n  color: var(--lm-text-muted);\n}\n.voucher-meta {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n.voucher-desc {\n  margin-top: 6px;\n}\n.voucher-actions {\n  border-top: 1px solid var(--lm-border);\n  padding-top: 12px;\n}\n.action-btn {\n  width: 100%;\n}\n.action-btn.is-active-action {\n  border-color: var(--lm-primary);\n  color: var(--lm-primary);\n}\n.action-btn:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=vouchers.page.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VouchersPage, { className: "VouchersPage", filePath: "pos/src/app/pages/vouchers/vouchers.page.ts", lineNumber: 31 });
})();

// src/app/pages/vouchers/vouchers-routing.module.ts
var routes = [
  {
    path: "",
    component: VouchersPage
  }
];
var _VouchersPageRoutingModule = class _VouchersPageRoutingModule {
};
_VouchersPageRoutingModule.\u0275fac = function VouchersPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VouchersPageRoutingModule)();
};
_VouchersPageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _VouchersPageRoutingModule });
_VouchersPageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var VouchersPageRoutingModule = _VouchersPageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VouchersPageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/pages/vouchers/vouchers.module.ts
var _VouchersPageModule = class _VouchersPageModule {
};
_VouchersPageModule.\u0275fac = function VouchersPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VouchersPageModule)();
};
_VouchersPageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _VouchersPageModule });
_VouchersPageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, IonicModule, VouchersPageRoutingModule] });
var VouchersPageModule = _VouchersPageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VouchersPageModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, IonicModule, VouchersPageRoutingModule],
      declarations: [VouchersPage]
    }]
  }], null, null);
})();
export {
  VouchersPageModule
};
//# debugId=072f2b71-6f97-5490-8555-5fd00584fcf1
//# sourceMappingURL=vouchers.module-WJ35LWGB.js.map
