import {
  WriteOffService,
  formatWriteOffLotOptionLabel
} from "./chunk-ORGC5EDR.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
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

// src/app/pages/write-off/write-off-form/write-off-form.component.ts
function WriteOffFormComponent_For_25_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span", 27);
    \u0275\u0275text(2, "Unit cost");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 28);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 34)(7, "span", 27);
    \u0275\u0275text(8, "Loss value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 28);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getSelectedLot(line_r2) ? \u0275\u0275pipeBind1(5, 2, ctx_r2.getLotUnitCost(line_r2)) : "\u2014", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 4, ctx_r2.getLineLoss(line_r2)), " ");
  }
}
function WriteOffFormComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24);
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
    \u0275\u0275conditionalCreate(10, WriteOffFormComponent_For_25_Conditional_10_Template, 12, 6);
    \u0275\u0275elementStart(11, "div", 31)(12, "button", 32);
    \u0275\u0275listener("click", function WriteOffFormComponent_For_25_Template_button_click_12_listener() {
      const \u0275$index_44_r4 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeLine(\u0275$index_44_r4));
    });
    \u0275\u0275element(13, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r2 = ctx.$implicit;
    const \u0275$index_44_r4 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("line-row--no-cost", !ctx_r2.canSeeCost());
    \u0275\u0275property("formGroupName", \u0275$index_44_r4);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r2.getLotPlaceholder())("required", true)("options", ctx_r2.getLotOptionsForLine(line_r2))("disabled", ctx_r2.loadingLots())("error", ctx_r2.getLineError(line_r2, "lot"));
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
function WriteOffFormComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 19);
    \u0275\u0275text(2, "Total loss value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, ctx_r2.getTotalLoss()), " ");
  }
}
function WriteOffFormComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-button", 22);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275text(2, " Record write-off ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("loading", ctx_r2.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.SaveIcon)("size", 16);
  }
}
var WriteOffFormComponent = class _WriteOffFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.writeOffService = inject(WriteOffService);
    this.stockService = inject(StockService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.SaveIcon = Save;
    this.Trash2Icon = Trash2;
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
    this.availableLots = signal([], ...ngDevMode ? [{ debugName: "availableLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSave = computed(() => this.permissionService.can("stock", "create"), ...ngDevMode ? [{ debugName: "canSave" }] : (
      /* istanbul ignore next */
      []
    ));
    this.reasonOptions = [
      { label: "Damaged", value: "damaged" },
      { label: "Expired", value: "expired" },
      { label: "Other", value: "other" }
    ];
    this.form = this.fb.group({
      date: [this.todayIso(), [Validators.required]],
      reason: ["damaged", [Validators.required]],
      note: [""],
      lines: this.fb.array([this.createLineGroup()])
    });
  }
  get linesArray() {
    return this.form.controls.lines;
  }
  ngOnInit() {
    this.loadLots();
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
      label: formatWriteOffLotOptionLabel(lot),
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
  getLotUnitCost(line) {
    const lot = this.getSelectedLot(line);
    if (!lot) {
      return 0;
    }
    return Math.round(lot.landedUnitCost ?? lot.unitCost ?? 0);
  }
  getLineLoss(line) {
    const qty = Number(line.controls["quantity"].value) || 0;
    return qty * this.getLotUnitCost(line);
  }
  getTotalQuantity() {
    return this.linesArray.controls.reduce((sum, line) => sum + (Number(line.controls["quantity"].value) || 0), 0);
  }
  getTotalLoss() {
    return this.linesArray.controls.reduce((sum, line) => sum + this.getLineLoss(line), 0);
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
    if (this.loadingLots()) {
      return "Loading lots...";
    }
    if (this.availableLots().length === 0) {
      return "No in-stock lots available";
    }
    return "Select lot";
  }
  getFieldError(field) {
    const control = this.form.controls[field];
    if (!control || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return field === "date" ? "Write-off date is required" : "Reason is required";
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
      reason: raw.reason || "damaged",
      note: raw.note?.trim() || void 0,
      lines
    };
    this.saving.set(true);
    this.writeOffService.createWriteOff(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data?._id) {
          this.uiService.success(res.message || "Write-off recorded");
          void this.router.navigate(["/stock/write-offs", res.data._id]);
        } else if (res.success) {
          this.uiService.success(res.message || "Write-off recorded");
          void this.router.navigate(["/stock/write-offs"]);
        } else {
          this.uiService.error(res.message || "Could not record write-off");
        }
      },
      error: (err) => {
        this.saving.set(false);
        const message = err?.error?.message || "Failed to record write-off. Please try again.";
        this.uiService.error(message);
      }
    });
  }
  goBack() {
    void this.router.navigate(["/stock/write-offs"]);
  }
  loadLots() {
    this.loadingLots.set(true);
    this.stockService.getAllLots({ onlyInStock: true, page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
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
        this.uiService.error("Could not load available lots");
      }
    });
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
    this.\u0275fac = function WriteOffFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WriteOffFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WriteOffFormComponent, selectors: [["app-write-off-form"]], decls: 37, vars: 13, consts: [[1, "page"], ["title", "New write-off", "subtitle", "Select lots, quantities, and reason to write off damaged or expired stock"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "wo-form", 3, "ngSubmit", "formGroup"], [1, "wo-card"], [1, "wo-card__title"], [1, "form-grid"], ["label", "Write-off date", "formControlName", "date", 3, "required", "error"], ["label", "Reason", "placeholder", "Select reason", "formControlName", "reason", 3, "required", "options", "error"], [1, "field-block"], ["for", "wo-note", 1, "field-label"], ["id", "wo-note", "rows", "2", "placeholder", "Optional note about the damaged or expired items", "formControlName", "note", 1, "field-textarea"], [1, "wo-card__header"], ["variant", "secondary", "size", "sm", 3, "clicked"], ["formArrayName", "lines", 1, "lines-list"], [1, "line-row", 3, "line-row--no-cost", "formGroupName"], [1, "wo-summary"], [1, "wo-summary__item"], [1, "wo-summary__label"], [1, "wo-summary__value"], [1, "wo-card__actions"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "line-row", 3, "formGroupName"], [1, "line-row__field", "line-row__lot"], ["label", "Lot", "formControlName", "lot", 3, "placeholder", "required", "options", "disabled", "error"], [1, "line-row__field", "line-row__avail"], [1, "line-stat-label"], [1, "line-stat-value"], [1, "line-row__field", "line-row__qty"], ["label", "Write-off qty", "type", "number", "align", "right", "formControlName", "quantity", 3, "min", "step", "required", "error"], [1, "line-row__remove"], ["type", "button", "title", "Remove lot", "aria-label", "Remove lot", 1, "remove-btn", 3, "click", "disabled"], [1, "line-row__field", "line-row__cost"], [1, "line-row__field", "line-row__total"], [1, "wo-summary__value", "wo-summary__value--strong"]], template: function WriteOffFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function WriteOffFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "form", 4);
        \u0275\u0275listener("ngSubmit", function WriteOffFormComponent_Template_form_ngSubmit_5_listener() {
          return ctx.save();
        });
        \u0275\u0275elementStart(6, "div", 5)(7, "h2", 6);
        \u0275\u0275text(8, "Write-off details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275element(10, "app-date-input", 8)(11, "app-select", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "div", 10)(13, "label", 11);
        \u0275\u0275text(14, "Note");
        \u0275\u0275elementEnd();
        \u0275\u0275element(15, "textarea", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 5)(17, "div", 13)(18, "h2", 6);
        \u0275\u0275text(19, "Write-off lots");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "app-button", 14);
        \u0275\u0275listener("clicked", function WriteOffFormComponent_Template_app_button_clicked_20_listener() {
          return ctx.addLine();
        });
        \u0275\u0275element(21, "lucide-icon", 3);
        \u0275\u0275text(22, " Add lot ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 15);
        \u0275\u0275repeaterCreate(24, WriteOffFormComponent_For_25_Template, 14, 17, "div", 16, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 17)(27, "div", 18)(28, "span", 19);
        \u0275\u0275text(29, "Total write-off qty");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "span", 20);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(32, WriteOffFormComponent_Conditional_32_Template, 6, 3, "div", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "div", 21)(34, "app-button", 2);
        \u0275\u0275listener("clicked", function WriteOffFormComponent_Template_app_button_clicked_34_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(35, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(36, WriteOffFormComponent_Conditional_36_Template, 3, 3, "app-button", 22);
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
        \u0275\u0275property("required", true)("options", ctx.reasonOptions)("error", ctx.getFieldError("reason"));
        \u0275\u0275advance(10);
        \u0275\u0275property("img", ctx.PlusIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.linesArray.controls);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.getTotalQuantity());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canSeeCost() ? 32 : -1);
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
      DateInputComponent,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wo-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wo-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wo-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.wo-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(220px, 2.5fr) 90px 110px 110px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row--no-cost[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(240px, 2.5fr) 90px 120px 36px;\n}\n.line-row__avail[_ngcontent-%COMP%], \n.line-row__cost[_ngcontent-%COMP%], \n.line-row__total[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-stat-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-stat-value[_ngcontent-%COMP%] {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn[_ngcontent-%COMP%]:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.wo-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.wo-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.wo-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wo-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.wo-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.wo-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 900px) {\n  .line-row[_ngcontent-%COMP%], \n   .line-row--no-cost[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__lot[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n  }\n  .line-row__avail[_ngcontent-%COMP%], \n   .line-row__cost[_ngcontent-%COMP%], \n   .line-row__total[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .line-row__remove[_ngcontent-%COMP%] {\n    justify-content: flex-end;\n    padding-top: 0;\n  }\n}\n/*# sourceMappingURL=write-off-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WriteOffFormComponent, [{
    type: Component,
    args: [{ selector: "app-write-off-form", standalone: true, imports: [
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
    title="New write-off"
    subtitle="Select lots, quantities, and reason to write off damaged or expired stock"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back
    </app-button>
  </app-page-header>

  <form class="wo-form" [formGroup]="form" (ngSubmit)="save()">
    <div class="wo-card">
      <h2 class="wo-card__title">Write-off details</h2>

      <div class="form-grid">
        <app-date-input
          label="Write-off date"
          [required]="true"
          [error]="getFieldError('date')"
          formControlName="date"
        />

        <app-select
          label="Reason"
          placeholder="Select reason"
          [required]="true"
          [options]="reasonOptions"
          [error]="getFieldError('reason')"
          formControlName="reason"
        />
      </div>

      <div class="field-block">
        <label class="field-label" for="wo-note">Note</label>
        <textarea
          id="wo-note"
          class="field-textarea"
          rows="2"
          placeholder="Optional note about the damaged or expired items"
          formControlName="note"
        ></textarea>
      </div>
    </div>

    <div class="wo-card">
      <div class="wo-card__header">
        <h2 class="wo-card__title">Write-off lots</h2>
        <app-button variant="secondary" size="sm" (clicked)="addLine()">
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
                [disabled]="loadingLots()"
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
                label="Write-off qty"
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
                <span class="line-stat-label">Unit cost</span>
                <span class="line-stat-value">
                  {{ getSelectedLot(line) ? (getLotUnitCost(line) | taka) : '\u2014' }}
                </span>
              </div>

              <div class="line-row__field line-row__total">
                <span class="line-stat-label">Loss value</span>
                <span class="line-stat-value">
                  {{ getLineLoss(line) | taka }}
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

      <div class="wo-summary">
        <div class="wo-summary__item">
          <span class="wo-summary__label">Total write-off qty</span>
          <span class="wo-summary__value">{{ getTotalQuantity() }}</span>
        </div>
        @if (canSeeCost()) {
          <div class="wo-summary__item">
            <span class="wo-summary__label">Total loss value</span>
            <span class="wo-summary__value wo-summary__value--strong">
              {{ getTotalLoss() | taka }}
            </span>
          </div>
        }
      </div>

      <div class="wo-card__actions">
        <app-button variant="secondary" (clicked)="goBack()">
          Cancel
        </app-button>
        @if (canSave()) {
          <app-button type="submit" variant="primary" [loading]="saving()">
            <lucide-icon [img]="SaveIcon" [size]="16" />
            Record write-off
          </app-button>
        }
      </div>
    </div>
  </form>
</section>
`, styles: ["/* src/app/pages/write-off/write-off-form/write-off-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wo-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wo-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wo-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.wo-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row {\n  display: grid;\n  grid-template-columns: minmax(220px, 2.5fr) 90px 110px 110px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row--no-cost {\n  grid-template-columns: minmax(240px, 2.5fr) 90px 120px 36px;\n}\n.line-row__avail,\n.line-row__cost,\n.line-row__total {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-stat-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-stat-value {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.wo-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.wo-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.wo-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wo-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.wo-summary__value--strong {\n  font-weight: 700;\n}\n.wo-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 900px) {\n  .line-row,\n  .line-row--no-cost {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__lot {\n    grid-column: 1/-1;\n  }\n  .line-row__avail,\n  .line-row__cost,\n  .line-row__total {\n    align-items: flex-start;\n  }\n  .line-row__remove {\n    justify-content: flex-end;\n    padding-top: 0;\n  }\n}\n/*# sourceMappingURL=write-off-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WriteOffFormComponent, { className: "WriteOffFormComponent", filePath: "src/app/pages/write-off/write-off-form/write-off-form.component.ts", lineNumber: 68 });
})();
export {
  WriteOffFormComponent
};
//# sourceMappingURL=chunk-ZIWZH4NC.js.map
