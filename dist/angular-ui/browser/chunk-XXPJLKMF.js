import {
  StockTransferService,
  formatTransferLotOptionLabel
} from "./chunk-5JI3MYUQ.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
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
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock-transfer/stock-transfer-form/stock-transfer-form.component.ts
function StockTransferFormComponent_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 24);
    \u0275\u0275element(2, "app-select", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 26)(4, "span", 27);
    \u0275\u0275text(5, "Available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 28);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 29);
    \u0275\u0275element(9, "app-input", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 31)(11, "button", 32);
    \u0275\u0275listener("click", function StockTransferFormComponent_For_26_Template_button_click_11_listener() {
      const \u0275$index_46_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeLine(\u0275$index_46_r2));
    });
    \u0275\u0275element(12, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r4 = ctx.$implicit;
    const \u0275$index_46_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroupName", \u0275$index_46_r2);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r2.getLotPlaceholder())("required", true)("options", ctx_r2.getLotOptionsForLine(line_r4))("disabled", !ctx_r2.form.controls.fromWarehouse.value || ctx_r2.loadingLots())("error", ctx_r2.getLineError(line_r4, "lot"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getSelectedLot(line_r4) ? ctx_r2.getAvailableQty(line_r4) : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("min", 1)("step", 1)("required", true)("error", ctx_r2.getLineError(line_r4, "quantity"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.linesArray.length <= 1);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.Trash2Icon)("size", 15);
  }
}
function StockTransferFormComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-button", 23);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275text(2, " Record transfer ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("loading", ctx_r2.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.SaveIcon)("size", 16);
  }
}
var StockTransferFormComponent = class _StockTransferFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.stockTransferService = inject(StockTransferService);
    this.stockService = inject(StockService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.SaveIcon = Save;
    this.Trash2Icon = Trash2;
    this.loadingWarehouses = signal(false, ...ngDevMode ? [{ debugName: "loadingWarehouses" }] : (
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
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
      /* istanbul ignore next */
      []
    ));
    this.availableLots = signal([], ...ngDevMode ? [{ debugName: "availableLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSave = computed(() => this.permissionService.can("stock", "create"), ...ngDevMode ? [{ debugName: "canSave" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseOptions = computed(() => this.warehouses().filter((w) => w.isActive).sort((a, b) => a.name.localeCompare(b.name)).map((w) => ({
      label: w.code ? `${w.name} (${w.code})` : w.name,
      value: w._id
    })), ...ngDevMode ? [{ debugName: "warehouseOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.group({
      date: [this.todayIso(), [Validators.required]],
      fromWarehouse: ["", [Validators.required]],
      toWarehouse: ["", [Validators.required]],
      note: [""],
      lines: this.fb.array([this.createLineGroup()])
    }, {
      validators: [(group) => this.validateDifferentWarehouses(group)]
    });
  }
  get linesArray() {
    return this.form.controls.lines;
  }
  ngOnInit() {
    this.loadWarehouses();
    this.form.controls.fromWarehouse.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((warehouseId) => {
      this.onFromWarehouseChanged(warehouseId ?? "");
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
      ]
    });
    group.controls.lot.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((lotId) => {
      const lot = this.availableLots().find((l) => l._id === lotId);
      if (lot) {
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
      label: formatTransferLotOptionLabel(lot),
      value: lot._id
    }));
  }
  getSelectedLot(line) {
    const lotId = line.controls["lot"].value;
    return this.availableLots().find((l) => l._id === lotId);
  }
  getAvailableQty(line) {
    return this.getSelectedLot(line)?.currentQty ?? 0;
  }
  getTotalQuantity() {
    return this.linesArray.controls.reduce((sum, line) => sum + (Number(line.controls["quantity"].value) || 0), 0);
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
  getLotPlaceholder() {
    if (!this.form.controls.fromWarehouse.value) {
      return "Select source warehouse first";
    }
    if (this.loadingLots()) {
      return "Loading lots...";
    }
    if (this.availableLots().length === 0) {
      return "No in-stock lots in source warehouse";
    }
    return "Select lot";
  }
  getFieldError(field) {
    const control = this.form.controls[field];
    if (field === "toWarehouse" && this.form.hasError("sameWarehouse") && (control.touched || this.submitted() || Boolean(control.value))) {
      return "Destination warehouse must be different from source warehouse";
    }
    if (!control || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      switch (field) {
        case "date":
          return "Transfer date is required";
        case "fromWarehouse":
          return "Source warehouse is required";
        case "toWarehouse":
          return "Destination warehouse is required";
      }
    }
    return "";
  }
  getLineError(line, field) {
    const control = line.controls[field];
    if (!control || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return field === "lot" ? "Select a lot" : "Required";
    }
    if (control.hasError("min") || control.hasError("pattern")) {
      return "Enter a whole number \u2265 1";
    }
    if (control.hasError("exceedsAvailable")) {
      return `Max ${control.getError("exceedsAvailable").max}`;
    }
    return "";
  }
  save() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.hasError("sameWarehouse")) {
      this.uiService.error("Source and destination warehouses cannot be the same");
      return;
    }
    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.uiService.error("Please fix the highlighted errors before saving");
      return;
    }
    const raw = this.form.getRawValue();
    const lines = this.linesArray.controls.map((line) => ({
      lot: String(line.controls["lot"].value || ""),
      quantity: Number(line.controls["quantity"].value)
    }));
    const payload = {
      date: raw.date || void 0,
      fromWarehouse: String(raw.fromWarehouse || ""),
      toWarehouse: String(raw.toWarehouse || ""),
      note: raw.note?.trim() || void 0,
      lines
    };
    this.saving.set(true);
    this.stockTransferService.createTransfer(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data?._id) {
          this.uiService.success(res.message || "Stock transfer recorded");
          void this.router.navigate(["/stock/transfers", res.data._id]);
        } else if (res.success) {
          this.uiService.success(res.message || "Stock transfer recorded");
          void this.router.navigate(["/stock/transfers"]);
        } else {
          this.uiService.error(res.message || "Could not record stock transfer");
        }
      },
      error: (err) => {
        this.saving.set(false);
        const message = err?.error?.message || "Failed to record stock transfer. Please try again.";
        this.uiService.error(message);
      }
    });
  }
  goBack() {
    void this.router.navigate(["/stock/transfers"]);
  }
  onFromWarehouseChanged(warehouseId) {
    this.availableLots.set([]);
    this.linesArray.clear();
    this.linesArray.push(this.createLineGroup());
    if (!warehouseId) {
      return;
    }
    this.loadingLots.set(true);
    this.stockService.getAllLots({
      warehouse: warehouseId,
      onlyInStock: true,
      page: 1,
      pageSize: 200
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingLots.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.availableLots.set(res.data.filter((l) => l.currentQty > 0));
        } else {
          this.availableLots.set([]);
        }
      },
      error: () => {
        this.loadingLots.set(false);
        this.availableLots.set([]);
        this.uiService.error("Could not load lots for selected warehouse");
      }
    });
  }
  loadWarehouses() {
    this.loadingWarehouses.set(true);
    this.setupService.getWarehouses({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingWarehouses.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.warehouses.set(res.data);
        }
      },
      error: () => {
        this.loadingWarehouses.set(false);
        this.uiService.error("Could not load warehouses");
      }
    });
  }
  validateDifferentWarehouses(control) {
    const from = control.get("fromWarehouse")?.value;
    const to = control.get("toWarehouse")?.value;
    if (from && to && from === to) {
      return { sameWarehouse: true };
    }
    return null;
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
    if (!Number.isFinite(qty) || qty <= lot.currentQty) {
      return null;
    }
    return { exceedsAvailable: { max: lot.currentQty, actual: qty } };
  }
  todayIso() {
    const now = /* @__PURE__ */ new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  static {
    this.\u0275fac = function StockTransferFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockTransferFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockTransferFormComponent, selectors: [["app-stock-transfer-form"]], decls: 37, vars: 18, consts: [[1, "page"], ["title", "New stock transfer", "subtitle", "Move lot quantities from one warehouse to another"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "st-form", 3, "ngSubmit", "formGroup"], [1, "st-card"], [1, "st-card__title"], [1, "form-grid"], ["label", "Transfer date", "formControlName", "date", 3, "required", "error"], ["label", "From warehouse", "placeholder", "Select source warehouse", "formControlName", "fromWarehouse", 3, "required", "options", "disabled", "error"], ["label", "To warehouse", "placeholder", "Select destination warehouse", "formControlName", "toWarehouse", 3, "required", "options", "disabled", "error"], [1, "field-block"], ["for", "st-note", 1, "field-label"], ["id", "st-note", "rows", "2", "placeholder", "Optional note about this stock transfer", "formControlName", "note", 1, "field-textarea"], [1, "st-card__header"], ["variant", "secondary", "size", "sm", 3, "clicked", "disabled"], ["formArrayName", "lines", 1, "lines-list"], [1, "line-row", 3, "formGroupName"], [1, "st-summary"], [1, "st-summary__item"], [1, "st-summary__label"], [1, "st-summary__value", "st-summary__value--strong"], [1, "st-card__actions"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "line-row__field", "line-row__lot"], ["label", "Lot", "formControlName", "lot", 3, "placeholder", "required", "options", "disabled", "error"], [1, "line-row__field", "line-row__avail"], [1, "line-stat-label"], [1, "line-stat-value"], [1, "line-row__field", "line-row__qty"], ["label", "Transfer qty", "type", "number", "align", "right", "formControlName", "quantity", 3, "min", "step", "required", "error"], [1, "line-row__remove"], ["type", "button", "title", "Remove lot", "aria-label", "Remove lot", 1, "remove-btn", 3, "click", "disabled"]], template: function StockTransferFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function StockTransferFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "form", 4);
        \u0275\u0275listener("ngSubmit", function StockTransferFormComponent_Template_form_ngSubmit_5_listener() {
          return ctx.save();
        });
        \u0275\u0275elementStart(6, "div", 5)(7, "h2", 6);
        \u0275\u0275text(8, "Transfer details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275element(10, "app-date-input", 8)(11, "app-select", 9)(12, "app-select", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 11)(14, "label", 12);
        \u0275\u0275text(15, "Note");
        \u0275\u0275elementEnd();
        \u0275\u0275element(16, "textarea", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 5)(18, "div", 14)(19, "h2", 6);
        \u0275\u0275text(20, "Transfer lots");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "app-button", 15);
        \u0275\u0275listener("clicked", function StockTransferFormComponent_Template_app_button_clicked_21_listener() {
          return ctx.addLine();
        });
        \u0275\u0275element(22, "lucide-icon", 3);
        \u0275\u0275text(23, " Add lot ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 16);
        \u0275\u0275repeaterCreate(25, StockTransferFormComponent_For_26_Template, 13, 14, "div", 17, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "div", 18)(28, "div", 19)(29, "span", 20);
        \u0275\u0275text(30, "Total transfer qty");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "span", 21);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(33, "div", 22)(34, "app-button", 2);
        \u0275\u0275listener("clicked", function StockTransferFormComponent_Template_app_button_clicked_34_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(35, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(36, StockTransferFormComponent_Conditional_36_Template, 3, 3, "app-button", 23);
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
        \u0275\u0275property("required", true)("options", ctx.warehouseOptions())("disabled", ctx.loadingWarehouses())("error", ctx.getFieldError("fromWarehouse"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.warehouseOptions())("disabled", ctx.loadingWarehouses())("error", ctx.getFieldError("toWarehouse"));
        \u0275\u0275advance(9);
        \u0275\u0275property("disabled", !ctx.form.controls.fromWarehouse.value);
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PlusIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.linesArray.controls);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", ctx.getTotalQuantity(), " ");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.canSave() ? 36 : -1);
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
      DateInputComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.st-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.st-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.st-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.st-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(240px, 2.5fr) 90px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row__avail[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-stat-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-stat-value[_ngcontent-%COMP%] {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn[_ngcontent-%COMP%]:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.st-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.st-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.st-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.st-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.st-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.st-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 900px) {\n  .line-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__lot[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n  }\n  .line-row__avail[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .line-row__remove[_ngcontent-%COMP%] {\n    justify-content: flex-end;\n    padding-top: 0;\n  }\n}\n/*# sourceMappingURL=stock-transfer-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockTransferFormComponent, [{
    type: Component,
    args: [{ selector: "app-stock-transfer-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="New stock transfer"
    subtitle="Move lot quantities from one warehouse to another"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back
    </app-button>
  </app-page-header>

  <form class="st-form" [formGroup]="form" (ngSubmit)="save()">
    <div class="st-card">
      <h2 class="st-card__title">Transfer details</h2>

      <div class="form-grid">
        <app-date-input
          label="Transfer date"
          [required]="true"
          [error]="getFieldError('date')"
          formControlName="date"
        />

        <app-select
          label="From warehouse"
          placeholder="Select source warehouse"
          [required]="true"
          [options]="warehouseOptions()"
          [disabled]="loadingWarehouses()"
          [error]="getFieldError('fromWarehouse')"
          formControlName="fromWarehouse"
        />

        <app-select
          label="To warehouse"
          placeholder="Select destination warehouse"
          [required]="true"
          [options]="warehouseOptions()"
          [disabled]="loadingWarehouses()"
          [error]="getFieldError('toWarehouse')"
          formControlName="toWarehouse"
        />
      </div>

      <div class="field-block">
        <label class="field-label" for="st-note">Note</label>
        <textarea
          id="st-note"
          class="field-textarea"
          rows="2"
          placeholder="Optional note about this stock transfer"
          formControlName="note"
        ></textarea>
      </div>
    </div>

    <div class="st-card">
      <div class="st-card__header">
        <h2 class="st-card__title">Transfer lots</h2>
        <app-button
          variant="secondary"
          size="sm"
          [disabled]="!form.controls.fromWarehouse.value"
          (clicked)="addLine()"
        >
          <lucide-icon [img]="PlusIcon" [size]="15" />
          Add lot
        </app-button>
      </div>

      <div class="lines-list" formArrayName="lines">
        @for (line of linesArray.controls; track $index; let i = $index) {
          <div class="line-row" [formGroupName]="i">
            <div class="line-row__field line-row__lot">
              <app-select
                label="Lot"
                [placeholder]="getLotPlaceholder()"
                [required]="true"
                [options]="getLotOptionsForLine(line)"
                [disabled]="!form.controls.fromWarehouse.value || loadingLots()"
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
                label="Transfer qty"
                type="number"
                align="right"
                [min]="1"
                [step]="1"
                [required]="true"
                [error]="getLineError(line, 'quantity')"
                formControlName="quantity"
              />
            </div>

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

      <div class="st-summary">
        <div class="st-summary__item">
          <span class="st-summary__label">Total transfer qty</span>
          <span class="st-summary__value st-summary__value--strong">
            {{ getTotalQuantity() }}
          </span>
        </div>
      </div>

      <div class="st-card__actions">
        <app-button variant="secondary" (clicked)="goBack()">
          Cancel
        </app-button>
        @if (canSave()) {
          <app-button type="submit" variant="primary" [loading]="saving()">
            <lucide-icon [img]="SaveIcon" [size]="16" />
            Record transfer
          </app-button>
        }
      </div>
    </div>
  </form>
</section>
`, styles: ["/* src/app/pages/stock-transfer/stock-transfer-form/stock-transfer-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.st-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.st-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.st-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.st-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row {\n  display: grid;\n  grid-template-columns: minmax(240px, 2.5fr) 90px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row__avail {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-stat-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-stat-value {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.st-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.st-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.st-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.st-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.st-summary__value--strong {\n  font-weight: 700;\n}\n.st-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 900px) {\n  .line-row {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__lot {\n    grid-column: 1/-1;\n  }\n  .line-row__avail {\n    align-items: flex-start;\n  }\n  .line-row__remove {\n    justify-content: flex-end;\n    padding-top: 0;\n  }\n}\n/*# sourceMappingURL=stock-transfer-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockTransferFormComponent, { className: "StockTransferFormComponent", filePath: "src/app/pages/stock-transfer/stock-transfer-form/stock-transfer-form.component.ts", lineNumber: 67 });
})();
export {
  StockTransferFormComponent
};
//# sourceMappingURL=chunk-XXPJLKMF.js.map
