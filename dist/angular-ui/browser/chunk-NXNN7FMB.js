import {
  SalesReturnService
} from "./chunk-AQFNUMZB.js";
import {
  getCaseHospitalName,
  getCaseLineProductName,
  getCaseLineVariantLabel,
  getCaseNo
} from "./chunk-KNBVO7HU.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  SalesCaseService
} from "./chunk-QEU27IGH.js";
import {
  DateInputComponent,
  DefaultValueAccessor,
  FormsModule,
  InputComponent,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor,
  SelectComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule,
  RotateCcw
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  __spreadProps,
  __spreadValues,
  computed,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/sales-return/sales-return-form/sales-return-form.component.ts
var _forTrack0 = ($index, $item) => $item.caseLineIndex;
function SalesReturnFormComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 4)(1, "div")(2, "h2", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 8);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 9)(8, "span", 10);
    \u0275\u0275text(9, "Credit amount (from API)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 11);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ret_r1 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Credit note ", ret_r1.creditNoteNo, " created ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Date: ", \u0275\u0275pipeBind1(6, 3, ret_r1.date), " \xB7 Stock returned to lot inventory. ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 5, ret_r1.creditAmount));
  }
}
function SalesReturnFormComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "app-select", 12);
    \u0275\u0275listener("valueChange", function SalesReturnFormComponent_Conditional_7_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCaseSelected($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r2.caseOptions())("value", ctx_r2.selectedCaseId());
  }
}
function SalesReturnFormComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1, "Loading case lines...");
    \u0275\u0275elementEnd();
  }
}
function SalesReturnFormComponent_Conditional_9_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 26);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 27);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 27);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 27);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 27);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 18)(17, "input", 28);
    \u0275\u0275listener("ngModelChange", function SalesReturnFormComponent_Conditional_9_For_28_Template_input_ngModelChange_17_listener($event) {
      const $index_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onQtyChange($index_r6, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 27);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.sizeLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.lotNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.soldQty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.returnedQty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.remainingQty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 11, row_r7.unitPrice));
    \u0275\u0275advance(3);
    \u0275\u0275property("max", row_r7.remainingQty)("disabled", row_r7.remainingQty === 0)("ngModel", row_r7.returnQty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 13, row_r7.returnQty * row_r7.unitPrice), " ");
  }
}
function SalesReturnFormComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "div", 13)(2, "app-date-input", 14);
    \u0275\u0275listener("valueChange", function SalesReturnFormComponent_Conditional_9_Template_app_date_input_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.returnDate = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-input", 15);
    \u0275\u0275listener("valueChange", function SalesReturnFormComponent_Conditional_9_Template_app_input_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reason = $event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 16)(5, "table", 17)(6, "thead")(7, "tr")(8, "th");
    \u0275\u0275text(9, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Lot number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 18);
    \u0275\u0275text(15, "Sold");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 18);
    \u0275\u0275text(17, "Returned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 18);
    \u0275\u0275text(19, "Remaining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 18);
    \u0275\u0275text(21, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th", 18);
    \u0275\u0275text(23, "Return qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th", 18);
    \u0275\u0275text(25, "Line credit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275repeaterCreate(27, SalesReturnFormComponent_Conditional_9_For_28_Template, 21, 15, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 19)(30, "div", 20)(31, "span", 21);
    \u0275\u0275text(32, "Estimated line subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 22);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 23)(37, "app-button", 24);
    \u0275\u0275listener("clicked", function SalesReturnFormComponent_Conditional_9_Template_app_button_clicked_37_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goBack());
    });
    \u0275\u0275text(38, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "app-button", 25);
    \u0275\u0275listener("clicked", function SalesReturnFormComponent_Conditional_9_Template_app_button_clicked_39_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275element(40, "lucide-icon", 3);
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r2.returnDate);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.reason);
    \u0275\u0275advance(24);
    \u0275\u0275repeater(ctx_r2.lineRows());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 7, ctx_r2.estimatedReturnSubtotal()), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r2.hasSelectedLines() || ctx_r2.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.RotateCcwIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.saving() ? "Saving..." : "Save return");
  }
}
var SalesReturnFormComponent = class _SalesReturnFormComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.salesCaseService = inject(SalesCaseService);
    this.salesReturnService = inject(SalesReturnService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.RotateCcwIcon = RotateCcw;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCaseId = signal("", ...ngDevMode ? [{ debugName: "selectedCaseId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.salesCase = signal(null, ...ngDevMode ? [{ debugName: "salesCase" }] : (
      /* istanbul ignore next */
      []
    ));
    this.postedCases = signal([], ...ngDevMode ? [{ debugName: "postedCases" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lineRows = signal([], ...ngDevMode ? [{ debugName: "lineRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.createdReturn = signal(null, ...ngDevMode ? [{ debugName: "createdReturn" }] : (
      /* istanbul ignore next */
      []
    ));
    this.returnDate = this.todayIso();
    this.reason = "";
    this.caseOptions = computed(() => this.postedCases().map((c) => ({
      value: c._id,
      label: `${getCaseNo(c)} \u2014 ${getCaseHospitalName(c)}${c.patientName ? ` (${c.patientName})` : ""}`
    })), ...ngDevMode ? [{ debugName: "caseOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.estimatedReturnSubtotal = computed(() => this.lineRows().reduce((sum, row) => sum + Number(row.returnQty || 0) * Number(row.unitPrice || 0), 0), ...ngDevMode ? [{ debugName: "estimatedReturnSubtotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasSelectedLines = computed(() => this.lineRows().some((row) => Number(row.returnQty || 0) > 0), ...ngDevMode ? [{ debugName: "hasSelectedLines" }] : (
      /* istanbul ignore next */
      []
    ));
    this.getCaseNo = getCaseNo;
    this.getCaseHospitalName = getCaseHospitalName;
  }
  ngOnInit() {
    const caseId = this.route.snapshot.queryParamMap.get("caseId") || "";
    if (caseId) {
      this.selectedCaseId.set(caseId);
      this.loadCase(caseId);
    } else {
      this.loadPostedCases();
    }
  }
  loadPostedCases() {
    this.loading.set(true);
    this.salesCaseService.getAllSalesCases({ status: "posted", page: 1, pageSize: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.postedCases.set(res.data ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load posted sales cases.");
      }
    });
  }
  onCaseSelected(caseId) {
    this.selectedCaseId.set(caseId);
    this.createdReturn.set(null);
    if (caseId) {
      this.loadCase(caseId);
    } else {
      this.salesCase.set(null);
      this.lineRows.set([]);
    }
  }
  loadCase(caseId) {
    this.loading.set(true);
    forkJoin({
      caseRes: this.salesCaseService.getSalesCaseById(caseId),
      returnsRes: this.salesReturnService.getAllSalesReturns({
        case: caseId,
        status: "posted",
        page: 1,
        pageSize: 100
      })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ caseRes, returnsRes }) => {
        if (caseRes.success && caseRes.data) {
          const c = caseRes.data;
          this.salesCase.set(c);
          const returnedByLine = /* @__PURE__ */ new Map();
          for (const ret of returnsRes.data ?? []) {
            for (const line of ret.lines ?? []) {
              const prev = returnedByLine.get(line.caseLine) ?? 0;
              returnedByLine.set(line.caseLine, prev + Number(line.quantity || 0));
            }
          }
          const rows = (c.lines ?? []).map((line, index) => {
            const returnedQty = returnedByLine.get(index) ?? 0;
            const remainingQty = Math.max(0, Number(line.quantity || 0) - returnedQty);
            return {
              caseLineIndex: index,
              productName: getCaseLineProductName(line),
              sizeLabel: getCaseLineVariantLabel(line),
              lotNumber: line.lotNumber || "\u2014",
              soldQty: Number(line.quantity || 0),
              returnedQty,
              remainingQty,
              unitPrice: Number(line.unitPrice || 0),
              returnQty: 0
            };
          });
          this.lineRows.set(rows);
        } else {
          this.uiService.error(caseRes.message || "Sales case not found.");
        }
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load sales case for return.");
      }
    });
  }
  onQtyChange(index, raw) {
    const parsed = Math.max(0, Math.floor(Number(raw) || 0));
    this.lineRows.update((rows) => rows.map((row, idx) => idx === index ? __spreadProps(__spreadValues({}, row), { returnQty: Math.min(parsed, row.remainingQty) }) : row));
  }
  submit() {
    const c = this.salesCase();
    if (!c || this.saving())
      return;
    const selected = this.lineRows().filter((r) => r.returnQty > 0);
    if (!selected.length) {
      this.uiService.info("Enter at least one return quantity.");
      return;
    }
    const payload = {
      case: c._id,
      date: this.returnDate || void 0,
      reason: this.reason.trim() || void 0,
      lines: selected.map((r) => ({
        caseLine: r.caseLineIndex,
        quantity: r.returnQty,
        unitPrice: r.unitPrice
      }))
    };
    this.saving.set(true);
    this.salesReturnService.addSalesReturn(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.createdReturn.set(res.data);
          this.uiService.success(`Sales return ${res.data.creditNoteNo} recorded.`);
          this.loadCase(c._id);
        } else {
          this.uiService.error(res.message || "Could not save sales return.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save sales return.");
      }
    });
  }
  goBack() {
    if (this.selectedCaseId()) {
      this.router.navigate(["/sales/cases", this.selectedCaseId()]);
    } else {
      this.router.navigate(["/sales/returns"]);
    }
  }
  todayIso() {
    const d = /* @__PURE__ */ new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  static {
    this.\u0275fac = function SalesReturnFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesReturnFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesReturnFormComponent, selectors: [["app-sales-return-form"]], decls: 10, vars: 6, consts: [[1, "page"], ["title", "New sales return", 3, "subtitle"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], [1, "surface-card", "credit-banner"], [1, "surface-card"], [1, "surface-card", "loading-box"], [1, "credit-banner__title"], [1, "credit-banner__sub"], [1, "credit-banner__amount"], [1, "credit-banner__label"], [1, "credit-banner__val", "tabular"], ["label", "Sales case", "placeholder", "Select a posted sales case", 3, "valueChange", "options", "value"], [1, "form-row"], ["label", "Return date", 3, "valueChange", "value"], ["label", "Reason", "placeholder", "e.g. Unused stent returned from OT", 3, "valueChange", "value"], [1, "table-scroll"], [1, "return-table"], [1, "num"], [1, "form-footer"], [1, "estimate-box"], [1, "estimate-box__label"], [1, "estimate-box__val", "tabular"], [1, "form-actions"], ["variant", "secondary", 3, "clicked"], ["variant", "primary", 3, "clicked", "disabled"], [1, "tabular"], [1, "num", "tabular"], ["type", "number", "min", "0", 1, "qty-input", "tabular", 3, "ngModelChange", "max", "disabled", "ngModel"]], template: function SalesReturnFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function SalesReturnFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(6, SalesReturnFormComponent_Conditional_6_Template, 13, 7, "section", 4);
        \u0275\u0275conditionalCreate(7, SalesReturnFormComponent_Conditional_7_Template, 2, 2, "section", 5);
        \u0275\u0275conditionalCreate(8, SalesReturnFormComponent_Conditional_8_Template, 2, 0, "div", 6)(9, SalesReturnFormComponent_Conditional_9_Template, 43, 9, "section", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_3_0;
        \u0275\u0275advance();
        \u0275\u0275property("subtitle", ctx.salesCase() ? "Case " + ctx.getCaseNo(ctx.salesCase()) + " \u2014 " + ctx.getCaseHospitalName(ctx.salesCase()) : "Select a posted case and lines to return");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_3_0 = ctx.createdReturn()) ? 6 : -1, tmp_3_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.salesCase() && !ctx.loading() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 8 : ctx.salesCase() ? 9 : -1);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      DateInputComponent,
      SelectComponent,
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.loading-box[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.credit-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  border-color: var(--color-positive);\n}\n.credit-banner__title[_ngcontent-%COMP%] {\n  margin: 0 0 2px 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-positive);\n}\n.credit-banner__sub[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.credit-banner__amount[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.credit-banner__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.credit-banner__val[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  gap: var(--space-3);\n  margin-bottom: var(--space-4);\n}\n@media (max-width: 640px) {\n  .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.table-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.return-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.return-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.return-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.return-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.return-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.qty-input[_ngcontent-%COMP%] {\n  width: 76px;\n  padding: 6px 8px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-align: right;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  background: var(--color-surface);\n}\n.form-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-top: var(--space-4);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n  flex-wrap: wrap;\n}\n.estimate-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.estimate-box__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.estimate-box__val[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=sales-return-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesReturnFormComponent, [{
    type: Component,
    args: [{ selector: "app-sales-return-form", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      DateInputComponent,
      SelectComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <app-page-header
    title="New sales return"
    [subtitle]="salesCase() ? 'Case ' + getCaseNo(salesCase()!) + ' \u2014 ' + getCaseHospitalName(salesCase()!) : 'Select a posted case and lines to return'"
  >
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back</span>
    </app-button>
  </app-page-header>

  @if (createdReturn(); as ret) {
    <section class="surface-card credit-banner">
      <div>
        <h2 class="credit-banner__title">
          Credit note {{ ret.creditNoteNo }} created
        </h2>
        <p class="credit-banner__sub">
          Date: {{ ret.date | dateDmy }} \xB7 Stock returned to lot inventory.
        </p>
      </div>
      <div class="credit-banner__amount">
        <span class="credit-banner__label">Credit amount (from API)</span>
        <span class="credit-banner__val tabular">{{ ret.creditAmount | taka }}</span>
      </div>
    </section>
  }

  @if (!salesCase() && !loading()) {
    <section class="surface-card">
      <app-select
        label="Sales case"
        placeholder="Select a posted sales case"
        [options]="caseOptions()"
        [value]="selectedCaseId()"
        (valueChange)="onCaseSelected($event)"
      />
    </section>
  }

  @if (loading()) {
    <div class="surface-card loading-box">Loading case lines...</div>
  } @else if (salesCase()) {
    <section class="surface-card">
      <div class="form-row">
        <app-date-input
          label="Return date"
          [value]="returnDate"
          (valueChange)="returnDate = $event"
        />
        <app-input
          label="Reason"
          placeholder="e.g. Unused stent returned from OT"
          [value]="reason"
          (valueChange)="reason = $event"
        />
      </div>

      <div class="table-scroll">
        <table class="return-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Lot number</th>
              <th class="num">Sold</th>
              <th class="num">Returned</th>
              <th class="num">Remaining</th>
              <th class="num">Unit price</th>
              <th class="num">Return qty</th>
              <th class="num">Line credit</th>
            </tr>
          </thead>
          <tbody>
            @for (row of lineRows(); track row.caseLineIndex) {
              <tr>
                <td>{{ row.productName }}</td>
                <td>{{ row.sizeLabel }}</td>
                <td class="tabular">{{ row.lotNumber }}</td>
                <td class="num tabular">{{ row.soldQty }}</td>
                <td class="num tabular">{{ row.returnedQty }}</td>
                <td class="num tabular">{{ row.remainingQty }}</td>
                <td class="num tabular">{{ row.unitPrice | taka }}</td>
                <td class="num">
                  <input
                    type="number"
                    class="qty-input tabular"
                    min="0"
                    [max]="row.remainingQty"
                    [disabled]="row.remainingQty === 0"
                    [ngModel]="row.returnQty"
                    (ngModelChange)="onQtyChange($index, $event)"
                  />
                </td>
                <td class="num tabular">
                  {{ row.returnQty * row.unitPrice | taka }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="form-footer">
        <div class="estimate-box">
          <span class="estimate-box__label">Estimated line subtotal</span>
          <span class="estimate-box__val tabular">
            {{ estimatedReturnSubtotal() | taka }}
          </span>
        </div>
        <div class="form-actions">
          <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>
          <app-button
            variant="primary"
            [disabled]="!hasSelectedLines() || saving()"
            (clicked)="submit()"
          >
            <lucide-icon [img]="RotateCcwIcon" [size]="16" />
            <span>{{ saving() ? 'Saving...' : 'Save return' }}</span>
          </app-button>
        </div>
      </div>
    </section>
  }
</div>
`, styles: ["/* src/app/pages/sales-return/sales-return-form/sales-return-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.loading-box {\n  color: var(--color-muted);\n}\n.credit-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  border-color: var(--color-positive);\n}\n.credit-banner__title {\n  margin: 0 0 2px 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-positive);\n}\n.credit-banner__sub {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.credit-banner__amount {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.credit-banner__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.credit-banner__val {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-row {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  gap: var(--space-3);\n  margin-bottom: var(--space-4);\n}\n@media (max-width: 640px) {\n  .form-row {\n    grid-template-columns: 1fr;\n  }\n}\n.table-scroll {\n  overflow-x: auto;\n}\n.return-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.return-table th,\n.return-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.return-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.return-table .num {\n  text-align: right;\n}\n.qty-input {\n  width: 76px;\n  padding: 6px 8px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-align: right;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  background: var(--color-surface);\n}\n.form-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-top: var(--space-4);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n  flex-wrap: wrap;\n}\n.estimate-box {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.estimate-box__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.estimate-box__val {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=sales-return-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesReturnFormComponent, { className: "SalesReturnFormComponent", filePath: "src/app/pages/sales-return/sales-return-form/sales-return-form.component.ts", lineNumber: 72 });
})();
export {
  SalesReturnFormComponent
};
//# sourceMappingURL=chunk-NXNN7FMB.js.map
