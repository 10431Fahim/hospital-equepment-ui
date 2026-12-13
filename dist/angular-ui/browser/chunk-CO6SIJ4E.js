import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  DateInputComponent,
  InputComponent,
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
  Trash2
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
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

// src/app/pages/stock/opening-stock/opening-stock.component.ts
var _forTrack0 = ($index, $item) => $item.uid;
function OpeningStockComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function OpeningStockComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 25)(4, "app-select", 26);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_select_valueChange_4_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onProductChange(line_r3.uid, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-select", 27);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_select_valueChange_5_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateLine(line_r3.uid, { variant: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 28);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_input_valueChange_6_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateLine(line_r3.uid, { lotNumber: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-date-input", 29);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_date_input_valueChange_7_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateLine(line_r3.uid, { expiryDate: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-input", 30);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_input_valueChange_8_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateLine(line_r3.uid, { quantity: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-input", 31);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_input_valueChange_9_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateLine(line_r3.uid, { unitCost: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "app-select", 32);
    \u0275\u0275listener("valueChange", function OpeningStockComponent_For_25_Template_app_select_valueChange_10_listener($event) {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateLine(line_r3.uid, { warehouse: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 33)(12, "span", 34);
    \u0275\u0275text(13, "Value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 35);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 36)(18, "app-button", 37);
    \u0275\u0275listener("clicked", function OpeningStockComponent_For_25_Template_app_button_clicked_18_listener() {
      const line_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.removeLine(line_r3.uid));
    });
    \u0275\u0275element(19, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r3 = ctx.$implicit;
    const \u0275$index_47_r4 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", \u0275$index_47_r4 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("options", ctx_r0.productOptions())("value", line_r3.product);
    \u0275\u0275advance();
    \u0275\u0275property("allowEmpty", true)("options", ctx_r0.getVariantOptions(line_r3.product))("value", line_r3.variant);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("value", line_r3.lotNumber);
    \u0275\u0275advance();
    \u0275\u0275property("value", line_r3.expiryDate);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("value", line_r3.quantity);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("value", line_r3.unitCost);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("options", ctx_r0.warehouseOptions())("value", line_r3.warehouse);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 21, ctx_r0.getLineTotal(line_r3)));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.lines().length <= 1);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.Trash2Icon)("size", 15);
  }
}
var OpeningStockComponent = class _OpeningStockComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.stockService = inject(StockService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.Trash2Icon = Trash2;
    this.nextUid = 1;
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
      /* istanbul ignore next */
      []
    ));
    this.variantsByProduct = signal({}, ...ngDevMode ? [{ debugName: "variantsByProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingLookups = signal(false, ...ngDevMode ? [{ debugName: "loadingLookups" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.date = signal((/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ...ngDevMode ? [{ debugName: "date" }] : (
      /* istanbul ignore next */
      []
    ));
    this.defaultWarehouse = signal("", ...ngDevMode ? [{ debugName: "defaultWarehouse" }] : (
      /* istanbul ignore next */
      []
    ));
    this.note = signal("", ...ngDevMode ? [{ debugName: "note" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lines = signal([this.createEmptyLine()], ...ngDevMode ? [{ debugName: "lines" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = computed(() => [...this.products()].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ label: p.name, value: p._id })), ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseOptions = computed(() => [...this.warehouses()].sort((a, b) => a.name.localeCompare(b.name)).map((w) => ({ label: w.name, value: w._id })), ...ngDevMode ? [{ debugName: "warehouseOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalQuantity = computed(() => this.lines().reduce((sum, l) => sum + (Number(l.quantity) || 0), 0), ...ngDevMode ? [{ debugName: "totalQuantity" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalValue = computed(() => this.lines().reduce((sum, l) => sum + (Number(l.quantity) || 0) * (Number(l.unitCost) || 0), 0), ...ngDevMode ? [{ debugName: "totalValue" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadLookups();
  }
  createEmptyLine() {
    return {
      uid: this.nextUid++,
      product: "",
      variant: "",
      lotNumber: "",
      expiryDate: "",
      quantity: "1",
      unitCost: "0",
      warehouse: this.defaultWarehouse ? this.defaultWarehouse() : ""
    };
  }
  loadLookups() {
    this.loadingLookups.set(true);
    forkJoin({
      products: this.productService.getAllProducts({
        isActive: true,
        pageSize: 200
      }),
      warehouses: this.setupService.getWarehouses({ pageSize: 100 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ products, warehouses }) => {
        this.products.set(products.data ?? []);
        const whList = warehouses.data ?? [];
        this.warehouses.set(whList);
        if (whList.length === 1) {
          this.defaultWarehouse.set(whList[0]._id);
          this.lines.update((curr) => curr.map((l) => l.warehouse ? l : __spreadProps(__spreadValues({}, l), { warehouse: whList[0]._id })));
        }
        this.loadingLookups.set(false);
      },
      error: () => {
        this.loadingLookups.set(false);
        this.uiService.error("Failed to load products or warehouses");
      }
    });
  }
  onDefaultWarehouseChange(warehouseId) {
    this.defaultWarehouse.set(warehouseId);
    this.lines.update((curr) => curr.map((l) => l.warehouse ? l : __spreadProps(__spreadValues({}, l), { warehouse: warehouseId })));
  }
  onProductChange(uid, productId) {
    this.lines.update((curr) => curr.map((l) => l.uid === uid ? __spreadProps(__spreadValues({}, l), { product: productId, variant: "" }) : l));
    if (productId && !this.variantsByProduct()[productId]) {
      this.productService.getVariantsByProduct(productId, { isActive: true, pageSize: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.variantsByProduct.update((map) => __spreadProps(__spreadValues({}, map), {
            [productId]: res.data ?? []
          }));
        }
      });
    }
  }
  updateLine(uid, patch) {
    this.lines.update((curr) => curr.map((l) => l.uid === uid ? __spreadValues(__spreadValues({}, l), patch) : l));
  }
  getVariantOptions(productId) {
    if (!productId) {
      return [];
    }
    const list = this.variantsByProduct()[productId] ?? [];
    return list.map((v) => ({
      label: v.sizeLabel || v.sku || "Default",
      value: v._id
    }));
  }
  getLineTotal(line) {
    return (Number(line.quantity) || 0) * (Number(line.unitCost) || 0);
  }
  addLine() {
    this.lines.update((curr) => [...curr, this.createEmptyLine()]);
  }
  removeLine(uid) {
    if (this.lines().length <= 1) {
      return;
    }
    this.lines.update((curr) => curr.filter((l) => l.uid !== uid));
  }
  goBack() {
    this.router.navigate(["/stock/lots"]);
  }
  submit() {
    this.errorMessage.set("");
    const draftLines = this.lines();
    if (draftLines.length === 0) {
      this.errorMessage.set("Add at least one opening stock line.");
      return;
    }
    const payloadLines = [];
    for (let i = 0; i < draftLines.length; i++) {
      const line = draftLines[i];
      const rowNum = i + 1;
      if (!line.product) {
        this.errorMessage.set(`Line ${rowNum}: Product is required.`);
        return;
      }
      if (!line.lotNumber.trim()) {
        this.errorMessage.set(`Line ${rowNum}: Lot number is required.`);
        return;
      }
      const qty = Math.floor(Number(line.quantity));
      if (!Number.isFinite(qty) || qty < 1) {
        this.errorMessage.set(`Line ${rowNum}: Quantity must be at least 1.`);
        return;
      }
      const cost = Math.round(Number(line.unitCost));
      if (!Number.isFinite(cost) || cost < 0) {
        this.errorMessage.set(`Line ${rowNum}: Unit cost must be 0 or greater.`);
        return;
      }
      const wh = line.warehouse || this.defaultWarehouse();
      if (!wh) {
        this.errorMessage.set(`Line ${rowNum}: Warehouse is required.`);
        return;
      }
      payloadLines.push({
        product: line.product,
        variant: line.variant || null,
        warehouse: wh,
        lotNumber: line.lotNumber.trim(),
        lotFields: line.expiryDate ? { expiryDate: line.expiryDate } : void 0,
        quantity: qty,
        unitCost: cost
      });
    }
    const payload = {
      date: this.date() || void 0,
      warehouse: this.defaultWarehouse() || void 0,
      note: this.note().trim() || void 0,
      lines: payloadLines
    };
    this.saving.set(true);
    this.stockService.addOpeningStock(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.saving.set(false);
        this.uiService.success("Opening stock saved successfully");
        this.router.navigate(["/stock/lots"]);
      },
      error: (err) => {
        this.saving.set(false);
        const msg = err?.error?.message || "Failed to save opening stock. Please check your entries.";
        this.errorMessage.set(Array.isArray(msg) ? msg.join(", ") : String(msg));
      }
    });
  }
  static {
    this.\u0275fac = function OpeningStockComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OpeningStockComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpeningStockComponent, selectors: [["app-opening-stock"]], decls: 49, vars: 16, consts: [[1, "opening-stock-page"], ["title", "Opening stock", "subtitle", "Enter stock already in hand by lot before the first purchase receipt"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["role", "alert", 1, "opening-error"], [1, "opening-card"], [1, "opening-header-grid"], ["label", "Opening date", 3, "valueChange", "value"], ["label", "Default warehouse", "placeholder", "Select warehouse", 3, "valueChange", "options", "value"], ["label", "Note", "placeholder", "Optional opening stock note", 3, "valueChange", "value"], [1, "opening-lines-header"], [1, "opening-lines-title"], [1, "opening-lines-sub"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "opening-lines-list"], [1, "opening-line-row"], [1, "opening-footer"], [1, "opening-footer__summary"], [1, "opening-footer__stat"], [1, "opening-footer__label"], [1, "opening-footer__val", "num"], [1, "opening-footer__val", "opening-footer__val--accent", "num"], [1, "opening-footer__actions"], ["variant", "primary", 3, "clicked", "loading", "disabled"], [1, "opening-line-row__index", "num"], [1, "opening-line-row__fields"], ["label", "Product", "placeholder", "Select product", 3, "valueChange", "required", "options", "value"], ["label", "Size", "placeholder", "No size / default", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Lot number", "placeholder", "e.g. LOT-001", 3, "valueChange", "required", "value"], ["label", "Expiry", 3, "valueChange", "value"], ["label", "Quantity", "type", "number", 3, "valueChange", "required", "value"], ["label", "Unit cost (BDT)", "type", "number", 3, "valueChange", "required", "value"], ["label", "Warehouse", "placeholder", "Select warehouse", 3, "valueChange", "required", "options", "value"], [1, "opening-line-row__total"], [1, "opening-line-row__total-label"], [1, "opening-line-row__total-value", "num"], [1, "opening-line-row__remove"], ["variant", "ghost", "size", "sm", "title", "Remove line", 3, "clicked", "disabled"]], template: function OpeningStockComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function OpeningStockComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back to lots");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(6, OpeningStockComponent_Conditional_6_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(7, "section", 5)(8, "div", 6)(9, "app-date-input", 7);
        \u0275\u0275listener("valueChange", function OpeningStockComponent_Template_app_date_input_valueChange_9_listener($event) {
          return ctx.date.set($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "app-select", 8);
        \u0275\u0275listener("valueChange", function OpeningStockComponent_Template_app_select_valueChange_10_listener($event) {
          return ctx.onDefaultWarehouseChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "app-input", 9);
        \u0275\u0275listener("valueChange", function OpeningStockComponent_Template_app_input_valueChange_11_listener($event) {
          return ctx.note.set($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(12, "section", 5)(13, "div", 10)(14, "div")(15, "h2", 11);
        \u0275\u0275text(16, "Lot lines");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "p", 12);
        \u0275\u0275text(18, " Add one row per product, size, lot number, and warehouse. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "app-button", 13);
        \u0275\u0275listener("clicked", function OpeningStockComponent_Template_app_button_clicked_19_listener() {
          return ctx.addLine();
        });
        \u0275\u0275element(20, "lucide-icon", 3);
        \u0275\u0275elementStart(21, "span");
        \u0275\u0275text(22, "Add line");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 14);
        \u0275\u0275repeaterCreate(24, OpeningStockComponent_For_25_Template, 20, 23, "div", 15, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 16)(27, "div", 17)(28, "div", 18)(29, "span", 19);
        \u0275\u0275text(30, "Lines");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "span", 20);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(33, "div", 18)(34, "span", 19);
        \u0275\u0275text(35, "Total qty");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "span", 20);
        \u0275\u0275text(37);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "div", 18)(39, "span", 19);
        \u0275\u0275text(40, "Total value");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "span", 21);
        \u0275\u0275text(42);
        \u0275\u0275pipe(43, "taka");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(44, "div", 22)(45, "app-button", 2);
        \u0275\u0275listener("clicked", function OpeningStockComponent_Template_app_button_clicked_45_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(46, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "app-button", 23);
        \u0275\u0275listener("clicked", function OpeningStockComponent_Template_app_button_clicked_47_listener() {
          return ctx.submit();
        });
        \u0275\u0275text(48, " Save opening stock ");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.errorMessage() ? 6 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("value", ctx.date());
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.warehouseOptions())("value", ctx.defaultWarehouse());
        \u0275\u0275advance();
        \u0275\u0275property("value", ctx.note());
        \u0275\u0275advance(9);
        \u0275\u0275property("img", ctx.PlusIcon)("size", 15);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.lines());
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.lines().length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.totalQuantity());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 14, ctx.totalValue()));
        \u0275\u0275advance(5);
        \u0275\u0275property("loading", ctx.saving())("disabled", ctx.loadingLookups());
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      TakaPipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.opening-stock-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.opening-error[_ngcontent-%COMP%] {\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-danger-tint, #fee2e2);\n  color: var(--color-danger, #b91c1c);\n  border: var(--border-width) solid var(--color-danger, #b91c1c);\n  border-radius: var(--radius);\n  font-size: 13px;\n  font-weight: 500;\n}\n.opening-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.opening-header-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.opening-lines-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.opening-lines-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.opening-lines-sub[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.opening-lines-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.opening-line-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.opening-line-row__index[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  padding-top: 26px;\n  min-width: 24px;\n}\n.opening-line-row__fields[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: var(--space-3);\n  align-items: end;\n}\n.opening-line-row__total[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n  padding-bottom: 6px;\n}\n.opening-line-row__total-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.opening-line-row__total-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.opening-line-row__remove[_ngcontent-%COMP%] {\n  padding-top: 22px;\n}\n.opening-footer[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.opening-footer__summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n}\n.opening-footer__stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.opening-footer__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.opening-footer__val[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.opening-footer__val--accent[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n}\n.opening-footer__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=opening-stock.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpeningStockComponent, [{
    type: Component,
    args: [{ selector: "app-opening-stock", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="opening-stock-page">\n  <app-page-header\n    title="Opening stock"\n    subtitle="Enter stock already in hand by lot before the first purchase receipt"\n  >\n    <app-button variant="secondary" (clicked)="goBack()">\n      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>\n      <span>Back to lots</span>\n    </app-button>\n  </app-page-header>\n\n  @if (errorMessage()) {\n    <div class="opening-error" role="alert">{{ errorMessage() }}</div>\n  }\n\n  <section class="opening-card">\n    <div class="opening-header-grid">\n      <app-date-input\n        label="Opening date"\n        [value]="date()"\n        (valueChange)="date.set($event)"\n      ></app-date-input>\n\n      <app-select\n        label="Default warehouse"\n        placeholder="Select warehouse"\n        [options]="warehouseOptions()"\n        [value]="defaultWarehouse()"\n        (valueChange)="onDefaultWarehouseChange($event)"\n      ></app-select>\n\n      <app-input\n        label="Note"\n        placeholder="Optional opening stock note"\n        [value]="note()"\n        (valueChange)="note.set($event)"\n      ></app-input>\n    </div>\n  </section>\n\n  <section class="opening-card">\n    <div class="opening-lines-header">\n      <div>\n        <h2 class="opening-lines-title">Lot lines</h2>\n        <p class="opening-lines-sub">\n          Add one row per product, size, lot number, and warehouse.\n        </p>\n      </div>\n      <app-button variant="secondary" size="sm" (clicked)="addLine()">\n        <lucide-icon [img]="PlusIcon" [size]="15"></lucide-icon>\n        <span>Add line</span>\n      </app-button>\n    </div>\n\n    <div class="opening-lines-list">\n      @for (line of lines(); track line.uid; let i = $index) {\n        <div class="opening-line-row">\n          <div class="opening-line-row__index num">#{{ i + 1 }}</div>\n\n          <div class="opening-line-row__fields">\n            <app-select\n              label="Product"\n              placeholder="Select product"\n              [required]="true"\n              [options]="productOptions()"\n              [value]="line.product"\n              (valueChange)="onProductChange(line.uid, $event)"\n            ></app-select>\n\n            <app-select\n              label="Size"\n              placeholder="No size / default"\n              [allowEmpty]="true"\n              [options]="getVariantOptions(line.product)"\n              [value]="line.variant"\n              (valueChange)="updateLine(line.uid, { variant: $event })"\n            ></app-select>\n\n            <app-input\n              label="Lot number"\n              placeholder="e.g. LOT-001"\n              [required]="true"\n              [value]="line.lotNumber"\n              (valueChange)="updateLine(line.uid, { lotNumber: $event })"\n            ></app-input>\n\n            <app-date-input\n              label="Expiry"\n              [value]="line.expiryDate"\n              (valueChange)="updateLine(line.uid, { expiryDate: $event })"\n            ></app-date-input>\n\n            <app-input\n              label="Quantity"\n              type="number"\n              [required]="true"\n              [value]="line.quantity"\n              (valueChange)="updateLine(line.uid, { quantity: $event })"\n            ></app-input>\n\n            <app-input\n              label="Unit cost (BDT)"\n              type="number"\n              [required]="true"\n              [value]="line.unitCost"\n              (valueChange)="updateLine(line.uid, { unitCost: $event })"\n            ></app-input>\n\n            <app-select\n              label="Warehouse"\n              placeholder="Select warehouse"\n              [required]="true"\n              [options]="warehouseOptions()"\n              [value]="line.warehouse"\n              (valueChange)="updateLine(line.uid, { warehouse: $event })"\n            ></app-select>\n\n            <div class="opening-line-row__total">\n              <span class="opening-line-row__total-label">Value</span>\n              <span class="opening-line-row__total-value num">{{\n                getLineTotal(line) | taka\n              }}</span>\n            </div>\n          </div>\n\n          <div class="opening-line-row__remove">\n            <app-button\n              variant="ghost"\n              size="sm"\n              title="Remove line"\n              [disabled]="lines().length <= 1"\n              (clicked)="removeLine(line.uid)"\n            >\n              <lucide-icon [img]="Trash2Icon" [size]="15"></lucide-icon>\n            </app-button>\n          </div>\n        </div>\n      }\n    </div>\n\n    <div class="opening-footer">\n      <div class="opening-footer__summary">\n        <div class="opening-footer__stat">\n          <span class="opening-footer__label">Lines</span>\n          <span class="opening-footer__val num">{{ lines().length }}</span>\n        </div>\n        <div class="opening-footer__stat">\n          <span class="opening-footer__label">Total qty</span>\n          <span class="opening-footer__val num">{{ totalQuantity() }}</span>\n        </div>\n        <div class="opening-footer__stat">\n          <span class="opening-footer__label">Total value</span>\n          <span class="opening-footer__val opening-footer__val--accent num">{{\n            totalValue() | taka\n          }}</span>\n        </div>\n      </div>\n\n      <div class="opening-footer__actions">\n        <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>\n        <app-button\n          variant="primary"\n          [loading]="saving()"\n          [disabled]="loadingLookups()"\n          (clicked)="submit()"\n        >\n          Save opening stock\n        </app-button>\n      </div>\n    </div>\n  </section>\n</div>\n', styles: ["/* src/app/pages/stock/opening-stock/opening-stock.component.scss */\n:host {\n  display: block;\n}\n.opening-stock-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.opening-error {\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-danger-tint, #fee2e2);\n  color: var(--color-danger, #b91c1c);\n  border: var(--border-width) solid var(--color-danger, #b91c1c);\n  border-radius: var(--radius);\n  font-size: 13px;\n  font-weight: 500;\n}\n.opening-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.opening-header-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: var(--space-3);\n}\n.opening-lines-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.opening-lines-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.opening-lines-sub {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.opening-lines-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.opening-line-row {\n  display: flex;\n  align-items: flex-start;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.opening-line-row__index {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  padding-top: 26px;\n  min-width: 24px;\n}\n.opening-line-row__fields {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: var(--space-3);\n  align-items: end;\n}\n.opening-line-row__total {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n  padding-bottom: 6px;\n}\n.opening-line-row__total-label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.opening-line-row__total-value {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.opening-line-row__remove {\n  padding-top: 22px;\n}\n.opening-footer {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.opening-footer__summary {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n}\n.opening-footer__stat {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.opening-footer__label {\n  font-size: 11px;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.opening-footer__val {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.opening-footer__val--accent {\n  color: var(--color-accent);\n}\n.opening-footer__actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=opening-stock.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpeningStockComponent, { className: "OpeningStockComponent", filePath: "src/app/pages/stock/opening-stock/opening-stock.component.ts", lineNumber: 66 });
})();
export {
  OpeningStockComponent
};
//# sourceMappingURL=chunk-CO6SIJ4E.js.map
