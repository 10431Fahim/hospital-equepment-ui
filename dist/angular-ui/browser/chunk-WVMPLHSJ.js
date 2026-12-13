import {
  QuickAddAttributeValueComponent
} from "./chunk-5PNCRX7E.js";
import {
  AttributeService
} from "./chunk-O65AIKVB.js";
import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  BadgeComponent,
  DefaultValueAccessor,
  FileUploadComponent,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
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
  CircleCheck,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  Save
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
  Input,
  __spreadProps,
  __spreadValues,
  computed,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/product/product-variants/product-variants.component.ts
var _c0 = () => ["products", "create"];
var _c1 = () => ["products", "edit"];
var _forTrack0 = ($index, $item) => $item._id;
function ProductVariantsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, " This category has no size attributes. Products without size attributes do not need size variants. ");
    \u0275\u0275elementEnd();
  }
}
function ProductVariantsComponent_Conditional_8_div_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Size: ", ctx_r1.previewLabel());
  }
}
function ProductVariantsComponent_Conditional_8_div_0_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "app-select", 21);
    \u0275\u0275listener("ngModelChange", function ProductVariantsComponent_Conditional_8_div_0_For_7_Template_app_select_ngModelChange_1_listener($event) {
      const attr_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onSelectValue(attr_r4._id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-quick-add-attribute-value", 22);
    \u0275\u0275listener("valueAdded", function ProductVariantsComponent_Conditional_8_div_0_For_7_Template_app_quick_add_attribute_value_valueAdded_2_listener($event) {
      const attr_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onQuickValueAdded(attr_r4._id, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const attr_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("label", attr_r4.unit ? attr_r4.name + " (" + attr_r4.unit + ")" : attr_r4.name)("required", true)("options", ctx_r1.getValueOptions(attr_r4._id))("ngModel", ctx_r1.selectedValues()[attr_r4._id] || "");
    \u0275\u0275advance();
    \u0275\u0275property("attributeTypeId", attr_r4._id)("attributeName", attr_r4.name)("attributeUnit", attr_r4.unit || "")("valueType", attr_r4.type)("nextSortOrder", ctx_r1.getNextSortOrder(attr_r4._id));
  }
}
function ProductVariantsComponent_Conditional_8_div_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formError());
  }
}
function ProductVariantsComponent_Conditional_8_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 9)(2, "span", 10);
    \u0275\u0275text(3, "Add size combination");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ProductVariantsComponent_Conditional_8_div_0_Conditional_4_Template, 2, 1, "app-badge", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 12);
    \u0275\u0275repeaterCreate(6, ProductVariantsComponent_Conditional_8_div_0_For_7_Template, 3, 9, "div", 13, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 14)(9, "app-input", 15);
    \u0275\u0275listener("ngModelChange", function ProductVariantsComponent_Conditional_8_div_0_Template_app_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newSku.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "app-input", 16);
    \u0275\u0275listener("ngModelChange", function ProductVariantsComponent_Conditional_8_div_0_Template_app_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.newReorderLevel.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 17)(12, "app-button", 18);
    \u0275\u0275listener("clicked", function ProductVariantsComponent_Conditional_8_div_0_Template_app_button_clicked_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addVariant());
    });
    \u0275\u0275element(13, "lucide-icon", 19);
    \u0275\u0275text(14, " Add combination ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(15, ProductVariantsComponent_Conditional_8_div_0_Conditional_15_Template, 2, 1, "p", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.previewLabel() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.sortedAttributes());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.newSku());
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("ngModel", ctx_r1.newReorderLevel());
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r1.savingVariant())("disabled", ctx_r1.loadingValues());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.formError() ? 15 : -1);
  }
}
function ProductVariantsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProductVariantsComponent_Conditional_8_div_0_Template, 16, 9, "div", 8);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c0));
  }
}
function ProductVariantsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1, "Loading size variants...");
    \u0275\u0275elementEnd();
  }
}
function ProductVariantsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1, " No size variants added yet. ");
    \u0275\u0275elementEnd();
  }
}
function ProductVariantsComponent_Conditional_11_For_18_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 29);
    \u0275\u0275listener("click", function ProductVariantsComponent_Conditional_11_For_18_ng_container_13_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const variant_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleVariantActive(variant_r6));
    });
    \u0275\u0275element(2, "lucide-icon", 19);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const variant_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("icon-btn--danger", variant_r6.isActive);
    \u0275\u0275advance();
    \u0275\u0275property("img", variant_r6.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(variant_r6.isActive ? "Deactivate" : "Activate");
  }
}
function ProductVariantsComponent_Conditional_11_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 24);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "app-badge", 27);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 25);
    \u0275\u0275template(13, ProductVariantsComponent_Conditional_11_For_18_ng_container_13_Template, 5, 5, "ng-container", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const variant_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(variant_r6.sizeLabel || "Default");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatAttributeSummary(variant_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(variant_r6.sku || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", variant_r6.reorderLevel !== null && variant_r6.reorderLevel !== void 0 ? variant_r6.reorderLevel : "Default", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", variant_r6.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", variant_r6.isActive ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(7, _c1));
  }
}
function ProductVariantsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "table", 23)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Size label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Attributes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "SKU");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 24);
    \u0275\u0275text(11, "Reorder level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 25);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, ProductVariantsComponent_Conditional_11_For_18_Template, 14, 8, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.variants());
  }
}
var ProductVariantsComponent = class _ProductVariantsComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.productService = inject(ProductService);
    this.attributeService = inject(AttributeService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.CheckCircleIcon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.productId = "";
    this.attributes = [];
    this.variants = signal([], ...ngDevMode ? [{ debugName: "variants" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingVariants = signal(false, ...ngDevMode ? [{ debugName: "loadingVariants" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingValues = signal(false, ...ngDevMode ? [{ debugName: "loadingValues" }] : (
      /* istanbul ignore next */
      []
    ));
    this.savingVariant = signal(false, ...ngDevMode ? [{ debugName: "savingVariant" }] : (
      /* istanbul ignore next */
      []
    ));
    this.valuesByAttribute = signal({}, ...ngDevMode ? [{ debugName: "valuesByAttribute" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedValues = signal({}, ...ngDevMode ? [{ debugName: "selectedValues" }] : (
      /* istanbul ignore next */
      []
    ));
    this.newSku = signal("", ...ngDevMode ? [{ debugName: "newSku" }] : (
      /* istanbul ignore next */
      []
    ));
    this.newReorderLevel = signal("", ...ngDevMode ? [{ debugName: "newReorderLevel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.formError = signal(null, ...ngDevMode ? [{ debugName: "formError" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortedAttributes = computed(() => [...this.attributes ?? []].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name)), ...ngDevMode ? [{ debugName: "sortedAttributes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.previewLabel = computed(() => {
      const attrs = this.sortedAttributes();
      const selected = this.selectedValues();
      const valuesMap = this.valuesByAttribute();
      const parts = [];
      for (const attr of attrs) {
        const valId = selected[attr._id];
        if (!valId)
          continue;
        const found = (valuesMap[attr._id] ?? []).find((v) => v._id === valId);
        if (found) {
          parts.push(found.value);
        }
      }
      return parts.join("*");
    }, ...ngDevMode ? [{ debugName: "previewLabel" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnChanges(changes) {
    if (changes["productId"] && this.productId) {
      this.loadVariants();
    }
    if (changes["attributes"]) {
      this.selectedValues.set({});
      this.loadAttributeValues();
    }
  }
  loadVariants() {
    if (!this.productId)
      return;
    this.loadingVariants.set(true);
    this.productService.getVariantsByProduct(this.productId, { page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingVariants.set(false);
        if (res.success) {
          this.variants.set(res.data ?? []);
        } else {
          this.uiService.error(res.message || "Could not load size variants.");
        }
      },
      error: () => {
        this.loadingVariants.set(false);
        this.uiService.error("Could not load size variants.");
      }
    });
  }
  loadAttributeValues() {
    const attrs = this.sortedAttributes();
    if (attrs.length === 0) {
      this.valuesByAttribute.set({});
      return;
    }
    this.loadingValues.set(true);
    const requests = attrs.map((attr) => this.attributeService.getAllValues({
      attributeType: attr._id,
      isActive: true,
      page: 1,
      pageSize: 200
    }));
    (requests.length > 0 ? forkJoin(requests) : of([])).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (responses) => {
        this.loadingValues.set(false);
        const map = {};
        attrs.forEach((attr, idx) => {
          map[attr._id] = responses[idx]?.data ?? [];
        });
        this.valuesByAttribute.set(map);
      },
      error: () => {
        this.loadingValues.set(false);
      }
    });
  }
  getValueOptions(attrId) {
    const items = this.valuesByAttribute()[attrId] ?? [];
    return items.map((item) => ({
      label: item.value,
      value: item._id
    }));
  }
  getNextSortOrder(attrId) {
    const items = this.valuesByAttribute()[attrId] ?? [];
    if (items.length === 0)
      return 1;
    return Math.max(...items.map((item) => item.sortOrder ?? 0)) + 1;
  }
  onSelectValue(attrId, valueId) {
    this.selectedValues.update((prev) => __spreadProps(__spreadValues({}, prev), {
      [attrId]: valueId
    }));
    if (this.formError()) {
      this.formError.set(null);
    }
  }
  onQuickValueAdded(attrId, created) {
    this.valuesByAttribute.update((prev) => {
      const existing = prev[attrId] ?? [];
      const alreadyExists = existing.some((item) => item._id === created._id);
      const nextList = alreadyExists ? existing : [...existing, created];
      return __spreadProps(__spreadValues({}, prev), {
        [attrId]: nextList
      });
    });
    this.onSelectValue(attrId, created._id);
  }
  addVariant() {
    if (!this.productId || this.savingVariant())
      return;
    const attrs = this.sortedAttributes();
    const selected = this.selectedValues();
    const attributeValues = [];
    for (const attr of attrs) {
      const valId = selected[attr._id];
      if (!valId) {
        this.formError.set(`Select a value for ${attr.name}.`);
        return;
      }
      attributeValues.push({
        attributeType: attr._id,
        attributeValue: valId
      });
    }
    const reorderRaw = this.newReorderLevel().trim();
    let reorderLevel;
    if (reorderRaw !== "") {
      const parsed = Number(reorderRaw);
      if (!Number.isInteger(parsed) || parsed < 0) {
        this.formError.set("Reorder level must be a whole number (0 or more).");
        return;
      }
      reorderLevel = parsed;
    }
    this.formError.set(null);
    this.savingVariant.set(true);
    this.productService.createVariant(__spreadValues(__spreadValues({
      product: this.productId,
      attributeValues
    }, this.newSku().trim() ? { sku: this.newSku().trim() } : {}), reorderLevel !== void 0 ? { reorderLevel } : {})).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.savingVariant.set(false);
        if (!res.success) {
          const msg = res.message || "Could not add size variant.";
          this.formError.set(msg);
          this.uiService.error(msg);
          return;
        }
        this.uiService.success(res.message || "Size variant added.");
        this.selectedValues.set({});
        this.newSku.set("");
        this.newReorderLevel.set("");
        this.loadVariants();
      },
      error: (err) => {
        this.savingVariant.set(false);
        const msg = err?.error?.message || "Could not add size variant.";
        this.formError.set(msg);
        this.uiService.error(msg);
      }
    });
  }
  toggleVariantActive(variant) {
    if (variant.isActive) {
      const label = variant.sizeLabel || "this variant";
      this.uiService.confirm({
        title: "Deactivate size variant",
        message: `Deactivate size "${label}"? It will no longer appear in new purchases or cases.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(variant, false);
        }
      });
      return;
    }
    this.applySetActive(variant, true);
  }
  applySetActive(variant, isActive) {
    this.productService.setVariantActive(variant._id, isActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(res.message || (isActive ? "Size variant activated." : "Size variant deactivated."));
          this.loadVariants();
        } else {
          this.uiService.error(res.message || "Could not update size variant status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update size variant status.");
      }
    });
  }
  formatAttributeSummary(variant) {
    const parts = (variant.attributeValues ?? []).map((entry) => {
      const typeName = typeof entry.attributeType === "object" && entry.attributeType !== null ? entry.attributeType.name : "";
      const valText = typeof entry.attributeValue === "object" && entry.attributeValue !== null ? entry.attributeValue.value : "";
      return typeName && valText ? `${typeName}: ${valText}` : valText || typeName;
    });
    return parts.filter(Boolean).join(" \xB7 ") || "\u2014";
  }
  static {
    this.\u0275fac = function ProductVariantsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductVariantsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductVariantsComponent, selectors: [["app-product-variants"]], inputs: { productId: "productId", attributes: "attributes" }, features: [\u0275\u0275NgOnChangesFeature], decls: 12, vars: 2, consts: [[1, "variants-panel"], [1, "variants-panel__header"], [1, "variants-panel__title"], [1, "variants-panel__subtitle"], [1, "variants-empty-note"], [1, "variants-builder"], [1, "variants-state"], [1, "variants-table-wrap"], ["class", "variants-builder", 4, "appCan"], [1, "variants-builder__header"], [1, "variants-builder__title"], ["tone", "info"], [1, "variants-builder__attrs"], [1, "attr-picker"], [1, "variants-builder__meta"], ["label", "Variant SKU (optional)", "placeholder", "Optional variant code", 3, "ngModelChange", "ngModel"], ["label", "Reorder level override", "type", "number", "align", "right", "placeholder", "Use product default", 3, "ngModelChange", "min", "ngModel"], [1, "variants-builder__submit"], ["variant", "primary", 3, "clicked", "loading", "disabled"], [3, "img", "size"], ["role", "alert", 1, "variants-builder__error"], ["placeholder", "Select value", 3, "ngModelChange", "label", "required", "options", "ngModel"], [3, "valueAdded", "attributeTypeId", "attributeName", "attributeUnit", "valueType", "nextSortOrder"], [1, "variants-table"], [1, "num"], [1, "right"], [1, "size-cell"], [3, "tone"], [4, "appCan"], ["type", "button", 1, "icon-btn", 3, "click"]], template: function ProductVariantsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Size variants");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, " Manage size combinations for this product based on its category attributes. ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(7, ProductVariantsComponent_Conditional_7_Template, 2, 0, "div", 4)(8, ProductVariantsComponent_Conditional_8_Template, 1, 2, "div", 5);
        \u0275\u0275conditionalCreate(9, ProductVariantsComponent_Conditional_9_Template, 2, 0, "div", 6)(10, ProductVariantsComponent_Conditional_10_Template, 2, 0, "div", 6)(11, ProductVariantsComponent_Conditional_11_Template, 19, 0, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.sortedAttributes().length === 0 ? 7 : 8);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loadingVariants() ? 9 : ctx.variants().length === 0 ? 10 : 11);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      RequiredValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      BadgeComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      QuickAddAttributeValueComponent
    ], styles: ["\n.variants-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.variants-panel__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.variants-panel__subtitle[_ngcontent-%COMP%] {\n  margin: 4px 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.variants-empty-note[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border-radius: var(--radius);\n  background-color: var(--color-row-hover);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.variants-builder[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.variants-builder__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.variants-builder__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.variants-builder__attrs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.attr-picker[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.variants-builder__meta[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr auto;\n  gap: var(--space-3);\n  align-items: end;\n}\n.variants-builder__submit[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.variants-builder__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.variants-state[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.variants-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.variants-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.variants-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.variants-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.variants-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.variants-table[_ngcontent-%COMP%]   th.num[_ngcontent-%COMP%], \n.variants-table[_ngcontent-%COMP%]   td.num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.variants-table[_ngcontent-%COMP%]   th.right[_ngcontent-%COMP%], \n.variants-table[_ngcontent-%COMP%]   td.right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.size-cell[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .variants-builder__meta[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=product-variants.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductVariantsComponent, [{
    type: Component,
    args: [{ selector: "app-product-variants", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      CanDirective,
      BadgeComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      QuickAddAttributeValueComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="variants-panel">
  <div class="variants-panel__header">
    <div>
      <h2 class="variants-panel__title">Size variants</h2>
      <p class="variants-panel__subtitle">
        Manage size combinations for this product based on its category attributes.
      </p>
    </div>
  </div>

  @if (sortedAttributes().length === 0) {
    <div class="variants-empty-note">
      This category has no size attributes. Products without size attributes do not need size variants.
    </div>
  } @else {
    <div class="variants-builder" *appCan="['products', 'create']">
      <div class="variants-builder__header">
        <span class="variants-builder__title">Add size combination</span>
        @if (previewLabel()) {
          <app-badge tone="info">Size: {{ previewLabel() }}</app-badge>
        }
      </div>

      <div class="variants-builder__attrs">
        @for (attr of sortedAttributes(); track attr._id) {
          <div class="attr-picker">
            <app-select
              [label]="attr.unit ? attr.name + ' (' + attr.unit + ')' : attr.name"
              placeholder="Select value"
              [required]="true"
              [options]="getValueOptions(attr._id)"
              [ngModel]="selectedValues()[attr._id] || ''"
              (ngModelChange)="onSelectValue(attr._id, $event)"
            />
            <app-quick-add-attribute-value
              [attributeTypeId]="attr._id"
              [attributeName]="attr.name"
              [attributeUnit]="attr.unit || ''"
              [valueType]="attr.type"
              [nextSortOrder]="getNextSortOrder(attr._id)"
              (valueAdded)="onQuickValueAdded(attr._id, $event)"
            />
          </div>
        }
      </div>

      <div class="variants-builder__meta">
        <app-input
          label="Variant SKU (optional)"
          placeholder="Optional variant code"
          [ngModel]="newSku()"
          (ngModelChange)="newSku.set($event)"
        />
        <app-input
          label="Reorder level override"
          type="number"
          align="right"
          placeholder="Use product default"
          [min]="0"
          [ngModel]="newReorderLevel()"
          (ngModelChange)="newReorderLevel.set($event)"
        />
        <div class="variants-builder__submit">
          <app-button
            variant="primary"
            [loading]="savingVariant()"
            [disabled]="loadingValues()"
            (clicked)="addVariant()"
          >
            <lucide-icon [img]="PlusIcon" [size]="16" />
            Add combination
          </app-button>
        </div>
      </div>

      @if (formError()) {
        <p class="variants-builder__error" role="alert">{{ formError() }}</p>
      }
    </div>
  }

  @if (loadingVariants()) {
    <div class="variants-state">Loading size variants...</div>
  } @else if (variants().length === 0) {
    <div class="variants-state">
      No size variants added yet.
    </div>
  } @else {
    <div class="variants-table-wrap">
      <table class="variants-table">
        <thead>
          <tr>
            <th>Size label</th>
            <th>Attributes</th>
            <th>SKU</th>
            <th class="num">Reorder level</th>
            <th>Status</th>
            <th class="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (variant of variants(); track variant._id) {
            <tr>
              <td class="size-cell">{{ variant.sizeLabel || 'Default' }}</td>
              <td>{{ formatAttributeSummary(variant) }}</td>
              <td>{{ variant.sku || '\u2014' }}</td>
              <td class="num">
                {{ variant.reorderLevel !== null && variant.reorderLevel !== undefined ? variant.reorderLevel : 'Default' }}
              </td>
              <td>
                <app-badge [tone]="variant.isActive ? 'positive' : 'neutral'">
                  {{ variant.isActive ? 'Active' : 'Inactive' }}
                </app-badge>
              </td>
              <td class="right">
                <ng-container *appCan="['products', 'edit']">
                  <button
                    type="button"
                    class="icon-btn"
                    [class.icon-btn--danger]="variant.isActive"
                    (click)="toggleVariantActive(variant)"
                  >
                    <lucide-icon
                      [img]="variant.isActive ? XCircleIcon : CheckCircleIcon"
                      [size]="14"
                    />
                    <span>{{ variant.isActive ? 'Deactivate' : 'Activate' }}</span>
                  </button>
                </ng-container>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  }
</div>
`, styles: ["/* src/app/pages/product/product-variants/product-variants.component.scss */\n.variants-panel {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.variants-panel__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.variants-panel__subtitle {\n  margin: 4px 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.variants-empty-note {\n  padding: var(--space-3);\n  border-radius: var(--radius);\n  background-color: var(--color-row-hover);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.variants-builder {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.variants-builder__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.variants-builder__title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.variants-builder__attrs {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.attr-picker {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.variants-builder__meta {\n  display: grid;\n  grid-template-columns: 1fr 1fr auto;\n  gap: var(--space-3);\n  align-items: end;\n}\n.variants-builder__submit {\n  display: flex;\n  align-items: center;\n}\n.variants-builder__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.variants-state {\n  padding: var(--space-4);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.variants-table-wrap {\n  overflow-x: auto;\n}\n.variants-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.variants-table th,\n.variants-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.variants-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.variants-table th.num,\n.variants-table td.num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.variants-table th.right,\n.variants-table td.right {\n  text-align: right;\n}\n.size-cell {\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .variants-builder__meta {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=product-variants.component.css.map */\n"] }]
  }], null, { productId: [{
    type: Input,
    args: [{ required: true }]
  }], attributes: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductVariantsComponent, { className: "ProductVariantsComponent", filePath: "src/app/pages/product/product-variants/product-variants.component.ts", lineNumber: 61 });
})();

// src/app/pages/product/product-form/product-form.component.ts
function ProductFormComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 6);
    \u0275\u0275listener("clicked", function ProductFormComponent_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("variant", ctx_r1.product().isActive ? "danger" : "secondary");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.product().isActive ? "Deactivate" : "Activate", " ");
  }
}
function ProductFormComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1, "Loading product details...");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("tone", ctx_r1.product().isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.product().isActive ? "Active" : "Inactive", " ");
  }
}
function ProductFormComponent_Conditional_7_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "app-button", 30);
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEditMode() ? "Save changes" : "Create product", " ");
  }
}
function ProductFormComponent_Conditional_7_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-product-variants", 28);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("productId", ctx_r1.productId())("attributes", ctx_r1.activeCategoryAttributes());
  }
}
function ProductFormComponent_Conditional_7_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1, " Save the product first to add and manage its size variants. ");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 7);
    \u0275\u0275listener("ngSubmit", function ProductFormComponent_Conditional_7_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(1, "div", 8)(2, "h2", 9);
    \u0275\u0275text(3, "Product details");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ProductFormComponent_Conditional_7_Conditional_4_Template, 2, 2, "app-badge", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 11);
    \u0275\u0275element(6, "app-input", 12)(7, "app-input", 13)(8, "app-select", 14)(9, "app-select", 15)(10, "app-input", 16)(11, "app-input", 17)(12, "app-select", 18)(13, "app-input", 19)(14, "app-input", 20)(15, "app-select", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 22)(17, "div", 23)(18, "label", 24);
    \u0275\u0275text(19, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "textarea", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "app-file-upload", 26);
    \u0275\u0275listener("attachmentsChange", function ProductFormComponent_Conditional_7_Template_app_file_upload_attachmentsChange_21_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPhotoChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, ProductFormComponent_Conditional_7_Conditional_22_Template, 4, 4, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, ProductFormComponent_Conditional_7_Conditional_23_Template, 1, 2, "app-product-variants", 28)(24, ProductFormComponent_Conditional_7_Conditional_24_Template, 2, 0, "div", 29);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.isEditMode() && ctx_r1.product() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("error", ctx_r1.getError("name"));
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("options", ctx_r1.topCategoryOptions())("error", ctx_r1.getError("category"));
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", ctx_r1.subCategoryOptions().length > 0 ? "Optional sub-category" : "No sub-categories")("allowEmpty", true)("options", ctx_r1.subCategoryOptions())("disabled", ctx_r1.subCategoryOptions().length === 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("options", ctx_r1.unitOptions());
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("error", ctx_r1.getError("defaultSellingPrice"));
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("error", ctx_r1.getError("reorderLevel"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.serialTrackingOptions);
    \u0275\u0275advance(6);
    \u0275\u0275property("multiple", false)("linkedId", ctx_r1.productId() || void 0)("existingAttachments", ctx_r1.photoAttachments());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSave() ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isEditMode() && ctx_r1.productId() ? 23 : 24);
  }
}
var ProductFormComponent = class _ProductFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.productService = inject(ProductService);
    this.categoryService = inject(CategoryService);
    this.attributeService = inject(AttributeService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.SaveIcon = Save;
    this.productId = signal("", ...ngDevMode ? [{ debugName: "productId" }] : (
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
    this.product = signal(null, ...ngDevMode ? [{ debugName: "product" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.attributeTypes = signal([], ...ngDevMode ? [{ debugName: "attributeTypes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.units = signal([], ...ngDevMode ? [{ debugName: "units" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategoryId = signal("", ...ngDevMode ? [{ debugName: "selectedCategoryId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedSubCategoryId = signal("", ...ngDevMode ? [{ debugName: "selectedSubCategoryId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.photoAttachments = signal([], ...ngDevMode ? [{ debugName: "photoAttachments" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditMode = computed(() => Boolean(this.productId()), ...ngDevMode ? [{ debugName: "isEditMode" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSave = computed(() => this.isEditMode() ? this.permissionService.can("products", "edit") : this.permissionService.can("products", "create"), ...ngDevMode ? [{ debugName: "canSave" }] : (
      /* istanbul ignore next */
      []
    ));
    this.topCategoryOptions = computed(() => this.categories().filter((c) => !c.parent && (c.isActive || c._id === this.selectedCategoryId())).sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({
      label: c.isActive ? c.name : `${c.name} (Inactive)`,
      value: c._id
    })), ...ngDevMode ? [{ debugName: "topCategoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.subCategoryOptions = computed(() => {
      const parentId = this.selectedCategoryId();
      if (!parentId)
        return [];
      const currentSubId = this.selectedSubCategoryId();
      return this.categories().filter((c) => {
        const pId = typeof c.parent === "object" && c.parent !== null ? c.parent._id : typeof c.parent === "string" ? c.parent : "";
        return pId === parentId && (c.isActive || c._id === currentSubId);
      }).sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({
        label: c.isActive ? c.name : `${c.name} (Inactive)`,
        value: c._id
      }));
    }, ...ngDevMode ? [{ debugName: "subCategoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.unitOptions = computed(() => {
      const activeUnits = this.units().filter((u) => u.isActive).sort((a, b) => a.name.localeCompare(b.name));
      const currentUnit = this.form.controls.unit.value;
      const options = activeUnits.map((u) => ({
        label: u.shortName ? `${u.name} (${u.shortName})` : u.name,
        value: u.name
      }));
      if (options.length === 0) {
        options.push({ label: "piece", value: "piece" });
      }
      if (currentUnit && !options.some((o) => o.value === currentUnit)) {
        options.unshift({ label: currentUnit, value: currentUnit });
      }
      return options;
    }, ...ngDevMode ? [{ debugName: "unitOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.serialTrackingOptions = [
      { label: "Use category default", value: "" },
      { label: "Enabled (track serial per unit)", value: "true" },
      { label: "Disabled", value: "false" }
    ];
    this.activeCategoryAttributes = computed(() => {
      const cats = this.categories();
      const attrMap = new Map(this.attributeTypes().map((a) => [a._id, a]));
      const cat = cats.find((c) => c._id === this.selectedCategoryId());
      const subCat = cats.find((c) => c._id === this.selectedSubCategoryId());
      const collected = /* @__PURE__ */ new Map();
      const addFromCategory = (item) => {
        if (!item)
          return;
        for (const attr of item.attributes ?? []) {
          if (typeof attr === "string") {
            const resolved = attrMap.get(attr);
            if (resolved) {
              collected.set(resolved._id, resolved);
            }
          } else if (attr && attr._id) {
            collected.set(attr._id, attr);
          }
        }
      };
      addFromCategory(cat);
      addFromCategory(subCat);
      return Array.from(collected.values());
    }, ...ngDevMode ? [{ debugName: "activeCategoryAttributes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(160)]],
      code: ["", [Validators.maxLength(64)]],
      category: ["", [Validators.required]],
      subCategory: [""],
      brand: ["", [Validators.maxLength(120)]],
      model: ["", [Validators.maxLength(120)]],
      unit: ["piece", [Validators.maxLength(40)]],
      defaultSellingPrice: [0, [Validators.min(0)]],
      reorderLevel: [0, [Validators.min(0)]],
      serialTracking: [""],
      note: ["", [Validators.maxLength(1e3)]]
    });
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    if (id) {
      this.productId.set(id);
    }
    this.form.controls.category.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((catId) => {
      if (catId !== this.selectedCategoryId()) {
        this.selectedCategoryId.set(catId);
        this.selectedSubCategoryId.set("");
        this.form.controls.subCategory.setValue("", { emitEvent: false });
      }
    });
    this.form.controls.subCategory.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((subId) => {
      this.selectedSubCategoryId.set(subId);
    });
    this.loadLookups(id);
  }
  loadLookups(productId) {
    this.loading.set(true);
    forkJoin({
      categories: this.categoryService.getAllCategories({ page: 1, pageSize: 200 }),
      attributes: this.attributeService.getAllTypes({ page: 1, pageSize: 200 }),
      units: this.setupService.getUnits({ page: 1, pageSize: 200 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ categories, attributes, units }) => {
        this.categories.set(categories.data ?? []);
        this.attributeTypes.set(attributes.data ?? []);
        this.units.set(units.data ?? []);
        if (productId) {
          this.loadProduct(productId);
        } else {
          this.loading.set(false);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load product setup options.");
      }
    });
  }
  loadProduct(id) {
    this.productService.getProductById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || "Product not found.");
          this.goBack();
          return;
        }
        this.applyProduct(res.data);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load product.");
        this.goBack();
      }
    });
  }
  applyProduct(item) {
    this.product.set(item);
    const catId = typeof item.category === "string" ? item.category : item.category?._id || "";
    const subId = typeof item.subCategory === "string" ? item.subCategory : item.subCategory?._id || "";
    this.selectedCategoryId.set(catId);
    this.selectedSubCategoryId.set(subId);
    this.form.patchValue({
      name: item.name ?? "",
      code: item.code ?? "",
      category: catId,
      subCategory: subId,
      brand: item.brand ?? "",
      model: item.model ?? "",
      unit: item.unit || "piece",
      defaultSellingPrice: item.defaultSellingPrice ?? 0,
      reorderLevel: item.reorderLevel ?? 0,
      serialTracking: item.serialTracking === true ? "true" : item.serialTracking === false ? "false" : "",
      note: item.note ?? ""
    }, { emitEvent: false });
    if (item.photo) {
      this.photoAttachments.set([
        {
          _id: item._id,
          url: item.photo,
          originalName: `${item.name} photo`,
          mimeType: "image/jpeg",
          size: 0
        }
      ]);
    } else {
      this.photoAttachments.set([]);
    }
  }
  onPhotoChange(attachments) {
    this.photoAttachments.set(attachments);
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.invalid || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.hasError("required")) {
      return controlName === "name" ? "Product name is required." : "Select a category.";
    }
    if (ctrl.hasError("min")) {
      return controlName === "defaultSellingPrice" ? "Default selling price must be 0 or more." : "Reorder level must be 0 or more.";
    }
    if (ctrl.hasError("maxlength")) {
      return "Value is too long.";
    }
    return "Invalid value.";
  }
  save() {
    this.submitted.set(true);
    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const serialTracking = v.serialTracking === "true" ? true : v.serialTracking === "false" ? false : null;
    const payload = {
      name: v.name.trim(),
      category: v.category,
      subCategory: v.subCategory ? v.subCategory : null,
      brand: v.brand.trim(),
      model: v.model.trim(),
      unit: v.unit.trim() || "piece",
      defaultSellingPrice: Math.round(Number(v.defaultSellingPrice) || 0),
      reorderLevel: Math.round(Number(v.reorderLevel) || 0),
      photo: this.photoAttachments()[0]?.url || "",
      note: v.note.trim(),
      serialTracking
    };
    if (v.code.trim()) {
      payload.code = v.code.trim();
    }
    this.saving.set(true);
    const id = this.productId();
    const req$ = id ? this.productService.updateProduct(id, payload) : this.productService.createProduct(payload);
    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || "Could not save product.");
          return;
        }
        this.uiService.success(res.message || (id ? "Product updated." : "Product created."));
        if (!id && res.data._id) {
          this.router.navigate(["/setup/products", res.data._id], {
            replaceUrl: true
          });
        } else {
          this.applyProduct(res.data);
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save product.");
      }
    });
  }
  toggleActive() {
    const current = this.product();
    if (!current)
      return;
    if (current.isActive) {
      this.uiService.confirm({
        title: "Deactivate product",
        message: `Deactivate "${current.name}"? It will no longer appear in new purchases or cases.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(current._id, false);
        }
      });
      return;
    }
    this.applySetActive(current._id, true);
  }
  applySetActive(id, isActive) {
    this.productService.setProductActive(id, isActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.uiService.success(res.message || (isActive ? "Product activated." : "Product deactivated."));
          this.product.set(res.data);
        } else {
          this.uiService.error(res.message || "Could not update product status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update product status.");
      }
    });
  }
  goBack() {
    this.router.navigate(["/setup/products"]);
  }
  static {
    this.\u0275fac = function ProductFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductFormComponent, selectors: [["app-product-form"]], decls: 8, vars: 6, consts: [[1, "page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [3, "variant"], [1, "loading-card"], [3, "clicked", "variant"], [1, "product-card", 3, "ngSubmit", "formGroup"], [1, "product-card__header"], [1, "product-card__title"], [3, "tone"], [1, "form-grid"], ["label", "Product name", "placeholder", "e.g. Resolute Onyx", "formControlName", "name", 3, "required", "error"], ["label", "Product code / SKU", "placeholder", "Auto-generated if empty", "helperText", "Leave empty to auto-generate a code", "formControlName", "code"], ["label", "Category", "placeholder", "Select category", "formControlName", "category", 3, "required", "options", "error"], ["label", "Sub-category", "formControlName", "subCategory", 3, "placeholder", "allowEmpty", "options", "disabled"], ["label", "Brand / Manufacturer", "placeholder", "e.g. Medtronic", "formControlName", "brand"], ["label", "Model", "placeholder", "Model name or reference", "formControlName", "model"], ["label", "Unit", "formControlName", "unit", 3, "options"], ["label", "Default selling price (\u09F3)", "type", "number", "align", "right", "formControlName", "defaultSellingPrice", 3, "min", "error"], ["label", "Reorder level", "type", "number", "align", "right", "formControlName", "reorderLevel", 3, "min", "error"], ["label", "Serial tracking override", "formControlName", "serialTracking", 3, "options"], [1, "form-row-split"], [1, "field-block"], ["for", "product-note", 1, "field-label"], ["id", "product-note", "rows", "3", "placeholder", "Optional notes about this product", "formControlName", "note", 1, "field-textarea"], ["label", "Product photo", "accept", "image/jpeg,image/png,image/webp", "linkedModule", "product", 3, "attachmentsChange", "multiple", "linkedId", "existingAttachments"], [1, "product-card__actions"], [3, "productId", "attributes"], [1, "variants-placeholder"], ["type", "submit", "variant", "primary", 3, "loading"]], template: function ProductFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function ProductFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back to products ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, ProductFormComponent_Conditional_5_Template, 2, 2, "app-button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, ProductFormComponent_Conditional_6_Template, 2, 0, "div", 5)(7, ProductFormComponent_Conditional_7_Template, 25, 22);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.isEditMode() ? ((tmp_0_0 = ctx.product()) == null ? null : tmp_0_0.name) || "Edit product" : "New product")("subtitle", ctx.isEditMode() ? "Update product details and manage size variants" : "Create a new product, then add its size variants");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isEditMode() && ctx.product() && ctx.canSave() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 6 : 7);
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
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      FileUploadComponent,
      BadgeComponent,
      ProductVariantsComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card[_ngcontent-%COMP%], \n.variants-placeholder[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.product-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.product-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.product-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: var(--space-3);\n}\n.form-row-split[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-4);\n  align-items: start;\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-primary);\n}\n.product-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 767px) {\n  .form-row-split[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=product-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductFormComponent, [{
    type: Component,
    args: [{ selector: "app-product-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      FileUploadComponent,
      BadgeComponent,
      ProductVariantsComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    [title]="isEditMode() ? (product()?.name || 'Edit product') : 'New product'"
    [subtitle]="isEditMode() ? 'Update product details and manage size variants' : 'Create a new product, then add its size variants'"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back to products
    </app-button>

    @if (isEditMode() && product() && canSave()) {
      <app-button
        [variant]="product()!.isActive ? 'danger' : 'secondary'"
        (clicked)="toggleActive()"
      >
        {{ product()!.isActive ? 'Deactivate' : 'Activate' }}
      </app-button>
    }
  </app-page-header>

  @if (loading()) {
    <div class="loading-card">Loading product details...</div>
  } @else {
    <form class="product-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="product-card__header">
        <h2 class="product-card__title">Product details</h2>
        @if (isEditMode() && product()) {
          <app-badge [tone]="product()!.isActive ? 'positive' : 'neutral'">
            {{ product()!.isActive ? 'Active' : 'Inactive' }}
          </app-badge>
        }
      </div>

      <div class="form-grid">
        <app-input
          label="Product name"
          placeholder="e.g. Resolute Onyx"
          [required]="true"
          [error]="getError('name')"
          formControlName="name"
        />

        <app-input
          label="Product code / SKU"
          placeholder="Auto-generated if empty"
          helperText="Leave empty to auto-generate a code"
          formControlName="code"
        />

        <app-select
          label="Category"
          placeholder="Select category"
          [required]="true"
          [options]="topCategoryOptions()"
          [error]="getError('category')"
          formControlName="category"
        />

        <app-select
          label="Sub-category"
          [placeholder]="subCategoryOptions().length > 0 ? 'Optional sub-category' : 'No sub-categories'"
          [allowEmpty]="true"
          [options]="subCategoryOptions()"
          [disabled]="subCategoryOptions().length === 0"
          formControlName="subCategory"
        />

        <app-input
          label="Brand / Manufacturer"
          placeholder="e.g. Medtronic"
          formControlName="brand"
        />

        <app-input
          label="Model"
          placeholder="Model name or reference"
          formControlName="model"
        />

        <app-select
          label="Unit"
          [options]="unitOptions()"
          formControlName="unit"
        />

        <app-input
          label="Default selling price (\u09F3)"
          type="number"
          align="right"
          [min]="0"
          [error]="getError('defaultSellingPrice')"
          formControlName="defaultSellingPrice"
        />

        <app-input
          label="Reorder level"
          type="number"
          align="right"
          [min]="0"
          [error]="getError('reorderLevel')"
          formControlName="reorderLevel"
        />

        <app-select
          label="Serial tracking override"
          [options]="serialTrackingOptions"
          formControlName="serialTracking"
        />
      </div>

      <div class="form-row-split">
        <div class="field-block">
          <label class="field-label" for="product-note">Note</label>
          <textarea
            id="product-note"
            class="field-textarea"
            rows="3"
            placeholder="Optional notes about this product"
            formControlName="note"
          ></textarea>
        </div>

        <app-file-upload
          label="Product photo"
          accept="image/jpeg,image/png,image/webp"
          [multiple]="false"
          linkedModule="product"
          [linkedId]="productId() || undefined"
          [existingAttachments]="photoAttachments()"
          (attachmentsChange)="onPhotoChange($event)"
        />
      </div>

      @if (canSave()) {
        <div class="product-card__actions">
          <app-button
            type="submit"
            variant="primary"
            [loading]="saving()"
          >
            <lucide-icon [img]="SaveIcon" [size]="16" />
            {{ isEditMode() ? 'Save changes' : 'Create product' }}
          </app-button>
        </div>
      }
    </form>

    @if (isEditMode() && productId()) {
      <app-product-variants
        [productId]="productId()"
        [attributes]="activeCategoryAttributes()"
      />
    } @else {
      <div class="variants-placeholder">
        Save the product first to add and manage its size variants.
      </div>
    }
  }
</section>
`, styles: ["/* src/app/pages/product/product-form/product-form.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card,\n.variants-placeholder {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.product-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.product-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.product-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: var(--space-3);\n}\n.form-row-split {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-4);\n  align-items: start;\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.field-textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.field-textarea:focus {\n  outline: none;\n  border-color: var(--color-primary);\n}\n.product-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 767px) {\n  .form-row-split {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=product-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductFormComponent, { className: "ProductFormComponent", filePath: "src/app/pages/product/product-form/product-form.component.ts", lineNumber: 67 });
})();
export {
  ProductFormComponent
};
//# sourceMappingURL=chunk-WVMPLHSJ.js.map
