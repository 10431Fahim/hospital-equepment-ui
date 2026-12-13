import {
  PurchaseOrderService
} from "./chunk-X265Q72D.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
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

// src/app/pages/purchase-order/purchase-order-form/purchase-order-form.component.ts
function PurchaseOrderFormComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading purchase order...");
    \u0275\u0275elementEnd();
  }
}
function PurchaseOrderFormComponent_Conditional_6_For_21_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "app-input", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 37)(3, "span", 38);
    \u0275\u0275text(4, "Line total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 39);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("step", 1)("error", ctx_r1.getLineError(line_r4, "expectedUnitPrice"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, ctx_r1.getLineTotal(line_r4)), " ");
  }
}
function PurchaseOrderFormComponent_Conditional_6_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27);
    \u0275\u0275element(2, "app-select", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 29);
    \u0275\u0275element(4, "app-select", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 31);
    \u0275\u0275element(6, "app-input", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, PurchaseOrderFormComponent_Conditional_6_For_21_Conditional_7_Template, 8, 6);
    \u0275\u0275elementStart(8, "div", 33)(9, "button", 34);
    \u0275\u0275listener("click", function PurchaseOrderFormComponent_Conditional_6_For_21_Template_button_click_9_listener() {
      const \u0275$index_51_r5 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeLine(\u0275$index_51_r5));
    });
    \u0275\u0275element(10, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r4 = ctx.$implicit;
    const \u0275$index_51_r5 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("line-row--no-cost", !ctx_r1.canSeeCost());
    \u0275\u0275property("formGroupName", \u0275$index_51_r5);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("options", ctx_r1.productOptions())("error", ctx_r1.getLineError(line_r4, "product"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r1.getVariantPlaceholder(line_r4))("allowEmpty", true)("options", ctx_r1.getVariantOptions(line_r4))("disabled", ctx_r1.getVariantOptions(line_r4).length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("min", 1)("step", 1)("required", true)("error", ctx_r1.getLineError(line_r4, "quantity"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.linesArray.length <= 1);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.Trash2Icon)("size", 15);
  }
}
function PurchaseOrderFormComponent_Conditional_6_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 22);
    \u0275\u0275text(2, "Expected total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, ctx_r1.getTotalAmount()), " ");
  }
}
function PurchaseOrderFormComponent_Conditional_6_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-button", 25);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEditMode() ? "Save changes" : "Create purchase order", " ");
  }
}
function PurchaseOrderFormComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 6);
    \u0275\u0275listener("ngSubmit", function PurchaseOrderFormComponent_Conditional_6_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "h2", 8);
    \u0275\u0275text(3, "Order details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9);
    \u0275\u0275element(5, "app-date-input", 10)(6, "app-select", 11)(7, "app-date-input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 13)(9, "label", 14);
    \u0275\u0275text(10, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "textarea", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 7)(13, "div", 16)(14, "h2", 8);
    \u0275\u0275text(15, "Order lines");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "app-button", 17);
    \u0275\u0275listener("clicked", function PurchaseOrderFormComponent_Conditional_6_Template_app_button_clicked_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addLine());
    });
    \u0275\u0275element(17, "lucide-icon", 3);
    \u0275\u0275text(18, " Add line ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 18);
    \u0275\u0275repeaterCreate(20, PurchaseOrderFormComponent_Conditional_6_For_21_Template, 11, 18, "div", 19, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 20)(23, "div", 21)(24, "span", 22);
    \u0275\u0275text(25, "Total quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 23);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(28, PurchaseOrderFormComponent_Conditional_6_Conditional_28_Template, 6, 3, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 24)(30, "app-button", 2);
    \u0275\u0275listener("clicked", function PurchaseOrderFormComponent_Conditional_6_Template_app_button_clicked_30_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(31, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(32, PurchaseOrderFormComponent_Conditional_6_Conditional_32_Template, 3, 4, "app-button", 25);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(5);
    \u0275\u0275property("required", true)("error", ctx_r1.getFieldError("date"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("options", ctx_r1.supplierOptions())("error", ctx_r1.getFieldError("supplier"));
    \u0275\u0275advance(11);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.linesArray.controls);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.getTotalQuantity());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 28 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.canSave() ? 32 : -1);
  }
}
var PurchaseOrderFormComponent = class _PurchaseOrderFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.purchaseOrderService = inject(PurchaseOrderService);
    this.supplierService = inject(SupplierService);
    this.productService = inject(ProductService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.SaveIcon = Save;
    this.Trash2Icon = Trash2;
    this.orderId = signal("", ...ngDevMode ? [{ debugName: "orderId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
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
    this.existingOrder = signal(null, ...ngDevMode ? [{ debugName: "existingOrder" }] : (
      /* istanbul ignore next */
      []
    ));
    this.suppliers = signal([], ...ngDevMode ? [{ debugName: "suppliers" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.variantsByProduct = signal({}, ...ngDevMode ? [{ debugName: "variantsByProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingVariantsFor = signal({}, ...ngDevMode ? [{ debugName: "loadingVariantsFor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditMode = computed(() => Boolean(this.orderId()), ...ngDevMode ? [{ debugName: "isEditMode" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSave = computed(() => this.isEditMode() ? this.permissionService.can("purchaseOrders", "edit") : this.permissionService.can("purchaseOrders", "create"), ...ngDevMode ? [{ debugName: "canSave" }] : (
      /* istanbul ignore next */
      []
    ));
    this.supplierOptions = computed(() => {
      const selectedId = this.form.controls.supplier.value;
      return this.suppliers().filter((s) => s.isActive || s._id === selectedId).sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({
        label: s.isActive ? s.name : `${s.name} (Inactive)`,
        value: s._id
      }));
    }, ...ngDevMode ? [{ debugName: "supplierOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = computed(() => {
      const selectedIds = new Set(this.linesArray.controls.map((c) => c.controls["product"].value).filter(Boolean));
      return this.products().filter((p) => p.isActive || selectedIds.has(p._id)).sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({
        label: p.code ? `${p.name} (${p.code})` : p.name,
        value: p._id
      }));
    }, ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.group({
      date: [this.todayIso(), [Validators.required]],
      supplier: ["", [Validators.required]],
      expectedDate: [""],
      note: [""],
      lines: this.fb.array([this.createLineGroup()])
    });
  }
  get linesArray() {
    return this.form.controls.lines;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.orderId.set(id);
    this.loadLookups(id);
  }
  createLineGroup(initial) {
    const group = this.fb.group({
      product: [initial?.product ?? "", [Validators.required]],
      variant: [initial?.variant ?? ""],
      quantity: [
        initial?.quantity ?? 1,
        [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]
      ],
      expectedUnitPrice: [
        initial?.expectedUnitPrice ?? 0,
        [Validators.min(0), Validators.pattern(/^\d+$/)]
      ]
    });
    group.controls.product.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((productId) => {
      group.controls.variant.setValue("", { emitEvent: false });
      if (productId) {
        this.ensureVariantsLoaded(productId);
      }
    });
    return group;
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
  getVariantOptions(line) {
    const productId = line.controls["product"].value;
    if (!productId) {
      return [];
    }
    const variants = this.variantsByProduct()[productId] ?? [];
    const currentVariantId = line.controls["variant"].value;
    return variants.filter((v) => v.isActive || v._id === currentVariantId).map((v) => ({
      label: v.sku ? `${v.sizeLabel} (${v.sku})` : v.sizeLabel,
      value: v._id
    }));
  }
  getVariantPlaceholder(line) {
    const productId = line.controls["product"].value;
    if (!productId) {
      return "Select product first";
    }
    if (this.loadingVariantsFor()[productId]) {
      return "Loading sizes...";
    }
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.length > 0 ? "Optional size" : "No sizes";
  }
  getLineTotal(line) {
    const qty = Number(line.controls["quantity"].value) || 0;
    const price = Number(line.controls["expectedUnitPrice"].value) || 0;
    return qty * price;
  }
  getTotalQuantity() {
    return this.linesArray.controls.reduce((sum, line) => sum + (Number(line.controls["quantity"].value) || 0), 0);
  }
  getTotalAmount() {
    return this.linesArray.controls.reduce((sum, line) => sum + this.getLineTotal(line), 0);
  }
  getFieldError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.invalid || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return controlName === "supplier" ? "Supplier is required." : "Order date is required.";
    }
    return "";
  }
  getLineError(line, field) {
    const control = line.controls[field];
    if (!control.invalid || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return field === "product" ? "Product is required." : "Required.";
    }
    if (control.hasError("min")) {
      return field === "quantity" ? "Min 1." : "Min 0.";
    }
    if (control.hasError("pattern")) {
      return "Whole number only.";
    }
    return "";
  }
  save() {
    this.submitted.set(true);
    if (!this.canSave() || this.saving()) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.uiService.error("Please fix the highlighted fields.");
      return;
    }
    const raw = this.form.getRawValue();
    const lines = this.linesArray.controls.map((line) => {
      const entry = {
        product: String(line.controls["product"].value),
        variant: line.controls["variant"].value ? String(line.controls["variant"].value) : null,
        quantity: Math.max(1, Math.round(Number(line.controls["quantity"].value)))
      };
      if (this.canSeeCost()) {
        entry.expectedUnitPrice = Math.max(0, Math.round(Number(line.controls["expectedUnitPrice"].value) || 0));
      }
      return entry;
    });
    const payload = {
      date: raw.date || void 0,
      supplier: String(raw.supplier),
      expectedDate: raw.expectedDate ? raw.expectedDate : null,
      lines,
      note: raw.note?.trim() ?? ""
    };
    this.saving.set(true);
    const request$ = this.isEditMode() ? this.purchaseOrderService.updatePurchaseOrder(this.orderId(), payload) : this.purchaseOrderService.createPurchaseOrder(payload);
    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.uiService.success(res.message || (this.isEditMode() ? "Purchase order updated" : "Purchase order created"));
          void this.router.navigate(["/purchase/orders", res.data._id]);
        } else {
          this.uiService.error(res.message || "Could not save purchase order");
        }
      },
      error: (err) => {
        this.saving.set(false);
        const msg = err?.error?.message || "Failed to save purchase order. Please try again.";
        this.uiService.error(Array.isArray(msg) ? msg.join(", ") : String(msg));
      }
    });
  }
  goBack() {
    if (this.isEditMode()) {
      void this.router.navigate(["/purchase/orders", this.orderId()]);
    } else {
      void this.router.navigate(["/purchase/orders"]);
    }
  }
  loadLookups(orderId) {
    this.loading.set(true);
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({ page: 1, pageSize: 200 }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ suppliers, products }) => {
        if (suppliers.success && Array.isArray(suppliers.data)) {
          this.suppliers.set(suppliers.data);
        }
        if (products.success && Array.isArray(products.data)) {
          this.products.set(products.data);
        }
        if (orderId) {
          this.loadExistingOrder(orderId);
        } else {
          this.loading.set(false);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load suppliers or products");
      }
    });
  }
  loadExistingOrder(id) {
    this.purchaseOrderService.getPurchaseOrderById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (!res.success || !res.data) {
          this.uiService.error("Purchase order not found");
          void this.router.navigate(["/purchase/orders"]);
          return;
        }
        const order = res.data;
        if (order.status !== "open") {
          this.uiService.info("Only open purchase orders can be edited.");
          void this.router.navigate(["/purchase/orders", order._id]);
          return;
        }
        this.existingOrder.set(order);
        const supplierId = typeof order.supplier === "string" ? order.supplier : order.supplier?._id ?? "";
        this.form.patchValue({
          date: this.toIsoDate(order.date),
          supplier: supplierId,
          expectedDate: order.expectedDate ? this.toIsoDate(order.expectedDate) : "",
          note: order.note ?? ""
        });
        this.linesArray.clear();
        const lines = order.lines || [];
        if (lines.length === 0) {
          this.linesArray.push(this.createLineGroup());
        } else {
          for (const line of lines) {
            const productId = typeof line.product === "string" ? line.product : line.product?._id ?? "";
            const variantId = typeof line.variant === "string" ? line.variant : line.variant?._id ?? "";
            if (productId) {
              this.ensureVariantsLoaded(productId);
            }
            this.linesArray.push(this.createLineGroup({
              product: productId,
              variant: variantId,
              quantity: line.quantity,
              expectedUnitPrice: line.expectedUnitPrice ?? 0
            }));
          }
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load purchase order");
        void this.router.navigate(["/purchase/orders"]);
      }
    });
  }
  ensureVariantsLoaded(productId) {
    if (this.variantsByProduct()[productId] !== void 0 || this.loadingVariantsFor()[productId]) {
      return;
    }
    this.loadingVariantsFor.update((prev) => __spreadProps(__spreadValues({}, prev), { [productId]: true }));
    this.productService.getVariantsByProduct(productId, { page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingVariantsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: false
        }));
        this.variantsByProduct.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: res.success && Array.isArray(res.data) ? res.data : []
        }));
      },
      error: () => {
        this.loadingVariantsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: false
        }));
        this.variantsByProduct.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: []
        }));
      }
    });
  }
  todayIso() {
    const now = /* @__PURE__ */ new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  toIsoDate(value) {
    if (!value) {
      return "";
    }
    return value.slice(0, 10);
  }
  static {
    this.\u0275fac = function PurchaseOrderFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseOrderFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseOrderFormComponent, selectors: [["app-purchase-order-form"]], decls: 7, vars: 5, consts: [[1, "page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "loading-card"], [1, "po-form", 3, "formGroup"], [1, "po-form", 3, "ngSubmit", "formGroup"], [1, "po-card"], [1, "po-card__title"], [1, "form-grid"], ["label", "Order date", "formControlName", "date", 3, "required", "error"], ["label", "Supplier", "placeholder", "Select supplier", "formControlName", "supplier", 3, "required", "options", "error"], ["label", "Expected delivery date", "formControlName", "expectedDate"], [1, "field-block"], ["for", "po-note", 1, "field-label"], ["id", "po-note", "rows", "2", "placeholder", "Optional instructions or reference", "formControlName", "note", 1, "field-textarea"], [1, "po-card__header"], ["variant", "secondary", "size", "sm", 3, "clicked"], ["formArrayName", "lines", 1, "lines-list"], [1, "line-row", 3, "line-row--no-cost", "formGroupName"], [1, "po-summary"], [1, "po-summary__item"], [1, "po-summary__label"], [1, "po-summary__value"], [1, "po-card__actions"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "line-row", 3, "formGroupName"], [1, "line-row__field", "line-row__product"], ["label", "Product", "placeholder", "Select product", "formControlName", "product", 3, "required", "options", "error"], [1, "line-row__field", "line-row__variant"], ["label", "Size", "formControlName", "variant", 3, "placeholder", "allowEmpty", "options", "disabled"], [1, "line-row__field", "line-row__qty"], ["label", "Quantity", "type", "number", "align", "right", "formControlName", "quantity", 3, "min", "step", "required", "error"], [1, "line-row__remove"], ["type", "button", "title", "Remove line", "aria-label", "Remove line", 1, "remove-btn", 3, "click", "disabled"], [1, "line-row__field", "line-row__price"], ["label", "Expected price (\u09F3)", "type", "number", "align", "right", "formControlName", "expectedUnitPrice", 3, "min", "step", "error"], [1, "line-row__field", "line-row__total"], [1, "line-total-label"], [1, "line-total-value"], [1, "po-summary__value", "po-summary__value--strong"]], template: function PurchaseOrderFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function PurchaseOrderFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(5, PurchaseOrderFormComponent_Conditional_5_Template, 2, 0, "div", 4)(6, PurchaseOrderFormComponent_Conditional_6_Template, 33, 11, "form", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.isEditMode() ? "Edit " + (((tmp_0_0 = ctx.existingOrder()) == null ? null : tmp_0_0.orderNo) || "purchase order") : "New purchase order")("subtitle", ctx.isEditMode() ? "Update supplier, expected date, or order lines" : "Select a supplier and add the products to order");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 5 : 6);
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.po-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.po-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.po-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.po-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(180px, 2fr) minmax(140px, 1.4fr) 110px 140px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row--no-cost[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(200px, 2fr) minmax(150px, 1.4fr) 120px 36px;\n}\n.line-row__total[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-total-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-total-value[_ngcontent-%COMP%] {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn[_ngcontent-%COMP%]:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.po-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.po-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.po-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.po-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.po-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.po-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 960px) {\n  .line-row[_ngcontent-%COMP%], \n   .line-row--no-cost[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__product[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n  }\n  .line-row__total[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .line-row__remove[_ngcontent-%COMP%] {\n    padding-top: 0;\n    justify-content: flex-end;\n    grid-column: 1/-1;\n  }\n}\n@media (max-width: 600px) {\n  .line-row[_ngcontent-%COMP%], \n   .line-row--no-cost[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-order-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseOrderFormComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-order-form", standalone: true, imports: [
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
    [title]="isEditMode() ? ('Edit ' + (existingOrder()?.orderNo || 'purchase order')) : 'New purchase order'"
    [subtitle]="isEditMode() ? 'Update supplier, expected date, or order lines' : 'Select a supplier and add the products to order'"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back
    </app-button>
  </app-page-header>

  @if (loading()) {
    <div class="loading-card">Loading purchase order...</div>
  } @else {
    <form class="po-form" [formGroup]="form" (ngSubmit)="save()">
      <div class="po-card">
        <h2 class="po-card__title">Order details</h2>

        <div class="form-grid">
          <app-date-input
            label="Order date"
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

          <app-date-input
            label="Expected delivery date"
            formControlName="expectedDate"
          />
        </div>

        <div class="field-block">
          <label class="field-label" for="po-note">Note</label>
          <textarea
            id="po-note"
            class="field-textarea"
            rows="2"
            placeholder="Optional instructions or reference"
            formControlName="note"
          ></textarea>
        </div>
      </div>

      <div class="po-card">
        <div class="po-card__header">
          <h2 class="po-card__title">Order lines</h2>
          <app-button variant="secondary" size="sm" (clicked)="addLine()">
            <lucide-icon [img]="PlusIcon" [size]="15" />
            Add line
          </app-button>
        </div>

        <div class="lines-list" formArrayName="lines">
          @for (line of linesArray.controls; track $index; let i = $index) {
            <div
              class="line-row"
              [class.line-row--no-cost]="!canSeeCost()"
              [formGroupName]="i"
            >
              <div class="line-row__field line-row__product">
                <app-select
                  label="Product"
                  placeholder="Select product"
                  [required]="true"
                  [options]="productOptions()"
                  [error]="getLineError(line, 'product')"
                  formControlName="product"
                />
              </div>

              <div class="line-row__field line-row__variant">
                <app-select
                  label="Size"
                  [placeholder]="getVariantPlaceholder(line)"
                  [allowEmpty]="true"
                  [options]="getVariantOptions(line)"
                  [disabled]="getVariantOptions(line).length === 0"
                  formControlName="variant"
                />
              </div>

              <div class="line-row__field line-row__qty">
                <app-input
                  label="Quantity"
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
                <div class="line-row__field line-row__price">
                  <app-input
                    label="Expected price (\u09F3)"
                    type="number"
                    align="right"
                    [min]="0"
                    [step]="1"
                    [error]="getLineError(line, 'expectedUnitPrice')"
                    formControlName="expectedUnitPrice"
                  />
                </div>

                <div class="line-row__field line-row__total">
                  <span class="line-total-label">Line total</span>
                  <span class="line-total-value">
                    {{ getLineTotal(line) | taka }}
                  </span>
                </div>
              }

              <div class="line-row__remove">
                <button
                  type="button"
                  class="remove-btn"
                  title="Remove line"
                  aria-label="Remove line"
                  [disabled]="linesArray.length <= 1"
                  (click)="removeLine(i)"
                >
                  <lucide-icon [img]="Trash2Icon" [size]="15" />
                </button>
              </div>
            </div>
          }
        </div>

        <div class="po-summary">
          <div class="po-summary__item">
            <span class="po-summary__label">Total quantity</span>
            <span class="po-summary__value">{{ getTotalQuantity() }}</span>
          </div>
          @if (canSeeCost()) {
            <div class="po-summary__item">
              <span class="po-summary__label">Expected total</span>
              <span class="po-summary__value po-summary__value--strong">
                {{ getTotalAmount() | taka }}
              </span>
            </div>
          }
        </div>

        <div class="po-card__actions">
          <app-button variant="secondary" (clicked)="goBack()">
            Cancel
          </app-button>
          @if (canSave()) {
            <app-button
              type="submit"
              variant="primary"
              [loading]="saving()"
            >
              <lucide-icon [img]="SaveIcon" [size]="16" />
              {{ isEditMode() ? 'Save changes' : 'Create purchase order' }}
            </app-button>
          }
        </div>
      </div>
    </form>
  }
</section>
`, styles: ["/* src/app/pages/purchase-order/purchase-order-form/purchase-order-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.po-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.po-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.po-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.po-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.lines-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.line-row {\n  display: grid;\n  grid-template-columns: minmax(180px, 2fr) minmax(140px, 1.4fr) 110px 140px 120px 36px;\n  gap: var(--space-3);\n  align-items: start;\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.line-row--no-cost {\n  grid-template-columns: minmax(200px, 2fr) minmax(150px, 1.4fr) 120px 36px;\n}\n.line-row__total {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: var(--space-1);\n}\n.line-total-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.line-total-value {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.line-row__remove {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-top: 22px;\n}\n.remove-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.remove-btn:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.remove-btn:disabled {\n  color: var(--color-muted);\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.po-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.po-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.po-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.po-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.po-summary__value--strong {\n  font-weight: 700;\n}\n.po-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 960px) {\n  .line-row,\n  .line-row--no-cost {\n    grid-template-columns: 1fr 1fr;\n  }\n  .line-row__product {\n    grid-column: 1/-1;\n  }\n  .line-row__total {\n    align-items: flex-start;\n  }\n  .line-row__remove {\n    padding-top: 0;\n    justify-content: flex-end;\n    grid-column: 1/-1;\n  }\n}\n@media (max-width: 600px) {\n  .line-row,\n  .line-row--no-cost {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-order-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseOrderFormComponent, { className: "PurchaseOrderFormComponent", filePath: "src/app/pages/purchase-order/purchase-order-form/purchase-order-form.component.ts", lineNumber: 71 });
})();
export {
  PurchaseOrderFormComponent
};
//# sourceMappingURL=chunk-PD3ZXFW3.js.map
