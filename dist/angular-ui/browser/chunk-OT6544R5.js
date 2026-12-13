import {
  QuotationService
} from "./chunk-HGLYQGIW.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  DoctorService
} from "./chunk-23AERSVM.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
  DateInputComponent,
  DefaultValueAccessor,
  FormsModule,
  InputComponent,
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
  Plus,
  Save,
  Trash2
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
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/quotation/quotation-form/quotation-form.component.ts
function QuotationFormComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading quotation form...");
    \u0275\u0275elementEnd();
  }
}
function QuotationFormComponent_Conditional_7_For_34_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 36);
    \u0275\u0275listener("clicked", function QuotationFormComponent_Conditional_7_For_34_Conditional_13_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r5);
      const $index_r4 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeLine($index_r4));
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.Trash2Icon)("size", 15);
  }
}
function QuotationFormComponent_Conditional_7_For_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 28)(2, "app-select", 29);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_For_34_Template_app_select_valueChange_2_listener($event) {
      const $index_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onProductChange($index_r4, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td", 30)(4, "app-select", 31);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_For_34_Template_app_select_valueChange_4_listener($event) {
      const $index_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onVariantChange($index_r4, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td", 20)(6, "input", 32);
    \u0275\u0275listener("ngModelChange", function QuotationFormComponent_Conditional_7_For_34_Template_input_ngModelChange_6_listener($event) {
      const $index_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateLine($index_r4, { quantity: $event }));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td", 20)(8, "input", 33);
    \u0275\u0275listener("ngModelChange", function QuotationFormComponent_Conditional_7_For_34_Template_input_ngModelChange_8_listener($event) {
      const $index_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateLine($index_r4, { unitPrice: $event }));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td", 34);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 20);
    \u0275\u0275conditionalCreate(13, QuotationFormComponent_Conditional_7_For_34_Conditional_13_Template, 2, 2, "app-button", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("options", ctx_r1.productOptions())("value", line_r6.product);
    \u0275\u0275advance(2);
    \u0275\u0275property("options", ctx_r1.getVariantOptions(line_r6.product))("value", line_r6.variant);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", line_r6.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", line_r6.unitPrice);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, (line_r6.quantity || 0) * (line_r6.unitPrice || 0)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.lines().length > 1 ? 13 : -1);
  }
}
function QuotationFormComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "div", 6)(2, "app-date-input", 7);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_date_input_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.date = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-date-input", 8);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_date_input_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.validUntil = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-select", 9);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_select_valueChange_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.hospitalId = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-select", 10);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_select_valueChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.doctorId = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 11);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_input_valueChange_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.patientName = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-input", 12);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_input_valueChange_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.patientId = $event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 13)(9, "app-input", 14);
    \u0275\u0275listener("valueChange", function QuotationFormComponent_Conditional_7_Template_app_input_valueChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.note = $event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 15)(11, "h2", 16);
    \u0275\u0275text(12, "Quotation lines");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "app-button", 17);
    \u0275\u0275listener("clicked", function QuotationFormComponent_Conditional_7_Template_app_button_clicked_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addLine());
    });
    \u0275\u0275element(14, "lucide-icon", 3);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Add line");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 18)(18, "table", 19)(19, "thead")(20, "tr")(21, "th");
    \u0275\u0275text(22, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th");
    \u0275\u0275text(24, "Size / Variant");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th", 20);
    \u0275\u0275text(26, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th", 20);
    \u0275\u0275text(28, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "th", 20);
    \u0275\u0275text(30, "Line total");
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "tbody");
    \u0275\u0275repeaterCreate(33, QuotationFormComponent_Conditional_7_For_34_Template, 14, 10, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 21)(36, "div", 22)(37, "span", 23);
    \u0275\u0275text(38, "Total quoted amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 24);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 25)(43, "app-button", 26);
    \u0275\u0275listener("clicked", function QuotationFormComponent_Conditional_7_Template_app_button_clicked_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(44, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "app-button", 27);
    \u0275\u0275listener("clicked", function QuotationFormComponent_Conditional_7_Template_app_button_clicked_45_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275element(46, "lucide-icon", 3);
    \u0275\u0275elementStart(47, "span");
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.date);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.validUntil);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("options", ctx_r1.hospitalOptions())("value", ctx_r1.hospitalId);
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.doctorOptions())("value", ctx_r1.doctorId);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.patientName);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.patientId);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.note);
    \u0275\u0275advance(5);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 14);
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r1.lines());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 17, ctx_r1.totalAmount()));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.saving() ? "Saving..." : "Save quotation");
  }
}
var QuotationFormComponent = class _QuotationFormComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.quotationService = inject(QuotationService);
    this.hospitalService = inject(HospitalService);
    this.doctorService = inject(DoctorService);
    this.productService = inject(ProductService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.Trash2Icon = Trash2;
    this.SaveIcon = Save;
    this.editId = signal(null, ...ngDevMode ? [{ debugName: "editId" }] : (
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
    this.hospitals = signal([], ...ngDevMode ? [{ debugName: "hospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doctors = signal([], ...ngDevMode ? [{ debugName: "doctors" }] : (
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
    this.lines = signal([this.emptyLine()], ...ngDevMode ? [{ debugName: "lines" }] : (
      /* istanbul ignore next */
      []
    ));
    this.date = this.todayIso();
    this.validUntil = "";
    this.hospitalId = "";
    this.doctorId = "";
    this.patientName = "";
    this.patientId = "";
    this.note = "";
    this.hospitalOptions = computed(() => [...this.hospitals()].sort((a, b) => a.name.localeCompare(b.name)).map((h) => ({ value: h._id, label: h.shortName || h.name })), ...ngDevMode ? [{ debugName: "hospitalOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doctorOptions = computed(() => [...this.doctors()].sort((a, b) => a.name.localeCompare(b.name)).map((d) => ({ value: d._id, label: d.name })), ...ngDevMode ? [{ debugName: "doctorOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = computed(() => [...this.products()].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ value: p._id, label: p.name })), ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalAmount = computed(() => this.lines().reduce((sum, l) => sum + Number(l.quantity || 0) * Number(l.unitPrice || 0), 0), ...ngDevMode ? [{ debugName: "totalAmount" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    this.editId.set(id);
    this.loading.set(true);
    forkJoin({
      hospitals: this.hospitalService.getAllHospitals({ page: 1, pageSize: 200 }),
      doctors: this.doctorService.getAllDoctors({ page: 1, pageSize: 200 }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ hospitals, doctors, products }) => {
        this.hospitals.set(hospitals.data ?? []);
        this.doctors.set(doctors.data ?? []);
        this.products.set(products.data ?? []);
        if (id) {
          this.loadQuotation(id);
        } else {
          this.loading.set(false);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load reference data.");
      }
    });
  }
  loadQuotation(id) {
    this.quotationService.getQuotationById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          const q = res.data;
          this.date = q.date ? q.date.slice(0, 10) : this.todayIso();
          this.validUntil = q.validUntil ? q.validUntil.slice(0, 10) : "";
          this.hospitalId = typeof q.hospital === "string" ? q.hospital : q.hospital?._id || "";
          this.doctorId = !q.doctor ? "" : typeof q.doctor === "string" ? q.doctor : q.doctor._id;
          this.patientName = q.patientName || "";
          this.patientId = q.patientId || "";
          this.note = q.note || "";
          this.lines.set((q.lines ?? []).map((l) => {
            const productId = typeof l.product === "string" ? l.product : l.product?._id || "";
            if (productId) {
              this.loadVariants(productId);
            }
            return {
              product: productId,
              variant: !l.variant ? "" : typeof l.variant === "string" ? l.variant : l.variant._id,
              sizeLabel: l.sizeLabel || "",
              quantity: Number(l.quantity || 1),
              unitPrice: Number(l.unitPrice || 0)
            };
          }));
        } else {
          this.uiService.error(res.message || "Quotation not found.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load quotation.");
      }
    });
  }
  loadVariants(productId) {
    if (!productId || this.variantsByProduct()[productId])
      return;
    this.productService.getVariantsByProduct(productId, { page: 1, pageSize: 200, isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.variantsByProduct.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: res.data ?? []
        }));
      }
    });
  }
  getVariantOptions(productId) {
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.map((v) => ({
      value: v._id,
      label: v.sizeLabel || "Default"
    }));
  }
  onProductChange(index, productId) {
    const product = this.products().find((p) => p._id === productId);
    const defaultPrice = Number(product?.defaultSellingPrice ?? 0);
    if (productId) {
      this.loadVariants(productId);
    }
    this.lines.update((rows) => rows.map((r, i) => i === index ? __spreadProps(__spreadValues({}, r), {
      product: productId,
      variant: "",
      sizeLabel: "",
      unitPrice: defaultPrice
    }) : r));
  }
  onVariantChange(index, variantId) {
    const line = this.lines()[index];
    const variants = this.variantsByProduct()[line?.product ?? ""] ?? [];
    const variant = variants.find((v) => v._id === variantId);
    this.lines.update((rows) => rows.map((r, i) => i === index ? __spreadProps(__spreadValues({}, r), {
      variant: variantId,
      sizeLabel: variant?.sizeLabel || ""
    }) : r));
  }
  updateLine(index, patch) {
    this.lines.update((rows) => rows.map((r, i) => i === index ? __spreadValues(__spreadValues({}, r), patch) : r));
  }
  addLine() {
    this.lines.update((rows) => [...rows, this.emptyLine()]);
  }
  removeLine(index) {
    if (this.lines().length <= 1)
      return;
    this.lines.update((rows) => rows.filter((_, i) => i !== index));
  }
  save() {
    if (!this.hospitalId) {
      this.uiService.info("Please select a hospital.");
      return;
    }
    const validLines = this.lines().filter((l) => l.product && l.quantity > 0);
    if (!validLines.length) {
      this.uiService.info("Add at least one product line.");
      return;
    }
    const payload = {
      date: this.date || void 0,
      validUntil: this.validUntil || null,
      hospital: this.hospitalId,
      doctor: this.doctorId || null,
      patientName: this.patientName.trim() || void 0,
      patientId: this.patientId.trim() || void 0,
      note: this.note.trim() || void 0,
      lines: validLines.map((l) => ({
        product: l.product,
        variant: l.variant || null,
        sizeLabel: l.sizeLabel || void 0,
        quantity: Math.max(1, Math.floor(Number(l.quantity) || 1)),
        unitPrice: Math.max(0, Math.round(Number(l.unitPrice) || 0))
      }))
    };
    this.saving.set(true);
    const id = this.editId();
    const req$ = id ? this.quotationService.updateQuotation(id, payload) : this.quotationService.addQuotation(payload);
    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.uiService.success(id ? "Quotation updated." : "Quotation saved.");
          this.router.navigate(["/sales/quotations"]);
        } else {
          this.uiService.error(res.message || "Could not save quotation.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save quotation.");
      }
    });
  }
  goBack() {
    this.router.navigate(["/sales/quotations"]);
  }
  emptyLine() {
    return {
      product: "",
      variant: "",
      sizeLabel: "",
      quantity: 1,
      unitPrice: 0
    };
  }
  todayIso() {
    const d = /* @__PURE__ */ new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  static {
    this.\u0275fac = function QuotationFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuotationFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuotationFormComponent, selectors: [["app-quotation-form"]], decls: 8, vars: 4, consts: [[1, "page"], ["subtitle", "Prepare a price quotation for a hospital", 3, "title"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], [1, "surface-card", "loading-box"], [1, "surface-card"], [1, "form-grid"], ["label", "Date", 3, "valueChange", "value"], ["label", "Valid until", 3, "valueChange", "value"], ["label", "Hospital", "placeholder", "Select hospital", 3, "valueChange", "required", "options", "value"], ["label", "Doctor (optional)", "placeholder", "Select doctor", 3, "valueChange", "options", "value"], ["label", "Patient name (optional)", "placeholder", "Patient name", 3, "valueChange", "value"], ["label", "Patient ID (optional)", "placeholder", "Patient ID", 3, "valueChange", "value"], [1, "form-grid__full"], ["label", "Note", "placeholder", "Optional note", 3, "valueChange", "value"], [1, "lines-header"], [1, "section-title"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "table-scroll"], [1, "lines-table"], [1, "num"], [1, "form-footer"], [1, "total-box"], [1, "total-box__label"], [1, "total-box__val", "tabular"], [1, "form-actions"], ["variant", "secondary", 3, "clicked"], ["variant", "primary", 3, "clicked", "disabled"], [1, "col-product"], ["placeholder", "Select product", 3, "valueChange", "options", "value"], [1, "col-variant"], ["placeholder", "Size", 3, "valueChange", "options", "value"], ["type", "number", "min", "1", 1, "num-input", "tabular", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", 1, "num-input", "num-input--price", "tabular", 3, "ngModelChange", "ngModel"], [1, "num", "tabular"], ["variant", "ghost", "size", "sm", "title", "Remove line"], ["variant", "ghost", "size", "sm", "title", "Remove line", 3, "clicked"]], template: function QuotationFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function QuotationFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(6, QuotationFormComponent_Conditional_6_Template, 2, 0, "div", 4)(7, QuotationFormComponent_Conditional_7_Template, 49, 19, "section", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.editId() ? "Edit quotation" : "New quotation");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 6 : 7);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      DateInputComponent,
      SelectComponent,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.loading-box[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin-bottom: var(--space-5);\n}\n@media (max-width: 900px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 600px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.lines-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: var(--space-3);\n}\n.section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.table-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.lines-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.lines-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.lines-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.col-product[_ngcontent-%COMP%] {\n  min-width: 220px;\n}\n.col-variant[_ngcontent-%COMP%] {\n  min-width: 150px;\n}\n.num-input[_ngcontent-%COMP%] {\n  width: 72px;\n  padding: 6px 8px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-align: right;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  background: var(--color-surface);\n}\n.num-input--price[_ngcontent-%COMP%] {\n  width: 110px;\n}\n.form-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-top: var(--space-4);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n  flex-wrap: wrap;\n}\n.total-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.total-box__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.total-box__val[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=quotation-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuotationFormComponent, [{
    type: Component,
    args: [{ selector: "app-quotation-form", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      DateInputComponent,
      SelectComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <app-page-header
    [title]="editId() ? 'Edit quotation' : 'New quotation'"
    subtitle="Prepare a price quotation for a hospital"
  >
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back</span>
    </app-button>
  </app-page-header>

  @if (loading()) {
    <div class="surface-card loading-box">Loading quotation form...</div>
  } @else {
    <section class="surface-card">
      <div class="form-grid">
        <app-date-input
          label="Date"
          [value]="date"
          (valueChange)="date = $event"
        />
        <app-date-input
          label="Valid until"
          [value]="validUntil"
          (valueChange)="validUntil = $event"
        />
        <app-select
          label="Hospital"
          placeholder="Select hospital"
          [required]="true"
          [options]="hospitalOptions()"
          [value]="hospitalId"
          (valueChange)="hospitalId = $event"
        />
        <app-select
          label="Doctor (optional)"
          placeholder="Select doctor"
          [options]="doctorOptions()"
          [value]="doctorId"
          (valueChange)="doctorId = $event"
        />
        <app-input
          label="Patient name (optional)"
          placeholder="Patient name"
          [value]="patientName"
          (valueChange)="patientName = $event"
        />
        <app-input
          label="Patient ID (optional)"
          placeholder="Patient ID"
          [value]="patientId"
          (valueChange)="patientId = $event"
        />
        <div class="form-grid__full">
          <app-input
            label="Note"
            placeholder="Optional note"
            [value]="note"
            (valueChange)="note = $event"
          />
        </div>
      </div>

      <div class="lines-header">
        <h2 class="section-title">Quotation lines</h2>
        <app-button variant="secondary" size="sm" (clicked)="addLine()">
          <lucide-icon [img]="PlusIcon" [size]="14" />
          <span>Add line</span>
        </app-button>
      </div>

      <div class="table-scroll">
        <table class="lines-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size / Variant</th>
              <th class="num">Qty</th>
              <th class="num">Unit price</th>
              <th class="num">Line total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            @for (line of lines(); track $index) {
              <tr>
                <td class="col-product">
                  <app-select
                    placeholder="Select product"
                    [options]="productOptions()"
                    [value]="line.product"
                    (valueChange)="onProductChange($index, $event)"
                  />
                </td>
                <td class="col-variant">
                  <app-select
                    placeholder="Size"
                    [options]="getVariantOptions(line.product)"
                    [value]="line.variant"
                    (valueChange)="onVariantChange($index, $event)"
                  />
                </td>
                <td class="num">
                  <input
                    type="number"
                    class="num-input tabular"
                    min="1"
                    [ngModel]="line.quantity"
                    (ngModelChange)="updateLine($index, { quantity: $event })"
                  />
                </td>
                <td class="num">
                  <input
                    type="number"
                    class="num-input num-input--price tabular"
                    min="0"
                    [ngModel]="line.unitPrice"
                    (ngModelChange)="updateLine($index, { unitPrice: $event })"
                  />
                </td>
                <td class="num tabular">
                  {{ (line.quantity || 0) * (line.unitPrice || 0) | taka }}
                </td>
                <td class="num">
                  @if (lines().length > 1) {
                    <app-button
                      variant="ghost"
                      size="sm"
                      title="Remove line"
                      (clicked)="removeLine($index)"
                    >
                      <lucide-icon [img]="Trash2Icon" [size]="15" />
                    </app-button>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="form-footer">
        <div class="total-box">
          <span class="total-box__label">Total quoted amount</span>
          <span class="total-box__val tabular">{{ totalAmount() | taka }}</span>
        </div>
        <div class="form-actions">
          <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>
          <app-button variant="primary" [disabled]="saving()" (clicked)="save()">
            <lucide-icon [img]="SaveIcon" [size]="16" />
            <span>{{ saving() ? 'Saving...' : 'Save quotation' }}</span>
          </app-button>
        </div>
      </div>
    </section>
  }
</div>
`, styles: ["/* src/app/pages/quotation/quotation-form/quotation-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.loading-box {\n  color: var(--color-muted);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin-bottom: var(--space-5);\n}\n@media (max-width: 900px) {\n  .form-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 600px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.form-grid__full {\n  grid-column: 1/-1;\n}\n.lines-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: var(--space-3);\n}\n.section-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.table-scroll {\n  overflow-x: auto;\n}\n.lines-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table th,\n.lines-table td {\n  padding: var(--space-2);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.lines-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.lines-table .num {\n  text-align: right;\n}\n.col-product {\n  min-width: 220px;\n}\n.col-variant {\n  min-width: 150px;\n}\n.num-input {\n  width: 72px;\n  padding: 6px 8px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-align: right;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  background: var(--color-surface);\n}\n.num-input--price {\n  width: 110px;\n}\n.form-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-top: var(--space-4);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n  flex-wrap: wrap;\n}\n.total-box {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.total-box__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.total-box__val {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=quotation-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuotationFormComponent, { className: "QuotationFormComponent", filePath: "src/app/pages/quotation/quotation-form/quotation-form.component.ts", lineNumber: 70 });
})();
export {
  QuotationFormComponent
};
//# sourceMappingURL=chunk-OT6544R5.js.map
