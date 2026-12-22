import {
  LoyaltyApiService
} from "./chunk-EHLRP6KI.js";
import {
  alertCircleOutline,
  checkmarkCircleOutline,
  personOutline,
  pricetagOutline,
  receiptOutline,
  starOutline
} from "./chunk-PBBPNKFQ.js";
import {
  addIcons
} from "./chunk-4J3H47RE.js";
import {
  calculatePoints
} from "./chunk-MNW2R74O.js";
import {
  CommonModule,
  Component,
  FormsModule,
  IonContent,
  IonIcon,
  IonSpinner,
  IonicModule,
  NgControlStatusGroup,
  NgForm,
  NgModule,
  PosStateService,
  Router,
  RouterModule,
  ToastController,
  computed,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵNgNoValidate,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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

// src/app/pages/sale/sale.page.ts
function SalePage_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 1)(1, "div", 2);
    \u0275\u0275element(2, "ion-icon", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 4);
    \u0275\u0275text(4, "No customer selected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 5);
    \u0275\u0275text(6, " Scan a customer QR code or look up a phone number to record a sale and add points. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 6);
    \u0275\u0275listener("click", function SalePage_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToFind());
    });
    \u0275\u0275text(8, "Find customer");
    \u0275\u0275elementEnd()();
  }
}
function SalePage_Conditional_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 18);
    \u0275\u0275element(1, "ion-icon", 34);
    \u0275\u0275elementStart(2, "div", 35)(3, "strong", 36);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 38)(8, "button", 39);
    \u0275\u0275listener("click", function SalePage_Conditional_3_Conditional_18_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToVouchers());
    });
    \u0275\u0275element(9, "ion-icon", 40);
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "Vouchers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 39);
    \u0275\u0275listener("click", function SalePage_Conditional_3_Conditional_18_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToTransactions());
    });
    \u0275\u0275element(13, "ion-icon", 41);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "History");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.successHeadline());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.successDetail());
  }
}
function SalePage_Conditional_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "ion-icon", 42);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function SalePage_Conditional_3_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.amountError());
  }
}
function SalePage_Conditional_3_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.staffError());
  }
}
function SalePage_Conditional_3_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ion-spinner", 43);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Recording sale...");
    \u0275\u0275elementEnd();
  }
}
function SalePage_Conditional_3_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Confirm");
    \u0275\u0275elementEnd();
  }
}
function SalePage_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 7)(1, "div", 8)(2, "span", 9);
    \u0275\u0275element(3, "ion-icon", 10);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 11);
    \u0275\u0275text(7, "Current points balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 12);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 13);
    \u0275\u0275text(11, "pts");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(12, "div", 14);
    \u0275\u0275elementStart(13, "div", 15)(14, "span", 16);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 17);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(18, SalePage_Conditional_3_Conditional_18_Template, 16, 2, "section", 18);
    \u0275\u0275conditionalCreate(19, SalePage_Conditional_3_Conditional_19_Template, 4, 1, "div", 19);
    \u0275\u0275elementStart(20, "form", 20);
    \u0275\u0275listener("ngSubmit", function SalePage_Conditional_3_Template_form_ngSubmit_20_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitSale());
    });
    \u0275\u0275elementStart(21, "div", 21)(22, "label", 22);
    \u0275\u0275text(23, "Amount (RM)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 23);
    \u0275\u0275listener("input", function SalePage_Conditional_3_Template_input_input_24_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAmountInput($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, SalePage_Conditional_3_Conditional_25_Template, 2, 1, "p", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 25)(27, "div")(28, "span", 26);
    \u0275\u0275text(29, "Points to earn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 27);
    \u0275\u0275text(31, "RM1 = 1 point (rounded down)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "span", 28);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 21)(35, "label", 29);
    \u0275\u0275text(36, "Staff name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 30);
    \u0275\u0275listener("input", function SalePage_Conditional_3_Template_input_input_37_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStaffNameInput($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 21)(39, "label", 31);
    \u0275\u0275text(40, "Staff password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 32);
    \u0275\u0275listener("input", function SalePage_Conditional_3_Template_input_input_41_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStaffPasswordInput($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(42, SalePage_Conditional_3_Conditional_42_Template, 2, 1, "p", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 33);
    \u0275\u0275conditionalCreate(44, SalePage_Conditional_3_Conditional_44_Template, 3, 0)(45, SalePage_Conditional_3_Conditional_45_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const activeCustomer_r5 = ctx_r1.customer();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(activeCustomer_r5.tier || "Member");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", activeCustomer_r5.point !== null ? activeCustomer_r5.point : "\u2014", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(activeCustomer_r5.name || "Customer");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activeCustomer_r5.phoneNumber);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.successResult() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("is-invalid", !!ctx_r1.amountError());
    \u0275\u0275property("disabled", ctx_r1.submitting())("value", ctx_r1.amountText());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.amountError() ? 25 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("+", ctx_r1.previewPoints(), " pts");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.submitting())("value", ctx_r1.staffName());
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.submitting())("value", ctx_r1.staffPassword());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.staffError() ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.submitting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.submitting() ? 44 : 45);
  }
}
var _SalePage = class _SalePage {
  constructor() {
    this.posState = inject(PosStateService);
    this.loyaltyApi = inject(LoyaltyApiService);
    this.router = inject(Router);
    this.toastCtrl = inject(ToastController);
    this.lastCustomerPhone = "";
    this.customer = signal(
      this.posState.selectedCustomer,
      ...ngDevMode ? [{ debugName: "customer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.amountText = signal(
      "",
      ...ngDevMode ? [{ debugName: "amountText" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.staffName = signal(
      this.posState.staffName,
      ...ngDevMode ? [{ debugName: "staffName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.staffPassword = signal(
      "",
      ...ngDevMode ? [{ debugName: "staffPassword" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitting = signal(
      false,
      ...ngDevMode ? [{ debugName: "submitting" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.amountError = signal(
      "",
      ...ngDevMode ? [{ debugName: "amountError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.staffError = signal(
      "",
      ...ngDevMode ? [{ debugName: "staffError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.errorMessage = signal(
      "",
      ...ngDevMode ? [{ debugName: "errorMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.successResult = signal(
      null,
      ...ngDevMode ? [{ debugName: "successResult" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.parsedAmount = computed(
      () => {
        const raw = this.amountText().trim();
        if (!raw) {
          return NaN;
        }
        return Number(raw);
      },
      ...ngDevMode ? [{ debugName: "parsedAmount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.previewPoints = computed(
      () => calculatePoints(this.parsedAmount()),
      ...ngDevMode ? [{ debugName: "previewPoints" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.successHeadline = computed(
      () => {
        const result = this.successResult();
        if (!result) {
          return "";
        }
        if (result.expectedPoints > 0) {
          return `${result.expectedPoints} points added \u2014 new balance: ${result.newTotalPoints} pts`;
        }
        return `Sale recorded (RM${result.amount.toFixed(2)}) \u2014 balance: ${result.newTotalPoints} pts`;
      },
      ...ngDevMode ? [{ debugName: "successHeadline" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.successDetail = computed(
      () => {
        const result = this.successResult();
        if (!result) {
          return "";
        }
        const base = `RM${result.amount.toFixed(2)} sale saved (Ref: ${result.referenceNumber}).`;
        if (result.expectedPoints === 0) {
          return `${base} Bills below RM1 earn 0 points.`;
        }
        if (result.usedAssignPoint && result.autoCreditedPoints > 0) {
          return `${base} ${result.autoCreditedPoints} pts credited with the sale and ${result.assignedPoints} pts added via point assignment.`;
        }
        if (result.usedAssignPoint) {
          return `${base} ${result.assignedPoints} pts added via point assignment.`;
        }
        return `${base} ${result.autoCreditedPoints} pts credited automatically with the sale.`;
      },
      ...ngDevMode ? [{ debugName: "successDetail" }] : (
        /* istanbul ignore next */
        []
      )
    );
    addIcons({
      alertCircleOutline,
      checkmarkCircleOutline,
      personOutline,
      pricetagOutline,
      receiptOutline,
      starOutline
    });
    this.lastCustomerPhone = this.posState.selectedCustomer?.phoneNumber ?? "";
    this.customerSub = this.posState.selectedCustomer$.subscribe((selected) => {
      const nextPhone = selected?.phoneNumber ?? "";
      if (nextPhone !== this.lastCustomerPhone) {
        this.lastCustomerPhone = nextPhone;
        this.resetFormAndFeedback(false);
      }
      this.customer.set(selected);
    });
  }
  ionViewWillEnter() {
    if (!this.staffName().trim() && this.posState.staffName) {
      this.staffName.set(this.posState.staffName);
    }
  }
  ngOnDestroy() {
    this.customerSub.unsubscribe();
  }
  onAmountInput(value) {
    this.amountText.set(value);
    if (this.amountError()) {
      this.amountError.set("");
    }
    if (this.errorMessage()) {
      this.errorMessage.set("");
    }
  }
  onStaffNameInput(value) {
    this.staffName.set(value);
    if (this.staffError()) {
      this.staffError.set("");
    }
  }
  onStaffPasswordInput(value) {
    this.staffPassword.set(value);
    if (this.staffError()) {
      this.staffError.set("");
    }
    if (this.errorMessage()) {
      this.errorMessage.set("");
    }
  }
  submitSale() {
    if (this.submitting()) {
      return;
    }
    const activeCustomer = this.customer();
    if (!activeCustomer) {
      this.errorMessage.set("Select a customer first.");
      return;
    }
    this.amountError.set("");
    this.staffError.set("");
    this.errorMessage.set("");
    const amount = this.parsedAmount();
    const normalizedAmount = Number.isFinite(amount) ? Math.round(amount * 100) / 100 : NaN;
    if (!Number.isFinite(normalizedAmount) || normalizedAmount < 0.01) {
      this.amountError.set("Enter a bill amount greater than RM0.00.");
      return;
    }
    const trimmedStaff = this.staffName().trim();
    const password = this.staffPassword();
    if (!trimmedStaff || !password) {
      this.staffError.set("Enter both staff name and staff password.");
      return;
    }
    this.submitting.set(true);
    this.successResult.set(null);
    this.loyaltyApi.recordCashSaleAndPoints({
      phoneNumber: activeCustomer.phoneNumber,
      amount: normalizedAmount,
      staffName: trimmedStaff,
      staffPassword: password
    }).pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: (result) => {
        this.posState.setStaffName(trimmedStaff);
        this.posState.updateSelectedCustomerPoints(result.newTotalPoints);
        this.successResult.set(result);
        this.amountText.set("");
        this.staffPassword.set("");
        void this.presentToast(result.expectedPoints > 0 ? `${result.expectedPoints} points added \u2014 new balance: ${result.newTotalPoints} pts` : `Sale recorded \u2014 balance: ${result.newTotalPoints} pts`, "success");
      },
      error: (err) => {
        const message = err instanceof Error && err.message ? err.message : "Unable to record sale and points.";
        this.errorMessage.set(message);
      }
    });
  }
  goToFind() {
    void this.router.navigateByUrl("/find");
  }
  goToVouchers() {
    void this.router.navigateByUrl("/member/vouchers");
  }
  goToTransactions() {
    void this.router.navigateByUrl("/member/transactions");
  }
  resetFormAndFeedback(clearAmount) {
    if (clearAmount) {
      this.amountText.set("");
    }
    this.staffPassword.set("");
    this.amountError.set("");
    this.staffError.set("");
    this.errorMessage.set("");
    this.successResult.set(null);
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
_SalePage.\u0275fac = function SalePage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SalePage)();
};
_SalePage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalePage, selectors: [["app-sale"]], standalone: false, decls: 4, vars: 1, consts: [[1, "sale-wrap"], [1, "lm-card", "lm-empty-state"], [1, "lm-empty-icon"], ["name", "person-outline", "aria-hidden", "true"], [1, "empty-title"], [1, "empty-copy"], ["type", "button", 1, "lm-btn-primary", 3, "click"], ["aria-label", "Customer points summary", 1, "lm-ticket-card"], [1, "lm-ticket-top"], [1, "lm-ticket-accent-badge"], ["name", "star-outline", "aria-hidden", "true"], [1, "ticket-caption"], [1, "lm-points-value", "lm-tabular"], [1, "lm-points-unit"], [1, "lm-ticket-divider"], [1, "lm-ticket-bottom"], [1, "ticket-name"], [1, "ticket-phone", "lm-tabular"], ["role", "status", "aria-live", "polite", 1, "lm-alert-success", "feedback-box"], ["role", "alert", 1, "lm-alert-danger"], ["novalidate", "", 1, "lm-card", "form-card", 3, "ngSubmit"], [1, "field-group"], ["for", "sale-amount", 1, "lm-label"], ["id", "sale-amount", "name", "amount", "type", "number", "inputmode", "decimal", "min", "0.01", "step", "0.01", "placeholder", "0.00", 1, "lm-input", "lm-tabular", 3, "input", "disabled", "value"], ["role", "alert", 1, "field-error"], ["aria-live", "polite", 1, "points-preview"], [1, "preview-label"], [1, "preview-hint"], [1, "preview-value", "lm-tabular"], ["for", "sale-staff-name", 1, "lm-label"], ["id", "sale-staff-name", "name", "staffName", "type", "text", "autocomplete", "name", "placeholder", "Enter staff name", 1, "lm-input", 3, "input", "disabled", "value"], ["for", "sale-staff-password", 1, "lm-label"], ["id", "sale-staff-password", "name", "staffPassword", "type", "password", "autocomplete", "off", "placeholder", "Enter staff password", 1, "lm-input", 3, "input", "disabled", "value"], ["type", "submit", 1, "lm-btn-primary", "submit-btn", 3, "disabled"], ["name", "checkmark-circle-outline", "aria-hidden", "true", 1, "alert-icon"], [1, "alert-body"], [1, "alert-title", "lm-tabular"], [1, "alert-detail"], [1, "shortcut-row"], ["type", "button", 1, "lm-btn-secondary", 3, "click"], ["name", "pricetag-outline", "aria-hidden", "true"], ["name", "receipt-outline", "aria-hidden", "true"], ["name", "alert-circle-outline", "aria-hidden", "true", 1, "alert-icon"], ["name", "crescent", "aria-hidden", "true"]], template: function SalePage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-content")(1, "div", 0);
    \u0275\u0275conditionalCreate(2, SalePage_Conditional_2_Template, 9, 0, "section", 1)(3, SalePage_Conditional_3_Template, 46, 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.customer() ? 2 : 3);
  }
}, dependencies: [\u0275NgNoValidate, NgControlStatusGroup, NgForm, IonContent, IonIcon, IonSpinner], styles: ['\n.sale-wrap[_ngcontent-%COMP%] {\n  max-width: 560px;\n  margin: 0 auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.ticket-caption[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  font-size: 0.82rem;\n  color: rgba(255, 255, 255, 0.74);\n}\n.ticket-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.ticket-phone[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.78);\n  font-size: 0.88rem;\n}\n.form-card[_ngcontent-%COMP%] {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.field-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.lm-input.is-invalid[_ngcontent-%COMP%] {\n  border-color: var(--%NS%lm-danger);\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  color: var(--%NS%lm-danger);\n  font-size: 0.84rem;\n}\n.points-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: var(--%NS%lm-accent-wash);\n  border: 1px solid #f2d3a0;\n}\n.preview-label[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 700;\n  font-size: 0.9rem;\n}\n.preview-hint[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.78rem;\n  color: var(--%NS%lm-text-muted);\n}\n.preview-value[_ngcontent-%COMP%] {\n  font: 800 1.35rem "Bricolage Grotesque", sans-serif;\n  color: #9a5d0a;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.alert-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.alert-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.alert-detail[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.84rem;\n  line-height: 1.4;\n}\n.shortcut-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 4px;\n}\n.empty-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  color: var(--%NS%lm-ink);\n  font-size: 1.2rem;\n}\n.empty-copy[_ngcontent-%COMP%] {\n  margin: 0 auto 18px;\n  max-width: 300px;\n  font-size: 0.92rem;\n}\n/*# sourceMappingURL=sale.page.css.map */'] });
var SalePage = _SalePage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalePage, [{
    type: Component,
    args: [{ selector: "app-sale", standalone: false, template: `<ion-content>
  <div class="sale-wrap">
    @if (!customer()) {
      <section class="lm-card lm-empty-state">
        <div class="lm-empty-icon">
          <ion-icon name="person-outline" aria-hidden="true"></ion-icon>
        </div>
        <h2 class="empty-title">No customer selected</h2>
        <p class="empty-copy">
          Scan a customer QR code or look up a phone number to record a sale and add points.
        </p>
        <button type="button" class="lm-btn-primary" (click)="goToFind()">Find customer</button>
      </section>
    } @else {
      @let activeCustomer = customer()!;

      <section class="lm-ticket-card" aria-label="Customer points summary">
        <div class="lm-ticket-top">
          <span class="lm-ticket-accent-badge">
            <ion-icon name="star-outline" aria-hidden="true"></ion-icon>
            <span>{{ activeCustomer.tier || 'Member' }}</span>
          </span>
          <p class="ticket-caption">Current points balance</p>
          <div class="lm-points-value lm-tabular">
            {{ activeCustomer.point !== null ? activeCustomer.point : '\u2014' }}
            <span class="lm-points-unit">pts</span>
          </div>
        </div>
        <div class="lm-ticket-divider"></div>
        <div class="lm-ticket-bottom">
          <span class="ticket-name">{{ activeCustomer.name || 'Customer' }}</span>
          <span class="ticket-phone lm-tabular">{{ activeCustomer.phoneNumber }}</span>
        </div>
      </section>

      @if (successResult()) {
        <section class="lm-alert-success feedback-box" role="status" aria-live="polite">
          <ion-icon name="checkmark-circle-outline" class="alert-icon" aria-hidden="true"></ion-icon>
          <div class="alert-body">
            <strong class="alert-title lm-tabular">{{ successHeadline() }}</strong>
            <p class="alert-detail">{{ successDetail() }}</p>
            <div class="shortcut-row">
              <button type="button" class="lm-btn-secondary" (click)="goToVouchers()">
                <ion-icon name="pricetag-outline" aria-hidden="true"></ion-icon>
                <span>Vouchers</span>
              </button>
              <button type="button" class="lm-btn-secondary" (click)="goToTransactions()">
                <ion-icon name="receipt-outline" aria-hidden="true"></ion-icon>
                <span>History</span>
              </button>
            </div>
          </div>
        </section>
      }

      @if (errorMessage()) {
        <div class="lm-alert-danger" role="alert">
          <ion-icon name="alert-circle-outline" class="alert-icon" aria-hidden="true"></ion-icon>
          <span>{{ errorMessage() }}</span>
        </div>
      }

      <form class="lm-card form-card" novalidate (ngSubmit)="submitSale()">
        <div class="field-group">
          <label class="lm-label" for="sale-amount">Amount (RM)</label>
          <input
            id="sale-amount"
            name="amount"
            type="number"
            inputmode="decimal"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            class="lm-input lm-tabular"
            [class.is-invalid]="!!amountError()"
            [disabled]="submitting()"
            [value]="amountText()"
            (input)="onAmountInput($any($event.target).value)"
          />
          @if (amountError()) {
            <p class="field-error" role="alert">{{ amountError() }}</p>
          }
        </div>

        <div class="points-preview" aria-live="polite">
          <div>
            <span class="preview-label">Points to earn</span>
            <span class="preview-hint">RM1 = 1 point (rounded down)</span>
          </div>
          <span class="preview-value lm-tabular">+{{ previewPoints() }} pts</span>
        </div>

        <div class="field-group">
          <label class="lm-label" for="sale-staff-name">Staff name</label>
          <input
            id="sale-staff-name"
            name="staffName"
            type="text"
            autocomplete="name"
            placeholder="Enter staff name"
            class="lm-input"
            [disabled]="submitting()"
            [value]="staffName()"
            (input)="onStaffNameInput($any($event.target).value)"
          />
        </div>

        <div class="field-group">
          <label class="lm-label" for="sale-staff-password">Staff password</label>
          <input
            id="sale-staff-password"
            name="staffPassword"
            type="password"
            autocomplete="off"
            placeholder="Enter staff password"
            class="lm-input"
            [disabled]="submitting()"
            [value]="staffPassword()"
            (input)="onStaffPasswordInput($any($event.target).value)"
          />
          @if (staffError()) {
            <p class="field-error" role="alert">{{ staffError() }}</p>
          }
        </div>

        <button type="submit" class="lm-btn-primary submit-btn" [disabled]="submitting()">
          @if (submitting()) {
            <ion-spinner name="crescent" aria-hidden="true"></ion-spinner>
            <span>Recording sale...</span>
          } @else {
            <span>Confirm</span>
          }
        </button>
      </form>
    }
  </div>
</ion-content>
`, styles: ['/* src/app/pages/sale/sale.page.scss */\n.sale-wrap {\n  max-width: 560px;\n  margin: 0 auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.ticket-caption {\n  margin: 12px 0 0;\n  font-size: 0.82rem;\n  color: rgba(255, 255, 255, 0.74);\n}\n.ticket-name {\n  font-weight: 600;\n}\n.ticket-phone {\n  color: rgba(255, 255, 255, 0.78);\n  font-size: 0.88rem;\n}\n.form-card {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.field-group {\n  display: flex;\n  flex-direction: column;\n}\n.lm-input.is-invalid {\n  border-color: var(--lm-danger);\n}\n.field-error {\n  margin: 6px 0 0;\n  color: var(--lm-danger);\n  font-size: 0.84rem;\n}\n.points-preview {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: var(--lm-accent-wash);\n  border: 1px solid #f2d3a0;\n}\n.preview-label {\n  display: block;\n  font-weight: 700;\n  font-size: 0.9rem;\n}\n.preview-hint {\n  display: block;\n  font-size: 0.78rem;\n  color: var(--lm-text-muted);\n}\n.preview-value {\n  font: 800 1.35rem "Bricolage Grotesque", sans-serif;\n  color: #9a5d0a;\n}\n.submit-btn {\n  width: 100%;\n}\n.alert-icon {\n  font-size: 1.25rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.alert-body {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.alert-detail {\n  margin: 0;\n  font-size: 0.84rem;\n  line-height: 1.4;\n}\n.shortcut-row {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 4px;\n}\n.empty-title {\n  margin: 0 0 6px;\n  color: var(--lm-ink);\n  font-size: 1.2rem;\n}\n.empty-copy {\n  margin: 0 auto 18px;\n  max-width: 300px;\n  font-size: 0.92rem;\n}\n/*# sourceMappingURL=sale.page.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalePage, { className: "SalePage", filePath: "pos/src/app/pages/sale/sale.page.ts", lineNumber: 25 });
})();

// src/app/pages/sale/sale-routing.module.ts
var routes = [
  {
    path: "",
    component: SalePage
  }
];
var _SalePageRoutingModule = class _SalePageRoutingModule {
};
_SalePageRoutingModule.\u0275fac = function SalePageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SalePageRoutingModule)();
};
_SalePageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _SalePageRoutingModule });
_SalePageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var SalePageRoutingModule = _SalePageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalePageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/pages/sale/sale.module.ts
var _SalePageModule = class _SalePageModule {
};
_SalePageModule.\u0275fac = function SalePageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SalePageModule)();
};
_SalePageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _SalePageModule });
_SalePageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, IonicModule, SalePageRoutingModule] });
var SalePageModule = _SalePageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalePageModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, FormsModule, IonicModule, SalePageRoutingModule],
      declarations: [SalePage]
    }]
  }], null, null);
})();
export {
  SalePageModule
};
//# debugId=5a243b01-49b4-5026-ba37-2e5190e0a8f7
//# sourceMappingURL=sale.module-FNSYZNOH.js.map
