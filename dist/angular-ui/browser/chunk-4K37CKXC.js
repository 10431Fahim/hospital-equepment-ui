import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatDateDMY
} from "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule,
  Printer,
  Square,
  SquareCheckBig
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
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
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

// src/app/pages/stock/lot-labels/lot-labels.component.ts
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.key;
function LotLabelsComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wh_r1 = ctx.$implicit;
    \u0275\u0275property("value", wh_r1._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(wh_r1.name);
  }
}
function LotLabelsComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Loading lots...");
    \u0275\u0275elementEnd();
  }
}
function LotLabelsComponent_Conditional_26_For_19_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 30);
    \u0275\u0275listener("ngModelChange", function LotLabelsComponent_Conditional_26_For_19_Conditional_14_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const lot_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setCopies(lot_r3._id, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lot_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngModel", ctx_r3.selectedCopies()[lot_r3._id]);
  }
}
function LotLabelsComponent_Conditional_26_For_19_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function LotLabelsComponent_Conditional_26_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 27);
    \u0275\u0275listener("click", function LotLabelsComponent_Conditional_26_For_19_Template_tr_click_0_listener() {
      const lot_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleLot(lot_r3));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275element(2, "lucide-icon", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 25);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 25);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 28);
    \u0275\u0275listener("click", function LotLabelsComponent_Conditional_26_For_19_Template_td_click_13_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275conditionalCreate(14, LotLabelsComponent_Conditional_26_For_19_Conditional_14_Template, 1, 1, "input", 29)(15, LotLabelsComponent_Conditional_26_For_19_Conditional_15_Template, 2, 0, "span", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const lot_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("lot-labels-row--selected", ctx_r3.isSelected(lot_r3._id));
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r3.isSelected(lot_r3._id) ? ctx_r3.CheckSquareIcon : ctx_r3.SquareIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getProductName(lot_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getSizeLabel(lot_r3) || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(lot_r3.lotNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getExpiry(lot_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getWarehouseName(lot_r3));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.isSelected(lot_r3._id) ? 14 : 15);
  }
}
function LotLabelsComponent_Conditional_26_ForEmpty_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 31);
    \u0275\u0275text(2, " No matching lots found. ");
    \u0275\u0275elementEnd()();
  }
}
function LotLabelsComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "table", 23)(2, "thead")(3, "tr");
    \u0275\u0275element(4, "th", 24);
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Lot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 25);
    \u0275\u0275text(16, "Copies");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, LotLabelsComponent_Conditional_26_For_19_Template, 16, 10, "tr", 26, _forTrack0, false, LotLabelsComponent_Conditional_26_ForEmpty_20_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r3.filteredLots());
  }
}
function LotLabelsComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1, " Select one or more lots on the left to preview printable labels. ");
    \u0275\u0275elementEnd();
  }
}
function LotLabelsComponent_Conditional_34_For_2_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect", 38);
  }
  if (rf & 2) {
    const bar_r6 = ctx.$implicit;
    \u0275\u0275attribute("x", bar_r6.x)("width", bar_r6.w);
  }
}
function LotLabelsComponent_Conditional_34_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 32)(1, "div", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 34)(4, "span");
    \u0275\u0275text(5, "Size: ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 25);
    \u0275\u0275text(9, "Exp: ");
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 35);
    \u0275\u0275text(13, " Lot: ");
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 36);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 37);
    \u0275\u0275repeaterCreate(18, LotLabelsComponent_Conditional_34_For_2_For_19_Template, 1, 2, ":svg:rect", 38, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(20, "div", 39);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const label_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(label_r7.productName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(label_r7.sizeLabel);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(label_r7.expiryText);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(label_r7.lotNumber);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(label_r7.bars);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", label_r7.barcodeText, " ");
  }
}
function LotLabelsComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275repeaterCreate(1, LotLabelsComponent_Conditional_34_For_2_Template, 22, 5, "article", 32, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.previewLabels());
  }
}
var LotLabelsComponent = class _LotLabelsComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.stockService = inject(StockService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PrinterIcon = Printer;
    this.CheckSquareIcon = SquareCheckBig;
    this.SquareIcon = Square;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lots = signal([], ...ngDevMode ? [{ debugName: "lots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = signal("", ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseFilter = signal("", ...ngDevMode ? [{ debugName: "warehouseFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCopies = signal({}, ...ngDevMode ? [{ debugName: "selectedCopies" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productById = computed(() => {
      const map = /* @__PURE__ */ new Map();
      for (const p of this.products()) {
        map.set(p._id, p);
      }
      return map;
    }, ...ngDevMode ? [{ debugName: "productById" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredLots = computed(() => {
      const term = this.search().trim().toLowerCase();
      const wh = this.warehouseFilter();
      return this.lots().filter((lot) => {
        if (wh) {
          const lotWh = typeof lot.warehouse === "string" ? lot.warehouse : lot.warehouse?._id ?? "";
          if (lotWh !== wh) {
            return false;
          }
        }
        if (!term) {
          return true;
        }
        const lotNo = (lot.lotNumber ?? "").toLowerCase();
        const prodName = this.getProductName(lot).toLowerCase();
        const size = this.getSizeLabel(lot).toLowerCase();
        const barcode = this.getBarcodeText(lot).toLowerCase();
        return lotNo.includes(term) || prodName.includes(term) || size.includes(term) || barcode.includes(term);
      });
    }, ...ngDevMode ? [{ debugName: "filteredLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedLotCount = computed(() => Object.keys(this.selectedCopies()).length, ...ngDevMode ? [{ debugName: "selectedLotCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.previewLabels = computed(() => {
      const copiesMap = this.selectedCopies();
      const lotById = /* @__PURE__ */ new Map();
      for (const l of this.lots()) {
        lotById.set(l._id, l);
      }
      const result = [];
      for (const [lotId, rawCopies] of Object.entries(copiesMap)) {
        const lot = lotById.get(lotId);
        if (!lot) {
          continue;
        }
        const copies = Math.max(1, Math.min(50, Math.floor(rawCopies || 1)));
        const barcodeText = this.getBarcodeText(lot);
        const bars = this.buildBarcodeBars(barcodeText);
        const productName = this.getProductName(lot);
        const sizeLabel = this.getSizeLabel(lot) || "Standard";
        const expiryText = formatDateDMY(lot.lotFields?.expiryDate) || "No expiry";
        for (let i = 0; i < copies; i++) {
          result.push({
            key: `${lot._id}-${i}`,
            lotId: lot._id,
            productName,
            sizeLabel,
            lotNumber: lot.lotNumber,
            expiryText,
            barcodeText,
            bars
          });
        }
      }
      return result;
    }, ...ngDevMode ? [{ debugName: "previewLabels" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadData();
  }
  goBack() {
    void this.router.navigate(["/stock/lots"]);
  }
  isSelected(lotId) {
    return lotId in this.selectedCopies();
  }
  toggleLot(lot) {
    this.selectedCopies.update((curr) => {
      const next = __spreadValues({}, curr);
      if (lot._id in next) {
        delete next[lot._id];
      } else {
        next[lot._id] = 1;
      }
      return next;
    });
  }
  setCopies(lotId, value) {
    const parsed = Math.max(1, Math.min(50, Math.floor(Number(value) || 1)));
    this.selectedCopies.update((curr) => __spreadProps(__spreadValues({}, curr), { [lotId]: parsed }));
  }
  selectAllVisible() {
    const visible = this.filteredLots();
    this.selectedCopies.update((curr) => {
      const next = __spreadValues({}, curr);
      for (const lot of visible) {
        if (!(lot._id in next)) {
          next[lot._id] = 1;
        }
      }
      return next;
    });
  }
  clearSelection() {
    this.selectedCopies.set({});
  }
  printLabels() {
    if (this.previewLabels().length === 0) {
      this.uiService.error("Select at least one lot to print");
      return;
    }
    window.print();
  }
  getProductName(lot) {
    if (typeof lot.product === "object" && lot.product) {
      return lot.product.name;
    }
    return (typeof lot.product === "string" ? this.productById().get(lot.product)?.name : void 0) ?? "\u2014";
  }
  getSizeLabel(lot) {
    if (typeof lot.variant === "object" && lot.variant) {
      const v = lot.variant;
      return v.sizeLabel || v.name || "";
    }
    return "";
  }
  getWarehouseName(lot) {
    if (typeof lot.warehouse === "object" && lot.warehouse) {
      return lot.warehouse.name;
    }
    return "\u2014";
  }
  getExpiry(lot) {
    return formatDateDMY(lot.lotFields?.expiryDate) || "\u2014";
  }
  getBarcodeText(lot) {
    return lot.lotFields?.barcode || lot.barcode || lot.lotNumber || lot._id;
  }
  loadData() {
    this.loading.set(true);
    forkJoin({
      lots: this.stockService.getAllLots({ page: 1, pageSize: 200 }),
      products: this.productService.getAllProducts({ pageSize: 200 }),
      warehouses: this.setupService.getWarehouses({ pageSize: 100 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ lots, products, warehouses }) => {
        this.loading.set(false);
        this.lots.set(lots.data ?? []);
        this.products.set(products.data ?? []);
        this.warehouses.set(warehouses.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load lots for label printing");
      }
    });
  }
  buildBarcodeBars(code) {
    const bars = [];
    let x = 2;
    bars.push({ x, w: 2 }, { x: x + 4, w: 1 });
    x += 7;
    for (let i = 0; i < code.length; i++) {
      const charCode = code.charCodeAt(i);
      const pattern = [
        charCode % 3 + 1,
        (charCode >> 2) % 2 + 1,
        (charCode >> 4) % 3 + 1,
        (charCode >> 6) % 2 + 1
      ];
      for (let j = 0; j < pattern.length; j++) {
        const w = pattern[j];
        if (j % 2 === 0) {
          bars.push({ x, w });
        }
        x += w + 1;
      }
      if (x > 170) {
        break;
      }
    }
    bars.push({ x, w: 1 }, { x: x + 3, w: 2 });
    return bars;
  }
  static {
    this.\u0275fac = function LotLabelsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LotLabelsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LotLabelsComponent, selectors: [["app-lot-labels"]], decls: 35, vars: 12, consts: [[1, "lot-labels-page"], [1, "no-print"], ["title", "Lot labels", "subtitle", "Select lots to preview and print barcode labels"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary", 3, "clicked", "disabled"], [1, "lot-labels-layout"], [1, "lot-labels-picker", "no-print"], [1, "lot-labels-picker__toolbar"], ["type", "search", "placeholder", "Search product, lot, barcode...", 1, "lot-labels-control", 3, "ngModelChange", "ngModel"], [1, "lot-labels-control", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "lot-labels-picker__bulk"], ["variant", "ghost", "size", "sm", 3, "clicked"], ["variant", "ghost", "size", "sm", 3, "clicked", "disabled"], [1, "lot-labels-empty"], [1, "lot-labels-table-wrap"], [1, "lot-labels-preview"], [1, "lot-labels-preview__header", "no-print"], [1, "lot-labels-muted"], [1, "lot-labels-empty", "no-print"], [1, "lot-labels-print-grid"], [1, "lot-labels-table"], [2, "width", "36px"], [1, "num"], [3, "lot-labels-row--selected"], [3, "click"], [1, "num", 3, "click"], ["type", "number", "min", "1", "max", "50", 1, "lot-labels-copies-input", "num", 3, "ngModel"], ["type", "number", "min", "1", "max", "50", 1, "lot-labels-copies-input", "num", 3, "ngModelChange", "ngModel"], ["colspan", "7", 1, "lot-labels-empty"], [1, "lot-label-card"], [1, "lot-label-card__product"], [1, "lot-label-card__meta"], [1, "lot-label-card__lot", "num"], [1, "lot-label-card__barcode"], ["viewBox", "0 0 180 34", "preserveAspectRatio", "none", "aria-hidden", "true", 1, "lot-label-card__svg"], ["y", "2", "height", "30", "fill", "#111827"], [1, "lot-label-card__code", "num"]], template: function LotLabelsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "app-page-header", 2)(3, "app-button", 3);
        \u0275\u0275listener("clicked", function LotLabelsComponent_Template_app_button_clicked_3_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(4, "lucide-icon", 4);
        \u0275\u0275elementStart(5, "span");
        \u0275\u0275text(6, "Back to lots");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "app-button", 5);
        \u0275\u0275listener("clicked", function LotLabelsComponent_Template_app_button_clicked_7_listener() {
          return ctx.printLabels();
        });
        \u0275\u0275element(8, "lucide-icon", 4);
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(11, "div", 6)(12, "section", 7)(13, "div", 8)(14, "input", 9);
        \u0275\u0275listener("ngModelChange", function LotLabelsComponent_Template_input_ngModelChange_14_listener($event) {
          return ctx.search.set($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "select", 10);
        \u0275\u0275listener("ngModelChange", function LotLabelsComponent_Template_select_ngModelChange_15_listener($event) {
          return ctx.warehouseFilter.set($event);
        });
        \u0275\u0275elementStart(16, "option", 11);
        \u0275\u0275text(17, "All warehouses");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(18, LotLabelsComponent_For_19_Template, 2, 2, "option", 12, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 13)(21, "app-button", 14);
        \u0275\u0275listener("clicked", function LotLabelsComponent_Template_app_button_clicked_21_listener() {
          return ctx.selectAllVisible();
        });
        \u0275\u0275text(22, " Select visible ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "app-button", 15);
        \u0275\u0275listener("clicked", function LotLabelsComponent_Template_app_button_clicked_23_listener() {
          return ctx.clearSelection();
        });
        \u0275\u0275text(24, " Clear ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(25, LotLabelsComponent_Conditional_25_Template, 2, 0, "div", 16)(26, LotLabelsComponent_Conditional_26_Template, 21, 1, "div", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "section", 18)(28, "div", 19)(29, "h3");
        \u0275\u0275text(30, "Label preview");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "span", 20);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(33, LotLabelsComponent_Conditional_33_Template, 2, 0, "div", 21)(34, LotLabelsComponent_Conditional_34_Template, 3, 0, "div", 22);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.previewLabels().length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PrinterIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Print labels (", ctx.previewLabels().length, ")");
        \u0275\u0275advance(4);
        \u0275\u0275property("ngModel", ctx.search());
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.warehouseFilter());
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.warehouses());
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", ctx.selectedLotCount() === 0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 25 : 26);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", ctx.previewLabels().length, " label(s) ready ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.previewLabels().length === 0 ? 33 : 34);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NumberValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      MinValidator,
      MaxValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent
    ], styles: ["\n.lot-labels-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.lot-labels-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.2fr 1fr;\n  gap: var(--space-4);\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .lot-labels-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.lot-labels-picker[_ngcontent-%COMP%], \n.lot-labels-preview[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  overflow: hidden;\n}\n.lot-labels-picker__toolbar[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  align-items: center;\n}\n.lot-labels-control[_ngcontent-%COMP%] {\n  height: 36px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n  flex: 1 1 160px;\n}\n.lot-labels-picker__bulk[_ngcontent-%COMP%] {\n  display: flex;\n  gap: var(--space-1);\n}\n.lot-labels-table-wrap[_ngcontent-%COMP%] {\n  max-height: 540px;\n  overflow: auto;\n}\n.lot-labels-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lot-labels-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.lot-labels-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  text-align: left;\n}\n.lot-labels-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: var(--font-size-caption);\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  position: sticky;\n  top: 0;\n}\n.lot-labels-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.lot-labels-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-page);\n}\n.lot-labels-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.lot-labels-row--selected[_ngcontent-%COMP%] {\n  background-color: rgba(31, 95, 91, 0.08);\n}\n.lot-labels-copies-input[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 30px;\n  padding: 0 var(--space-1);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  text-align: right;\n}\n.lot-labels-preview__header[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.lot-labels-preview__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  font-weight: 600;\n}\n.lot-labels-empty[_ngcontent-%COMP%] {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.lot-labels-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: var(--font-size-caption);\n}\n.lot-labels-print-grid[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\n  gap: var(--space-3);\n}\n.lot-label-card[_ngcontent-%COMP%] {\n  border: 1px dashed var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: var(--space-2) var(--space-3);\n  background-color: #ffffff;\n  color: #111827;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.lot-label-card__product[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  line-height: 1.25;\n}\n.lot-label-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: var(--space-2);\n  font-size: 11px;\n  color: #374151;\n}\n.lot-label-card__lot[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #111827;\n}\n.lot-label-card__barcode[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.lot-label-card__svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 30px;\n}\n.lot-label-card__code[_ngcontent-%COMP%] {\n  font-size: 10px;\n  letter-spacing: 0.08em;\n  color: #111827;\n}\n/*# sourceMappingURL=lot-labels.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LotLabelsComponent, [{
    type: Component,
    args: [{ selector: "app-lot-labels", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="lot-labels-page">
  <div class="no-print">
    <app-page-header
      title="Lot labels"
      subtitle="Select lots to preview and print barcode labels"
    >
      <app-button variant="secondary" (clicked)="goBack()">
        <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
        <span>Back to lots</span>
      </app-button>
      <app-button
        variant="primary"
        [disabled]="previewLabels().length === 0"
        (clicked)="printLabels()"
      >
        <lucide-icon [img]="PrinterIcon" [size]="16"></lucide-icon>
        <span>Print labels ({{ previewLabels().length }})</span>
      </app-button>
    </app-page-header>
  </div>

  <div class="lot-labels-layout">
    <section class="lot-labels-picker no-print">
      <div class="lot-labels-picker__toolbar">
        <input
          type="search"
          class="lot-labels-control"
          [ngModel]="search()"
          (ngModelChange)="search.set($event)"
          placeholder="Search product, lot, barcode..."
        />
        <select
          class="lot-labels-control"
          [ngModel]="warehouseFilter()"
          (ngModelChange)="warehouseFilter.set($event)"
        >
          <option value="">All warehouses</option>
          @for (wh of warehouses(); track wh._id) {
            <option [value]="wh._id">{{ wh.name }}</option>
          }
        </select>
        <div class="lot-labels-picker__bulk">
          <app-button variant="ghost" size="sm" (clicked)="selectAllVisible()">
            Select visible
          </app-button>
          <app-button
            variant="ghost"
            size="sm"
            [disabled]="selectedLotCount() === 0"
            (clicked)="clearSelection()"
          >
            Clear
          </app-button>
        </div>
      </div>

      @if (loading()) {
        <div class="lot-labels-empty">Loading lots...</div>
      } @else {
        <div class="lot-labels-table-wrap">
          <table class="lot-labels-table">
            <thead>
              <tr>
                <th style="width: 36px"></th>
                <th>Product</th>
                <th>Size</th>
                <th>Lot</th>
                <th>Expiry</th>
                <th>Warehouse</th>
                <th class="num">Copies</th>
              </tr>
            </thead>
            <tbody>
              @for (lot of filteredLots(); track lot._id) {
                <tr
                  [class.lot-labels-row--selected]="isSelected(lot._id)"
                  (click)="toggleLot(lot)"
                >
                  <td>
                    <lucide-icon
                      [img]="
                        isSelected(lot._id) ? CheckSquareIcon : SquareIcon
                      "
                      [size]="16"
                    ></lucide-icon>
                  </td>
                  <td>{{ getProductName(lot) }}</td>
                  <td>{{ getSizeLabel(lot) || '\u2014' }}</td>
                  <td class="num">{{ lot.lotNumber }}</td>
                  <td class="num">{{ getExpiry(lot) }}</td>
                  <td>{{ getWarehouseName(lot) }}</td>
                  <td class="num" (click)="$event.stopPropagation()">
                    @if (isSelected(lot._id)) {
                      <input
                        type="number"
                        min="1"
                        max="50"
                        class="lot-labels-copies-input num"
                        [ngModel]="selectedCopies()[lot._id]"
                        (ngModelChange)="setCopies(lot._id, $event)"
                      />
                    } @else {
                      <span class="lot-labels-muted">\u2014</span>
                    }
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="lot-labels-empty">
                    No matching lots found.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>

    <section class="lot-labels-preview">
      <div class="lot-labels-preview__header no-print">
        <h3>Label preview</h3>
        <span class="lot-labels-muted">
          {{ previewLabels().length }} label(s) ready
        </span>
      </div>

      @if (previewLabels().length === 0) {
        <div class="lot-labels-empty no-print">
          Select one or more lots on the left to preview printable labels.
        </div>
      } @else {
        <div class="lot-labels-print-grid">
          @for (label of previewLabels(); track label.key) {
            <article class="lot-label-card">
              <div class="lot-label-card__product">{{ label.productName }}</div>
              <div class="lot-label-card__meta">
                <span>Size: <strong>{{ label.sizeLabel }}</strong></span>
                <span class="num">Exp: <strong>{{ label.expiryText }}</strong></span>
              </div>
              <div class="lot-label-card__lot num">
                Lot: <strong>{{ label.lotNumber }}</strong>
              </div>
              <div class="lot-label-card__barcode">
                <svg
                  class="lot-label-card__svg"
                  viewBox="0 0 180 34"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  @for (bar of label.bars; track $index) {
                    <rect
                      [attr.x]="bar.x"
                      y="2"
                      [attr.width]="bar.w"
                      height="30"
                      fill="#111827"
                    ></rect>
                  }
                </svg>
                <div class="lot-label-card__code num">
                  {{ label.barcodeText }}
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>
  </div>
</div>
`, styles: ["/* src/app/pages/stock/lot-labels/lot-labels.component.scss */\n.lot-labels-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.lot-labels-layout {\n  display: grid;\n  grid-template-columns: 1.2fr 1fr;\n  gap: var(--space-4);\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .lot-labels-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.lot-labels-picker,\n.lot-labels-preview {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  overflow: hidden;\n}\n.lot-labels-picker__toolbar {\n  padding: var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  align-items: center;\n}\n.lot-labels-control {\n  height: 36px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n  flex: 1 1 160px;\n}\n.lot-labels-picker__bulk {\n  display: flex;\n  gap: var(--space-1);\n}\n.lot-labels-table-wrap {\n  max-height: 540px;\n  overflow: auto;\n}\n.lot-labels-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lot-labels-table th,\n.lot-labels-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  text-align: left;\n}\n.lot-labels-table th {\n  font-size: var(--font-size-caption);\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  position: sticky;\n  top: 0;\n}\n.lot-labels-table tbody tr {\n  cursor: pointer;\n}\n.lot-labels-table tbody tr:hover {\n  background-color: var(--color-page);\n}\n.lot-labels-table .num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.lot-labels-row--selected {\n  background-color: rgba(31, 95, 91, 0.08);\n}\n.lot-labels-copies-input {\n  width: 56px;\n  height: 30px;\n  padding: 0 var(--space-1);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  text-align: right;\n}\n.lot-labels-preview__header {\n  padding: var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.lot-labels-preview__header h3 {\n  margin: 0;\n  font-size: var(--font-size-body);\n  font-weight: 600;\n}\n.lot-labels-empty {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.lot-labels-muted {\n  color: var(--color-muted);\n  font-size: var(--font-size-caption);\n}\n.lot-labels-print-grid {\n  padding: var(--space-3);\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\n  gap: var(--space-3);\n}\n.lot-label-card {\n  border: 1px dashed var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: var(--space-2) var(--space-3);\n  background-color: #ffffff;\n  color: #111827;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.lot-label-card__product {\n  font-size: 13px;\n  font-weight: 700;\n  line-height: 1.25;\n}\n.lot-label-card__meta {\n  display: flex;\n  justify-content: space-between;\n  gap: var(--space-2);\n  font-size: 11px;\n  color: #374151;\n}\n.lot-label-card__lot {\n  font-size: 11px;\n  color: #111827;\n}\n.lot-label-card__barcode {\n  margin-top: 2px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.lot-label-card__svg {\n  width: 100%;\n  height: 30px;\n}\n.lot-label-card__code {\n  font-size: 10px;\n  letter-spacing: 0.08em;\n  color: #111827;\n}\n/*# sourceMappingURL=lot-labels.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LotLabelsComponent, { className: "LotLabelsComponent", filePath: "src/app/pages/stock/lot-labels/lot-labels.component.ts", lineNumber: 62 });
})();
export {
  LotLabelsComponent
};
//# sourceMappingURL=chunk-4K37CKXC.js.map
