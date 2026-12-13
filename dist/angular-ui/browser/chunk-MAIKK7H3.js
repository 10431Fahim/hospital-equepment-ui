import {
  PurchaseReceiptService
} from "./chunk-N3BMBAEI.js";
import {
  PurchaseReturnService,
  formatAvailableLotLabel
} from "./chunk-YYSENK7S.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  DateInputComponent,
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  Validators,
  ɵNgNoValidate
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
  Plus,
  Save,
  Trash2
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-return/purchase-return-form/purchase-return-form.component.ts
function PurchaseReturnFormComponent_For_26_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "app-input", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 36)(3, "span", 28);
    \u0275\u0275text(4, "Line value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("step", 1)("error", ctx_r2.getLineError(line_r2, "unitCost"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, ctx_r2.getLineTotal(line_r2)), " ");
  }
}
function PurchaseReturnFormComponent_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 25);
    \u0275\u0275element(2, "app-select", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 27)(4, "span", 28);
    \u0275\u0275text(5, "Available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 29);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 30);
    \u0275\u0275element(9, "app-input", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, PurchaseReturnFormComponent_For_26_Conditional_10_Template, 8, 6);
    \u0275\u0275elementStart(11, "div", 32)(12, "button", 33);
    \u0275\u0275listener("click", function PurchaseReturnFormComponent_For_26_Template_button_click_12_listener() {
      const \u0275$index_46_r4 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeLine(\u0275$index_46_r4));
    });
    \u0275\u0275element(13, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r2 = ctx.$implicit;
    const \u0275$index_46_r4 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("line-row--no-cost", !ctx_r2.canSeeCost());
    \u0275\u0275property("formGroupName", \u0275$index_46_r4);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r2.getLotPlaceholder())("required", true)("options", ctx_r2.getLotOptionsForLine(line_r2))("disabled", !ctx_r2.form.controls.supplier.value || ctx_r2.loadingLots())("error", ctx_r2.getLineError(line_r2, "lot"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getSelectedLot(line_r2) ? ctx_r2.getAvailableQty(line_r2) : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("min", 1)("step", 1)("required", true)("error", ctx_r2.getLineError(line_r2, "quantity"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canSeeCost() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.linesArray.length <= 1);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.Trash2Icon)("size", 15);
  }
}
function PurchaseReturnFormComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "span", 20);
    \u0275\u0275text(2, "Total value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, ctx_r2.getTotalValue()), " ");
  }
}
function PurchaseReturnFormComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-button", 23);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275text(2, " Create purchase return ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("loading", ctx_r2.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.SaveIcon)("size", 16);
  }
}
var PurchaseReturnFormComponent = class _PurchaseReturnFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.purchaseReturnService = inject(PurchaseReturnService);
    this.purchaseReceiptService = inject(PurchaseReceiptService);
    this.supplierService = inject(SupplierService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.SaveIcon = Save;
    this.Trash2Icon = Trash2;
    this.loadingSuppliers = signal(false, ...ngDevMode ? [{ debugName: "loadingSuppliers" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingReceipts = signal(false, ...ngDevMode ? [{ debugName: "loadingReceipts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingLots = signal(false, ...ngDevMode ? [{ debugName: "loadingLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.suppliers = signal([], ...ngDevMode ? [{ debugName: "suppliers" }] : (
      /* istanbul ignore next */
      []
    ));
    this.receipts = signal([], ...ngDevMode ? [{ debugName: "receipts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.supplierLots = signal([], ...ngDevMode ? [{ debugName: "supplierLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.receiptLotNumbers = signal(null, ...ngDevMode ? [{ debugName: "receiptLotNumbers" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSave = computed(() => this.permissionService.can("purchaseReturns", "create"), ...ngDevMode ? [{ debugName: "canSave" }] : (
      /* istanbul ignore next */
      []
    ));
    this.supplierOptions = computed(() => this.suppliers().filter((s) => s.isActive).sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({
      label: s.name,
      value: s._id
    })), ...ngDevMode ? [{ debugName: "supplierOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.receiptOptions = computed(() => this.receipts().map((r) => ({
      label: r.supplierInvoiceNo ? `${r.receiptNo} (${r.supplierInvoiceNo})` : r.receiptNo,
      value: r._id
    })), ...ngDevMode ? [{ debugName: "receiptOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.availableLots = computed(() => {
      const lots = this.supplierLots().filter((l) => l.currentQty > 0);
      const filterNumbers = this.receiptLotNumbers();
      if (!filterNumbers) {
        return lots;
      }
      return lots.filter((l) => filterNumbers.has(l.lotNumber));
    }, ...ngDevMode ? [{ debugName: "availableLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.group({
      date: [this.todayIso(), [Validators.required]],
      supplier: ["", [Validators.required]],
      receipt: [""],
      reason: [""],
      lines: this.fb.array([this.createLineGroup()])
    });
  }
  get linesArray() {
    return this.form.controls.lines;
  }
  ngOnInit() {
    this.loadSuppliers();
    this.form.controls.supplier.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((supplierId) => {
      this.onSupplierChanged(supplierId ?? "");
    });
    this.form.controls.receipt.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((receiptId) => {
      this.onReceiptChanged(receiptId ?? "");
    });
  }
  createLineGroup() {
    const group = this.fb.group({
      lot: ["", [Validators.required]],
      quantity: [
        1,
        [
          Validators.required,
          Validators.min(1),
          Validators.pattern(/^\d+$/),
          (control) => this.validateLineQuantity(control)
        ]
      ],
      unitCost: [0, [Validators.min(0), Validators.pattern(/^\d+$/)]]
    });
    group.controls.lot.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((lotId) => {
      const lot = this.availableLots().find((l) => l._id === lotId);
      if (lot) {
        const defaultCost = Math.round(lot.landedUnitCost ?? lot.unitCost ?? 0);
        group.controls.unitCost.setValue(defaultCost, { emitEvent: false });
        const currentQty = Number(group.controls.quantity.value) || 1;
        if (currentQty > lot.currentQty) {
          group.controls.quantity.setValue(lot.currentQty, {
            emitEvent: false
          });
        }
      }
      group.controls.quantity.updateValueAndValidity({ emitEvent: false });
    });
    return group;
  }
  getLotOptionsForLine(line) {
    const currentLotId = line.controls["lot"].value;
    const otherSelectedIds = new Set(this.linesArray.controls.filter((c) => c !== line).map((c) => c.controls["lot"].value).filter(Boolean));
    return this.availableLots().filter((lot) => lot._id === currentLotId || !otherSelectedIds.has(lot._id)).map((lot) => ({
      label: formatAvailableLotLabel(lot),
      value: lot._id
    }));
  }
  getSelectedLot(line) {
    const lotId = line.controls["lot"].value;
    if (!lotId) {
      return void 0;
    }
    return this.availableLots().find((l) => l._id === lotId);
  }
  getAvailableQty(line) {
    return this.getSelectedLot(line)?.currentQty ?? 0;
  }
  getLotPlaceholder() {
    if (!this.form.controls.supplier.value) {
      return "Select supplier first";
    }
    if (this.loadingLots()) {
      return "Loading lots...";
    }
    if (this.availableLots().length === 0) {
      return "No in-stock lots available";
    }
    return "Select lot";
  }
  getReceiptPlaceholder() {
    if (!this.form.controls.supplier.value) {
      return "Select supplier first";
    }
    if (this.loadingReceipts()) {
      return "Loading receipts...";
    }
    return "Optional: filter by receipt";
  }
  addLine() {
    this.linesArray.push(this.createLineGroup());
  }
  removeLine(index) {
    if (this.linesArray.length <= 1) {
      return;
    }
    this.linesArray.removeAt(index);
  }
  getLineTotal(line) {
    const qty = Number(line.controls["quantity"].value) || 0;
    const cost = Number(line.controls["unitCost"].value) || 0;
    return qty * cost;
  }
  getTotalQuantity() {
    return this.linesArray.controls.reduce((sum, line) => sum + (Number(line.controls["quantity"].value) || 0), 0);
  }
  getTotalValue() {
    return this.linesArray.controls.reduce((sum, line) => sum + this.getLineTotal(line), 0);
  }
  getFieldError(field) {
    const control = this.form.controls[field];
    if (!this.shouldShowError(control)) {
      return "";
    }
    if (control.hasError("required")) {
      return field === "date" ? "Return date is required" : "Supplier is required";
    }
    return "";
  }
  getLineError(line, field) {
    const control = line.controls[field];
    if (!this.shouldShowError(control)) {
      return "";
    }
    if (control.hasError("required")) {
      if (field === "lot") {
        return "Select a lot";
      }
      return "Required";
    }
    if (control.hasError("min")) {
      return field === "quantity" ? "Min 1" : "Min 0";
    }
    if (control.hasError("exceedsAvailable")) {
      const max = control.getError("exceedsAvailable")?.max ?? 0;
      return `Max ${max}`;
    }
    if (control.hasError("pattern")) {
      return "Whole number";
    }
    return "";
  }
  save() {
    this.submitted.set(true);
    if (this.form.invalid || this.linesArray.length === 0) {
      this.form.markAllAsTouched();
      this.uiService.error("Please fix the highlighted errors before saving");
      return;
    }
    const raw = this.form.getRawValue();
    const lines = this.linesArray.controls.map((line) => {
      const entry = {
        lot: String(line.controls["lot"].value),
        quantity: Number(line.controls["quantity"].value)
      };
      if (this.canSeeCost()) {
        entry.unitCost = Math.round(Number(line.controls["unitCost"].value) || 0);
      }
      return entry;
    });
    const payload = {
      date: raw.date || void 0,
      supplier: String(raw.supplier),
      receipt: raw.receipt ? String(raw.receipt) : null,
      reason: raw.reason?.trim() || void 0,
      lines
    };
    this.saving.set(true);
    this.purchaseReturnService.createPurchaseReturn(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || "Purchase return created successfully");
          void this.router.navigate(["/purchase/returns"]);
        } else {
          this.uiService.error(res.message || "Could not create purchase return");
        }
      },
      error: (err) => {
        this.saving.set(false);
        const msg = err?.error?.message || "Failed to create purchase return. Please try again.";
        this.uiService.error(Array.isArray(msg) ? msg.join(", ") : msg);
      }
    });
  }
  goBack() {
    void this.router.navigate(["/purchase/returns"]);
  }
  validateLineQuantity(control) {
    const parent = control.parent;
    if (!parent) {
      return null;
    }
    const lotId = parent.controls["lot"]?.value;
    if (!lotId) {
      return null;
    }
    const lot = this.availableLots().find((l) => l._id === lotId);
    if (!lot) {
      return null;
    }
    const qty = Number(control.value);
    if (Number.isFinite(qty) && qty > lot.currentQty) {
      return { exceedsAvailable: { max: lot.currentQty } };
    }
    return null;
  }
  onSupplierChanged(supplierId) {
    this.form.controls.receipt.setValue("", { emitEvent: false });
    this.receiptLotNumbers.set(null);
    this.receipts.set([]);
    this.supplierLots.set([]);
    this.resetLines();
    if (!supplierId) {
      return;
    }
    this.loadSupplierReceipts(supplierId);
    this.loadSupplierLots(supplierId);
  }
  onReceiptChanged(receiptId) {
    this.receiptLotNumbers.set(null);
    this.resetLines();
    if (!receiptId) {
      return;
    }
    this.purchaseReceiptService.getPurchaseReceiptById(receiptId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const lotNums = new Set((res.data.lines ?? []).map((l) => l.lotNumber).filter((n) => Boolean(n)));
          this.receiptLotNumbers.set(lotNums);
        }
      },
      error: () => {
        this.receiptLotNumbers.set(null);
      }
    });
  }
  resetLines() {
    while (this.linesArray.length > 0) {
      this.linesArray.removeAt(0);
    }
    this.linesArray.push(this.createLineGroup());
  }
  loadSuppliers() {
    this.loadingSuppliers.set(true);
    this.supplierService.getAllSuppliers({ pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingSuppliers.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.suppliers.set(res.data);
        }
      },
      error: () => {
        this.loadingSuppliers.set(false);
        this.uiService.error("Failed to load suppliers");
      }
    });
  }
  loadSupplierReceipts(supplierId) {
    this.loadingReceipts.set(true);
    this.purchaseReceiptService.getAllPurchaseReceipts({
      supplier: supplierId,
      status: "posted",
      pageSize: 100
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingReceipts.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.receipts.set(res.data);
        }
      },
      error: () => {
        this.loadingReceipts.set(false);
      }
    });
  }
  loadSupplierLots(supplierId) {
    this.loadingLots.set(true);
    this.purchaseReturnService.getAvailableLots({
      supplier: supplierId,
      onlyInStock: true,
      pageSize: 200
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingLots.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.supplierLots.set(res.data);
        }
      },
      error: () => {
        this.loadingLots.set(false);
        this.uiService.error("Failed to load available lots for supplier");
      }
    });
  }
  shouldShowError(control) {
    if (!control) {
      return false;
    }
    return control.invalid && (control.touched || this.submitted());
  }
  todayIso() {
    const now = /* @__PURE__ */ new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  static {
    this.\u0275fac = function PurchaseReturnFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReturnFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReturnFormComponent, selectors: [["app-purchase-return-form"]], decls: 38, vars: 18, consts: [[1, "page"], ["title", "New purchase return", "subtitle", "Select a supplier, optional receipt, and the lots to return"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "pr-form", 3, "ngSubmit", "formGroup"], [1, "pr-card"], [1, "pr-card__title"], [1, "form-grid"], ["label", "Return date", "formControlName", "date", 3, "required", "error"], ["label", "Supplier", "placeholder", "Select supplier", "formControlName", "supplier", 3, "required", "options", "error"], ["label", "Purchase receipt", "formControlName", "receipt", 3, "placeholder", "allowEmpty", "options", "disabled"], [1, "field-block"], ["for", "pr-reason", 1, "field-label"], ["id", "pr-reason", "rows", "2", "placeholder", "Optional reason for returning these items to the supplier", "formControlName", "reason", 1, "field-textarea"], [1, "pr-card__header"], ["variant", "secondary", "size", "sm", 3, "clicked", "disabled"], ["formArrayName", "lines", 1, "lines-list"], [1, "line-row", 3, "line-row--no-cost", "formGroupName"], [1, "pr-summary"], [1, "pr-summary__item"], [1, "pr-summary__label"], [1, "pr-summary__value"], [1, "pr-card__actions"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "line-row", 3, "formGroupName"], [1, "line-row__field", "line-row__lot"], ["label", "Lot", "formControlName", "lot", 3, "placeholder", "required", "options", "disabled", "error"], [1, "line-row__field", "line-row__avail"], [1, "line-stat-label"], [1, "line-stat-value"], [1, "line-row__field", "line-row__qty"], ["label", "Return qty", "type", "number", "align", "right", "formControlName", "quantity", 3, "min", "step", "required", "error"], [1, "line-row__remove"], ["type", "button", "title", "Remove lot", "aria-label", "Remove lot", 1, "remove-btn", 3, "click", "disabled"], [1, "line-row__field", "line-row__cost"], ["label", "Unit cost (\u09F3)", "type", "number", "align", "right", "formControlName", "unitCost", 3, "min", "step", "error"], [1, "line-row__field", "line-row__total"], [1, "pr-summary__value", "pr-summary__value--strong"]], template: function PurchaseReturnFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function PurchaseReturnFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "form", 4);
        \u0275\u0275listener("ngSubmit", function PurchaseReturnFormComponent_Template_form_ngSubmit_5_listener() {
          return ctx.save();
        });
        \u0275\u0275elementStart(6, "div", 5)(7, "h2", 6);
        \u0275\u0275text(8, "Return details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275element(10, "app-date-input", 8)(11, "app-select", 9)(12, "app-select", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 11)(14, "label", 12);
        \u0275\u0275text(15, "Reason");
        \u0275\u0275elementEnd();
        \u0275\u0275element(16, "textarea", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 5)(18, "div", 14)(19, "h2", 6);
        \u0275\u0275text(20, "Return lots");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "app-button", 15);
        \u0275\u0275listener("clicked", function PurchaseReturnFormComponent_Template_app_button_clicked_21_listener() {
          return ctx.addLine();
        });
        \u0275\u0275element(22, "lucide-icon", 3);
        \u0275\u0275text(23, " Add lot ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 16);
        \u0275\u0275repeaterCreate(25, PurchaseReturnFormComponent_For_26_Template, 14, 17, "div", 17, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "div", 18)(28, "div", 19)(29, "span", 20);
        \u0275\u0275text(30, "Total return qty");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "span", 21);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(33, PurchaseReturnFormComponent_Conditional_33_Template, 6, 3, "div", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 22)(35, "app-button", 2);
        \u0275\u0275listener("clicked", function PurchaseReturnFormComponent_Template_app_button_clicked_35_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(36, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(37, PurchaseReturnFormComponent_Conditional_37_Template, 3, 3, "app-button", 23);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("required", true)("error", ctx.getFieldError("date"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.supplierOptions())("error", ctx.getFieldError("supplier"));
        \u0275\u0275advance();
        \u0275\u0275property("placeholder", ctx.getReceiptPlaceholder())("allowEmpty", true)("options", ctx.receiptOptions())("disabled", !ctx.form.controls.supplier.value || ctx.loadingReceipts());
        \u0275\u0275advance(9);
        \u0275\u0275property("disabled", !ctx.form.controls.supplier.value);
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PlusIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.linesArray.controls);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.getTotalQuantity());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canSeeCost() ? 33 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.canSave() ? 37 : -1);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      FormGroupName,
      FormArrayName,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.pr-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.pr-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(220px, 2.5fr) 90px 110px 130px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row--no-cost[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(240px, 2.5fr) 90px 120px 36px;\n}\n.line-row__avail[_ngcontent-%COMP%], \n.line-row__total[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-stat-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-stat-value[_ngcontent-%COMP%] {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn[_ngcontent-%COMP%]:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pr-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.pr-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.pr-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.pr-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.pr-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.pr-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 960px) {\n  .line-row[_ngcontent-%COMP%], \n   .line-row--no-cost[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__lot[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n  }\n  .line-row__avail[_ngcontent-%COMP%], \n   .line-row__total[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .line-row__remove[_ngcontent-%COMP%] {\n    padding-top: 0;\n    justify-content: flex-end;\n    grid-column: 1/-1;\n  }\n}\n@media (max-width: 600px) {\n  .line-row[_ngcontent-%COMP%], \n   .line-row--no-cost[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-return-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReturnFormComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-return-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="New purchase return"
    subtitle="Select a supplier, optional receipt, and the lots to return"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back
    </app-button>
  </app-page-header>

  <form class="pr-form" [formGroup]="form" (ngSubmit)="save()">
    <div class="pr-card">
      <h2 class="pr-card__title">Return details</h2>

      <div class="form-grid">
        <app-date-input
          label="Return date"
          [required]="true"
          [error]="getFieldError('date')"
          formControlName="date"
        />

        <app-select
          label="Supplier"
          placeholder="Select supplier"
          [required]="true"
          [options]="supplierOptions()"
          [error]="getFieldError('supplier')"
          formControlName="supplier"
        />

        <app-select
          label="Purchase receipt"
          [placeholder]="getReceiptPlaceholder()"
          [allowEmpty]="true"
          [options]="receiptOptions()"
          [disabled]="!form.controls.supplier.value || loadingReceipts()"
          formControlName="receipt"
        />
      </div>

      <div class="field-block">
        <label class="field-label" for="pr-reason">Reason</label>
        <textarea
          id="pr-reason"
          class="field-textarea"
          rows="2"
          placeholder="Optional reason for returning these items to the supplier"
          formControlName="reason"
        ></textarea>
      </div>
    </div>

    <div class="pr-card">
      <div class="pr-card__header">
        <h2 class="pr-card__title">Return lots</h2>
        <app-button
          variant="secondary"
          size="sm"
          [disabled]="!form.controls.supplier.value"
          (clicked)="addLine()"
        >
          <lucide-icon [img]="PlusIcon" [size]="15" />
          Add lot
        </app-button>
      </div>

      <div class="lines-list" formArrayName="lines">
        @for (line of linesArray.controls; track $index; let i = $index) {
          <div
            class="line-row"
            [class.line-row--no-cost]="!canSeeCost()"
            [formGroupName]="i"
          >
            <div class="line-row__field line-row__lot">
              <app-select
                label="Lot"
                [placeholder]="getLotPlaceholder()"
                [required]="true"
                [options]="getLotOptionsForLine(line)"
                [disabled]="!form.controls.supplier.value || loadingLots()"
                [error]="getLineError(line, 'lot')"
                formControlName="lot"
              />
            </div>

            <div class="line-row__field line-row__avail">
              <span class="line-stat-label">Available</span>
              <span class="line-stat-value">
                {{ getSelectedLot(line) ? getAvailableQty(line) : '\u2014' }}
              </span>
            </div>

            <div class="line-row__field line-row__qty">
              <app-input
                label="Return qty"
                type="number"
                align="right"
                [min]="1"
                [step]="1"
                [required]="true"
                [error]="getLineError(line, 'quantity')"
                formControlName="quantity"
              />
            </div>

            @if (canSeeCost()) {
              <div class="line-row__field line-row__cost">
                <app-input
                  label="Unit cost (\u09F3)"
                  type="number"
                  align="right"
                  [min]="0"
                  [step]="1"
                  [error]="getLineError(line, 'unitCost')"
                  formControlName="unitCost"
                />
              </div>

              <div class="line-row__field line-row__total">
                <span class="line-stat-label">Line value</span>
                <span class="line-stat-value">
                  {{ getLineTotal(line) | taka }}
                </span>
              </div>
            }

            <div class="line-row__remove">
              <button
                type="button"
                class="remove-btn"
                title="Remove lot"
                aria-label="Remove lot"
                [disabled]="linesArray.length <= 1"
                (click)="removeLine(i)"
              >
                <lucide-icon [img]="Trash2Icon" [size]="15" />
              </button>
            </div>
          </div>
        }
      </div>

      <div class="pr-summary">
        <div class="pr-summary__item">
          <span class="pr-summary__label">Total return qty</span>
          <span class="pr-summary__value">{{ getTotalQuantity() }}</span>
        </div>
        @if (canSeeCost()) {
          <div class="pr-summary__item">
            <span class="pr-summary__label">Total value</span>
            <span class="pr-summary__value pr-summary__value--strong">
              {{ getTotalValue() | taka }}
            </span>
          </div>
        }
      </div>

      <div class="pr-card__actions">
        <app-button variant="secondary" (clicked)="goBack()">
          Cancel
        </app-button>
        @if (canSave()) {
          <app-button type="submit" variant="primary" [loading]="saving()">
            <lucide-icon [img]="SaveIcon" [size]="16" />
            Create purchase return
          </app-button>
        }
      </div>
    </div>
  </form>
</section>
`, styles: ["/* src/app/pages/purchase-return/purchase-return-form/purchase-return-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.pr-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.pr-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row {\n  display: grid;\n  grid-template-columns: minmax(220px, 2.5fr) 90px 110px 130px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row--no-cost {\n  grid-template-columns: minmax(240px, 2.5fr) 90px 120px 36px;\n}\n.line-row__avail,\n.line-row__total {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-stat-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-stat-value {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pr-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.pr-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.pr-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.pr-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.pr-summary__value--strong {\n  font-weight: 700;\n}\n.pr-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 960px) {\n  .line-row,\n  .line-row--no-cost {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__lot {\n    grid-column: 1/-1;\n  }\n  .line-row__avail,\n  .line-row__total {\n    align-items: flex-start;\n  }\n  .line-row__remove {\n    padding-top: 0;\n    justify-content: flex-end;\n    grid-column: 1/-1;\n  }\n}\n@media (max-width: 600px) {\n  .line-row,\n  .line-row--no-cost {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-return-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReturnFormComponent, { className: "PurchaseReturnFormComponent", filePath: "src/app/pages/purchase-return/purchase-return-form/purchase-return-form.component.ts", lineNumber: 70 });
})();
export {
  PurchaseReturnFormComponent
};
//# sourceMappingURL=chunk-MAIKK7H3.js.map
