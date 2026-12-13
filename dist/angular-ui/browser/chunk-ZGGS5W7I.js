import {
  StockTransferCancelDialogComponent
} from "./chunk-QW7VMHFQ.js";
import {
  StockTransferService,
  getStockTransferLineLotNumber,
  getStockTransferLineProductCode,
  getStockTransferLineProductName,
  getStockTransferLineTargetLotNumber,
  getStockTransferLineVariantLabel,
  getStockTransferStatusLabel,
  getStockTransferStatusTone,
  getStockTransferTotalQty,
  getStockTransferWarehouseName
} from "./chunk-5JI3MYUQ.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  BadgeComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MatDialog,
  MatDialogModule,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock-transfer/stock-transfer-detail/stock-transfer-detail.component.ts
var _c0 = () => ["stock", "cancel"];
function StockTransferDetailComponent_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 6);
    \u0275\u0275listener("clicked", function StockTransferDetailComponent_Conditional_5_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelTransfer());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275text(3, " Cancel transfer ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function StockTransferDetailComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockTransferDetailComponent_Conditional_5_ng_container_0_Template, 4, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c0));
  }
}
function StockTransferDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading stock transfer details...");
    \u0275\u0275elementEnd();
  }
}
function StockTransferDetailComponent_Conditional_7_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "dateDmy");
  }
  if (rf & 2) {
    const st_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" on ", \u0275\u0275pipeBind1(1, 1, st_r3.cancelledAt), " ");
  }
}
function StockTransferDetailComponent_Conditional_7_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Reason: ", st_r3.cancelReason);
  }
}
function StockTransferDetailComponent_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 26);
    \u0275\u0275text(2, " Transfer cancelled ");
    \u0275\u0275conditionalCreate(3, StockTransferDetailComponent_Conditional_7_Conditional_0_Conditional_3_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, StockTransferDetailComponent_Conditional_7_Conditional_0_Conditional_4_Template, 2, 1, "p", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(st_r3.cancelledAt ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(st_r3.cancelReason ? 4 : -1);
  }
}
function StockTransferDetailComponent_Conditional_7_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "dt", 14);
    \u0275\u0275text(2, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const st_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(st_r3.note);
  }
}
function StockTransferDetailComponent_Conditional_7_For_57_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getProductCode(line_r4));
  }
}
function StockTransferDetailComponent_Conditional_7_For_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 28)(3, "span", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, StockTransferDetailComponent_Conditional_7_For_57_Conditional_5_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 21);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 21);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 21);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getProductName(line_r4));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getProductCode(line_r4) ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getVariantLabel(line_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getSourceLotNumber(line_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getTargetLotNumber(line_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r4.quantity);
  }
}
function StockTransferDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, StockTransferDetailComponent_Conditional_7_Conditional_0_Template, 5, 2, "div", 7);
    \u0275\u0275elementStart(1, "div", 8)(2, "div", 9)(3, "h2", 10);
    \u0275\u0275text(4, "Transfer summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-badge", 11);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "dl", 12)(8, "div", 13)(9, "dt", 14);
    \u0275\u0275text(10, "Transfer no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "dd", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 13)(14, "dt", 14);
    \u0275\u0275text(15, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd", 15);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 13)(20, "dt", 14);
    \u0275\u0275text(21, "From warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "dd", 16);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 13)(25, "dt", 14);
    \u0275\u0275text(26, "To warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "dd", 16);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 13)(30, "dt", 14);
    \u0275\u0275text(31, "Created by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "dd", 16);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(34, StockTransferDetailComponent_Conditional_7_Conditional_34_Template, 5, 1, "div", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 8)(36, "div", 9)(37, "h2", 10);
    \u0275\u0275text(38, "Transferred lots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 18);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 19)(42, "table", 20)(43, "thead")(44, "tr")(45, "th");
    \u0275\u0275text(46, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "th");
    \u0275\u0275text(48, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "th");
    \u0275\u0275text(50, "Source lot no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "th");
    \u0275\u0275text(52, "Destination lot no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "th", 21);
    \u0275\u0275text(54, "Qty");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "tbody");
    \u0275\u0275repeaterCreate(56, StockTransferDetailComponent_Conditional_7_For_57_Template, 14, 6, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div", 22)(59, "div", 23)(60, "span", 24);
    \u0275\u0275text(61, "Total transferred qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span", 25);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const st_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(st_r3.status === "cancelled" ? 0 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("tone", ctx_r1.getStatusTone());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getStatusLabel());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(st_r3.transferNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 11, st_r3.date));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getFromWarehouseName());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getToWarehouseName());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getCreatedByName());
    \u0275\u0275advance();
    \u0275\u0275conditional(st_r3.note ? 34 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r1.totalQty(), " units");
    \u0275\u0275advance(16);
    \u0275\u0275repeater(st_r3.lines);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.totalQty(), " ");
  }
}
var StockTransferDetailComponent = class _StockTransferDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.stockTransferService = inject(StockTransferService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.XCircleIcon = CircleX;
    this.transferId = signal("", ...ngDevMode ? [{ debugName: "transferId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.transfer = signal(null, ...ngDevMode ? [{ debugName: "transfer" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const st = this.transfer();
      return Boolean(st && st.status === "posted");
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalQty = computed(() => {
      const st = this.transfer();
      return st ? getStockTransferTotalQty(st) : 0;
    }, ...ngDevMode ? [{ debugName: "totalQty" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.transferId.set(id);
    if (id) {
      this.loadTransfer(id);
    } else {
      void this.router.navigate(["/stock/transfers"]);
    }
  }
  goBack() {
    void this.router.navigate(["/stock/transfers"]);
  }
  cancelTransfer() {
    const st = this.transfer();
    if (!st || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(StockTransferCancelDialogComponent, {
      data: {
        transferNo: st.transferNo,
        fromWarehouseName: this.getFromWarehouseName(),
        toWarehouseName: this.getToWarehouseName()
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.stockTransferService.cancelTransfer(st._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Stock transfer cancelled");
            this.loadTransfer(st._id);
          } else {
            this.uiService.error(res.message || "Could not cancel stock transfer");
          }
        },
        error: () => {
          this.uiService.error("Failed to cancel stock transfer. Please try again.");
        }
      });
    });
  }
  getStatusLabel() {
    const st = this.transfer();
    return st ? getStockTransferStatusLabel(st.status) : "";
  }
  getStatusTone() {
    const st = this.transfer();
    return st ? getStockTransferStatusTone(st.status) : "neutral";
  }
  getFromWarehouseName() {
    const st = this.transfer();
    return st ? getStockTransferWarehouseName(st.fromWarehouse) : "\u2014";
  }
  getToWarehouseName() {
    const st = this.transfer();
    return st ? getStockTransferWarehouseName(st.toWarehouse) : "\u2014";
  }
  getCreatedByName() {
    const st = this.transfer();
    if (st && typeof st.createdBy === "object" && st.createdBy !== null) {
      return st.createdBy.name || st.createdBy.email || "\u2014";
    }
    return "\u2014";
  }
  getProductName(line) {
    return getStockTransferLineProductName(line);
  }
  getProductCode(line) {
    return getStockTransferLineProductCode(line);
  }
  getVariantLabel(line) {
    return getStockTransferLineVariantLabel(line);
  }
  getSourceLotNumber(line) {
    return getStockTransferLineLotNumber(line);
  }
  getTargetLotNumber(line) {
    return getStockTransferLineTargetLotNumber(line);
  }
  loadTransfer(id) {
    this.loading.set(true);
    this.stockTransferService.getTransferById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.transfer.set(res.data);
        } else {
          this.uiService.error(res.message || "Stock transfer not found");
          void this.router.navigate(["/stock/transfers"]);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load stock transfer details");
        void this.router.navigate(["/stock/transfers"]);
      }
    });
  }
  static {
    this.\u0275fac = function StockTransferDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockTransferDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockTransferDetailComponent, selectors: [["app-stock-transfer-detail"]], decls: 8, vars: 6, consts: [[1, "page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "loading-card"], [4, "appCan"], ["variant", "danger", 3, "clicked"], ["role", "status", 1, "cancel-banner"], [1, "st-card"], [1, "st-card__header"], [1, "st-card__title"], [3, "tone"], [1, "meta-grid"], [1, "meta-item"], [1, "meta-item__label"], [1, "meta-item__value", "meta-item__value--num"], [1, "meta-item__value"], [1, "meta-item", "meta-item--full"], [1, "st-card__count"], [1, "table-wrap"], [1, "lines-table"], [1, "num"], [1, "st-summary"], [1, "st-summary__item"], [1, "st-summary__label"], [1, "st-summary__value", "st-summary__value--strong"], [1, "cancel-banner__title"], [1, "cancel-banner__reason"], [1, "product-cell"], [1, "product-cell__name"], [1, "product-cell__code"]], template: function StockTransferDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function StockTransferDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back to transfers ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, StockTransferDetailComponent_Conditional_5_Template, 1, 2, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, StockTransferDetailComponent_Conditional_6_Template, 2, 0, "div", 4)(7, StockTransferDetailComponent_Conditional_7_Template, 64, 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_5_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ((tmp_0_0 = ctx.transfer()) == null ? null : tmp_0_0.transferNo) || "Stock transfer")("subtitle", ctx.transfer() ? ctx.getFromWarehouseName() + " \u2192 " + ctx.getToWarehouseName() : "Stock transfer details");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canCancel() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 6 : (tmp_5_0 = ctx.transfer()) ? 7 : -1, tmp_5_0);
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.cancel-banner[_ngcontent-%COMP%] {\n  padding: var(--space-3) var(--space-4);\n  background-color: rgba(176, 58, 46, 0.08);\n  border: var(--border-width) solid rgba(176, 58, 46, 0.28);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n}\n.cancel-banner__title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n}\n.cancel-banner__reason[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.st-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.st-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.st-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.st-card__count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3) var(--space-4);\n  margin: 0;\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.meta-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item__value[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.meta-item__value--num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n}\n.lines-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.lines-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  text-align: left;\n  border-bottom: var(--border-width) solid var(--color-border);\n  white-space: nowrap;\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n}\n.lines-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.product-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.product-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-cell__code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.st-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.st-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.st-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.st-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.st-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n/*# sourceMappingURL=stock-transfer-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockTransferDetailComponent, [{
    type: Component,
    args: [{ selector: "app-stock-transfer-detail", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    [title]="transfer()?.transferNo || 'Stock transfer'"
    [subtitle]="transfer() ? (getFromWarehouseName() + ' \u2192 ' + getToWarehouseName()) : 'Stock transfer details'"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back to transfers
    </app-button>

    @if (canCancel()) {
      <ng-container *appCan="['stock', 'cancel']">
        <app-button variant="danger" (clicked)="cancelTransfer()">
          <lucide-icon [img]="XCircleIcon" [size]="16" />
          Cancel transfer
        </app-button>
      </ng-container>
    }
  </app-page-header>

  @if (loading()) {
    <div class="loading-card">Loading stock transfer details...</div>
  } @else if (transfer(); as st) {
    @if (st.status === 'cancelled') {
      <div class="cancel-banner" role="status">
        <div class="cancel-banner__title">
          Transfer cancelled
          @if (st.cancelledAt) {
            on {{ st.cancelledAt | dateDmy }}
          }
        </div>
        @if (st.cancelReason) {
          <p class="cancel-banner__reason">Reason: {{ st.cancelReason }}</p>
        }
      </div>
    }

    <div class="st-card">
      <div class="st-card__header">
        <h2 class="st-card__title">Transfer summary</h2>
        <app-badge [tone]="getStatusTone()">{{ getStatusLabel() }}</app-badge>
      </div>

      <dl class="meta-grid">
        <div class="meta-item">
          <dt class="meta-item__label">Transfer no</dt>
          <dd class="meta-item__value meta-item__value--num">{{ st.transferNo }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Date</dt>
          <dd class="meta-item__value meta-item__value--num">{{ st.date | dateDmy }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">From warehouse</dt>
          <dd class="meta-item__value">{{ getFromWarehouseName() }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">To warehouse</dt>
          <dd class="meta-item__value">{{ getToWarehouseName() }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Created by</dt>
          <dd class="meta-item__value">{{ getCreatedByName() }}</dd>
        </div>

        @if (st.note) {
          <div class="meta-item meta-item--full">
            <dt class="meta-item__label">Note</dt>
            <dd class="meta-item__value">{{ st.note }}</dd>
          </div>
        }
      </dl>
    </div>

    <div class="st-card">
      <div class="st-card__header">
        <h2 class="st-card__title">Transferred lots</h2>
        <span class="st-card__count">{{ totalQty() }} units</span>
      </div>

      <div class="table-wrap">
        <table class="lines-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Source lot no</th>
              <th>Destination lot no</th>
              <th class="num">Qty</th>
            </tr>
          </thead>
          <tbody>
            @for (line of st.lines; track $index) {
              <tr>
                <td>
                  <div class="product-cell">
                    <span class="product-cell__name">{{ getProductName(line) }}</span>
                    @if (getProductCode(line)) {
                      <span class="product-cell__code">{{ getProductCode(line) }}</span>
                    }
                  </div>
                </td>
                <td>{{ getVariantLabel(line) }}</td>
                <td class="num">{{ getSourceLotNumber(line) }}</td>
                <td class="num">{{ getTargetLotNumber(line) }}</td>
                <td class="num">{{ line.quantity }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="st-summary">
        <div class="st-summary__item">
          <span class="st-summary__label">Total transferred qty</span>
          <span class="st-summary__value st-summary__value--strong">
            {{ totalQty() }}
          </span>
        </div>
      </div>
    </div>
  }
</section>
`, styles: ["/* src/app/pages/stock-transfer/stock-transfer-detail/stock-transfer-detail.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.cancel-banner {\n  padding: var(--space-3) var(--space-4);\n  background-color: rgba(176, 58, 46, 0.08);\n  border: var(--border-width) solid rgba(176, 58, 46, 0.28);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n}\n.cancel-banner__title {\n  font-size: 14px;\n  font-weight: 600;\n}\n.cancel-banner__reason {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.st-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.st-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.st-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.st-card__count {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.meta-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3) var(--space-4);\n  margin: 0;\n}\n.meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item--full {\n  grid-column: 1/-1;\n}\n.meta-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item__value {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.meta-item__value--num {\n  font-variant-numeric: tabular-nums;\n}\n.table-wrap {\n  width: 100%;\n  overflow-x: auto;\n}\n.lines-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table th,\n.lines-table td {\n  padding: var(--space-2) var(--space-3);\n  text-align: left;\n  border-bottom: var(--border-width) solid var(--color-border);\n  white-space: nowrap;\n}\n.lines-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n}\n.lines-table .num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.product-cell {\n  display: flex;\n  flex-direction: column;\n}\n.product-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-cell__code {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.st-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.st-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.st-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.st-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.st-summary__value--strong {\n  font-weight: 700;\n}\n/*# sourceMappingURL=stock-transfer-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockTransferDetailComponent, { className: "StockTransferDetailComponent", filePath: "src/app/pages/stock-transfer/stock-transfer-detail/stock-transfer-detail.component.ts", lineNumber: 62 });
})();
export {
  StockTransferDetailComponent
};
//# sourceMappingURL=chunk-ZGGS5W7I.js.map
