import {
  PurchaseOrderCancelDialogComponent,
  getLineProductCode,
  getLineProductName,
  getLineVariantLabel,
  getPurchaseOrderReceivedQty,
  getPurchaseOrderStatusLabel,
  getPurchaseOrderStatusTone,
  getPurchaseOrderSupplierName,
  getPurchaseOrderTotalAmount,
  getPurchaseOrderTotalQty
} from "./chunk-6A3L2TJY.js";
import {
  PurchaseOrderService
} from "./chunk-X265Q72D.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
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
  LucideAngularModule,
  Pencil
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-order/purchase-order-detail/purchase-order-detail.component.ts
var _c0 = () => ["purchaseOrders", "edit"];
var _c1 = () => ["purchaseOrders", "cancel"];
function PurchaseOrderDetailComponent_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 2);
    \u0275\u0275listener("clicked", function PurchaseOrderDetailComponent_Conditional_5_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275text(3, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 16);
  }
}
function PurchaseOrderDetailComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseOrderDetailComponent_Conditional_5_ng_container_0_Template, 4, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c0));
  }
}
function PurchaseOrderDetailComponent_Conditional_6_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 6);
    \u0275\u0275listener("clicked", function PurchaseOrderDetailComponent_Conditional_6_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelOrder());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275text(3, " Cancel order ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function PurchaseOrderDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseOrderDetailComponent_Conditional_6_ng_container_0_Template, 4, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c1));
  }
}
function PurchaseOrderDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading purchase order details...");
    \u0275\u0275elementEnd();
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "dateDmy");
  }
  if (rf & 2) {
    const po_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" on ", \u0275\u0275pipeBind1(1, 1, po_r4.cancelledAt), " ");
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const po_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Reason: ", po_r4.cancelReason);
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 27);
    \u0275\u0275text(2, " Order cancelled ");
    \u0275\u0275conditionalCreate(3, PurchaseOrderDetailComponent_Conditional_8_Conditional_0_Conditional_3_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, PurchaseOrderDetailComponent_Conditional_8_Conditional_0_Conditional_4_Template, 2, 1, "p", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const po_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(po_r4.cancelledAt ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(po_r4.cancelReason ? 4 : -1);
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r1.getSupplierPhone(), ")");
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "dt", 14);
    \u0275\u0275text(2, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const po_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(po_r4.note);
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 22);
    \u0275\u0275text(1, "Expected price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "th", 22);
    \u0275\u0275text(3, "Line total");
    \u0275\u0275elementEnd();
  }
}
function PurchaseOrderDetailComponent_Conditional_8_For_62_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getProductCode(line_r5));
  }
}
function PurchaseOrderDetailComponent_Conditional_8_For_62_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, line_r5.expectedUnitPrice ?? 0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, ctx_r1.getLineTotal(line_r5)));
  }
}
function PurchaseOrderDetailComponent_Conditional_8_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 29)(3, "span", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, PurchaseOrderDetailComponent_Conditional_8_For_62_Conditional_5_Template, 2, 1, "span", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 22);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 22);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 22);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "app-badge", 11);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, PurchaseOrderDetailComponent_Conditional_8_For_62_Conditional_17_Template, 6, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getProductName(line_r5));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getProductCode(line_r5) ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getVariantLabel(line_r5));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r5.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r5.receivedQuantity ?? 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getRemainingQty(line_r5));
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", ctx_r1.getLineReceiveTone(line_r5));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getLineReceiveLabel(line_r5), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 17 : -1);
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "span", 25);
    \u0275\u0275text(2, "Expected total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, ctx_r1.totalAmount()), " ");
  }
}
function PurchaseOrderDetailComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PurchaseOrderDetailComponent_Conditional_8_Conditional_0_Template, 5, 2, "div", 7);
    \u0275\u0275elementStart(1, "div", 8)(2, "div", 9)(3, "h2", 10);
    \u0275\u0275text(4, "Order summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-badge", 11);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "dl", 12)(8, "div", 13)(9, "dt", 14);
    \u0275\u0275text(10, "Order no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "dd", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 13)(14, "dt", 14);
    \u0275\u0275text(15, "Order date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd", 15);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 13)(20, "dt", 14);
    \u0275\u0275text(21, "Supplier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "dd", 16);
    \u0275\u0275text(23);
    \u0275\u0275conditionalCreate(24, PurchaseOrderDetailComponent_Conditional_8_Conditional_24_Template, 2, 1, "span", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 13)(26, "dt", 14);
    \u0275\u0275text(27, "Expected delivery date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "dd", 15);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 13)(32, "dt", 14);
    \u0275\u0275text(33, "Created by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "dd", 16);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(36, PurchaseOrderDetailComponent_Conditional_8_Conditional_36_Template, 5, 1, "div", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 8)(38, "div", 9)(39, "h2", 10);
    \u0275\u0275text(40, "Order lines & receive status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 19);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 20)(44, "table", 21)(45, "thead")(46, "tr")(47, "th");
    \u0275\u0275text(48, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "th");
    \u0275\u0275text(50, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "th", 22);
    \u0275\u0275text(52, "Ordered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "th", 22);
    \u0275\u0275text(54, "Received");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "th", 22);
    \u0275\u0275text(56, "Remaining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "th");
    \u0275\u0275text(58, "Receive status");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(59, PurchaseOrderDetailComponent_Conditional_8_Conditional_59_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "tbody");
    \u0275\u0275repeaterCreate(61, PurchaseOrderDetailComponent_Conditional_8_For_62_Template, 18, 9, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(63, "div", 23)(64, "div", 24)(65, "span", 25);
    \u0275\u0275text(66, "Total ordered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "span", 26);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "div", 24)(70, "span", 25);
    \u0275\u0275text(71, "Total received");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span", 26);
    \u0275\u0275text(73);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(74, PurchaseOrderDetailComponent_Conditional_8_Conditional_74_Template, 6, 3, "div", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const po_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(po_r4.status === "cancelled" ? 0 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("tone", ctx_r1.getStatusTone());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getStatusLabel());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(po_r4.orderNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 16, po_r4.date));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSupplierName(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getSupplierPhone() ? 24 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", po_r4.expectedDate ? \u0275\u0275pipeBind1(30, 18, po_r4.expectedDate) : "\u2014", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getCreatedByName());
    \u0275\u0275advance();
    \u0275\u0275conditional(po_r4.note ? 36 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", ctx_r1.totalReceived(), " / ", ctx_r1.totalOrdered(), " received ");
    \u0275\u0275advance(17);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 59 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(po_r4.lines);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.totalOrdered());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.totalReceived());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 74 : -1);
  }
}
var PurchaseOrderDetailComponent = class _PurchaseOrderDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.purchaseOrderService = inject(PurchaseOrderService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PencilIcon = Pencil;
    this.XCircleIcon = CircleX;
    this.orderId = signal("", ...ngDevMode ? [{ debugName: "orderId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.order = signal(null, ...ngDevMode ? [{ debugName: "order" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEdit = computed(() => {
      const po = this.order();
      return Boolean(po && po.status === "open");
    }, ...ngDevMode ? [{ debugName: "canEdit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const po = this.order();
      return Boolean(po && (po.status === "open" || po.status === "partly-received"));
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalOrdered = computed(() => {
      const po = this.order();
      return po ? getPurchaseOrderTotalQty(po) : 0;
    }, ...ngDevMode ? [{ debugName: "totalOrdered" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalReceived = computed(() => {
      const po = this.order();
      return po ? getPurchaseOrderReceivedQty(po) : 0;
    }, ...ngDevMode ? [{ debugName: "totalReceived" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalAmount = computed(() => {
      const po = this.order();
      return po ? getPurchaseOrderTotalAmount(po) : 0;
    }, ...ngDevMode ? [{ debugName: "totalAmount" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.orderId.set(id);
    if (id) {
      this.loadOrder(id);
    } else {
      void this.router.navigate(["/purchase/orders"]);
    }
  }
  goBack() {
    void this.router.navigate(["/purchase/orders"]);
  }
  openEdit() {
    const po = this.order();
    if (!po || po.status !== "open") {
      return;
    }
    void this.router.navigate(["/purchase/orders", po._id, "edit"]);
  }
  cancelOrder() {
    const po = this.order();
    if (!po || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseOrderCancelDialogComponent, {
      data: {
        orderNo: po.orderNo,
        supplierName: getPurchaseOrderSupplierName(po)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.purchaseOrderService.cancelPurchaseOrder(po._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Purchase order cancelled");
            this.loadOrder(po._id);
          } else {
            this.uiService.error(res.message || "Could not cancel purchase order");
          }
        },
        error: () => {
          this.uiService.error("Failed to cancel purchase order. Please try again.");
        }
      });
    });
  }
  getStatusLabel() {
    const po = this.order();
    return po ? getPurchaseOrderStatusLabel(po.status) : "";
  }
  getStatusTone() {
    const po = this.order();
    return po ? getPurchaseOrderStatusTone(po.status) : "neutral";
  }
  getSupplierName() {
    const po = this.order();
    return po ? getPurchaseOrderSupplierName(po) : "\u2014";
  }
  getSupplierPhone() {
    const po = this.order();
    if (po && typeof po.supplier === "object" && po.supplier !== null) {
      return po.supplier.phone || "";
    }
    return "";
  }
  getCreatedByName() {
    const po = this.order();
    if (po && typeof po.createdBy === "object" && po.createdBy !== null) {
      return po.createdBy.name;
    }
    return "\u2014";
  }
  getProductName(line) {
    return getLineProductName(line);
  }
  getProductCode(line) {
    return getLineProductCode(line);
  }
  getVariantLabel(line) {
    return getLineVariantLabel(line);
  }
  getRemainingQty(line) {
    return Math.max(0, (line.quantity || 0) - (line.receivedQuantity || 0));
  }
  getLineTotal(line) {
    return (line.quantity || 0) * (line.expectedUnitPrice || 0);
  }
  getLineReceiveLabel(line) {
    const received = line.receivedQuantity || 0;
    if (received <= 0) {
      return "Pending";
    }
    if (received >= line.quantity) {
      return "Received";
    }
    return "Partial";
  }
  getLineReceiveTone(line) {
    const received = line.receivedQuantity || 0;
    if (received <= 0) {
      return "neutral";
    }
    if (received >= line.quantity) {
      return "positive";
    }
    return "warning";
  }
  loadOrder(id) {
    this.loading.set(true);
    this.purchaseOrderService.getPurchaseOrderById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.order.set(res.data);
        } else {
          this.uiService.error("Purchase order not found");
          void this.router.navigate(["/purchase/orders"]);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load purchase order");
        void this.router.navigate(["/purchase/orders"]);
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseOrderDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseOrderDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseOrderDetailComponent, selectors: [["app-purchase-order-detail"]], decls: 9, vars: 7, consts: [[1, "page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "loading-card"], [4, "appCan"], ["variant", "danger", 3, "clicked"], ["role", "status", 1, "cancel-banner"], [1, "po-card"], [1, "po-card__header"], [1, "po-card__title"], [3, "tone"], [1, "meta-grid"], [1, "meta-item"], [1, "meta-item__label"], [1, "meta-item__value", "meta-item__value--num"], [1, "meta-item__value"], [1, "meta-item__sub"], [1, "meta-item", "meta-item--full"], [1, "po-card__count"], [1, "table-wrap"], [1, "lines-table"], [1, "num"], [1, "po-summary"], [1, "po-summary__item"], [1, "po-summary__label"], [1, "po-summary__value"], [1, "cancel-banner__title"], [1, "cancel-banner__reason"], [1, "product-cell"], [1, "product-cell__name"], [1, "product-cell__code"], [1, "po-summary__value", "po-summary__value--strong"]], template: function PurchaseOrderDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function PurchaseOrderDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back to orders ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, PurchaseOrderDetailComponent_Conditional_5_Template, 1, 2, "ng-container");
        \u0275\u0275conditionalCreate(6, PurchaseOrderDetailComponent_Conditional_6_Template, 1, 2, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, PurchaseOrderDetailComponent_Conditional_7_Template, 2, 0, "div", 4)(8, PurchaseOrderDetailComponent_Conditional_8_Template, 75, 20);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_6_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ((tmp_0_0 = ctx.order()) == null ? null : tmp_0_0.orderNo) || "Purchase order")("subtitle", ctx.order() ? "Supplier: " + ctx.getSupplierName() : "Purchase order details and receive status");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canEdit() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canCancel() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 7 : (tmp_6_0 = ctx.order()) ? 8 : -1, tmp_6_0);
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
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.cancel-banner[_ngcontent-%COMP%] {\n  padding: var(--space-3) var(--space-4);\n  background-color: rgba(176, 58, 46, 0.08);\n  border: var(--border-width) solid rgba(176, 58, 46, 0.28);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n}\n.cancel-banner__title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n}\n.cancel-banner__reason[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.po-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.po-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.po-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.po-card__count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3) var(--space-4);\n  margin: 0;\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.meta-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item__value[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.meta-item__value--num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.meta-item__sub[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.lines-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.lines-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  white-space: nowrap;\n}\n.lines-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.lines-table[_ngcontent-%COMP%]   th.num[_ngcontent-%COMP%], \n.lines-table[_ngcontent-%COMP%]   td.num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.product-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.product-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-cell__code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.po-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n}\n.po-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.po-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.po-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.po-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n/*# sourceMappingURL=purchase-order-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseOrderDetailComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-order-detail", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    [title]="order()?.orderNo || 'Purchase order'"
    [subtitle]="order() ? ('Supplier: ' + getSupplierName()) : 'Purchase order details and receive status'"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back to orders
    </app-button>

    @if (canEdit()) {
      <ng-container *appCan="['purchaseOrders', 'edit']">
        <app-button variant="secondary" (clicked)="openEdit()">
          <lucide-icon [img]="PencilIcon" [size]="16" />
          Edit
        </app-button>
      </ng-container>
    }

    @if (canCancel()) {
      <ng-container *appCan="['purchaseOrders', 'cancel']">
        <app-button variant="danger" (clicked)="cancelOrder()">
          <lucide-icon [img]="XCircleIcon" [size]="16" />
          Cancel order
        </app-button>
      </ng-container>
    }
  </app-page-header>

  @if (loading()) {
    <div class="loading-card">Loading purchase order details...</div>
  } @else if (order(); as po) {
    @if (po.status === 'cancelled') {
      <div class="cancel-banner" role="status">
        <div class="cancel-banner__title">
          Order cancelled
          @if (po.cancelledAt) {
            on {{ po.cancelledAt | dateDmy }}
          }
        </div>
        @if (po.cancelReason) {
          <p class="cancel-banner__reason">Reason: {{ po.cancelReason }}</p>
        }
      </div>
    }

    <div class="po-card">
      <div class="po-card__header">
        <h2 class="po-card__title">Order summary</h2>
        <app-badge [tone]="getStatusTone()">{{ getStatusLabel() }}</app-badge>
      </div>

      <dl class="meta-grid">
        <div class="meta-item">
          <dt class="meta-item__label">Order no</dt>
          <dd class="meta-item__value meta-item__value--num">{{ po.orderNo }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Order date</dt>
          <dd class="meta-item__value meta-item__value--num">{{ po.date | dateDmy }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Supplier</dt>
          <dd class="meta-item__value">
            {{ getSupplierName() }}
            @if (getSupplierPhone()) {
              <span class="meta-item__sub">({{ getSupplierPhone() }})</span>
            }
          </dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Expected delivery date</dt>
          <dd class="meta-item__value meta-item__value--num">
            {{ po.expectedDate ? (po.expectedDate | dateDmy) : '\u2014' }}
          </dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Created by</dt>
          <dd class="meta-item__value">{{ getCreatedByName() }}</dd>
        </div>

        @if (po.note) {
          <div class="meta-item meta-item--full">
            <dt class="meta-item__label">Note</dt>
            <dd class="meta-item__value">{{ po.note }}</dd>
          </div>
        }
      </dl>
    </div>

    <div class="po-card">
      <div class="po-card__header">
        <h2 class="po-card__title">Order lines &amp; receive status</h2>
        <span class="po-card__count">
          {{ totalReceived() }} / {{ totalOrdered() }} received
        </span>
      </div>

      <div class="table-wrap">
        <table class="lines-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th class="num">Ordered</th>
              <th class="num">Received</th>
              <th class="num">Remaining</th>
              <th>Receive status</th>
              @if (canSeeCost()) {
                <th class="num">Expected price</th>
                <th class="num">Line total</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (line of po.lines; track $index) {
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
                <td class="num">{{ line.quantity }}</td>
                <td class="num">{{ line.receivedQuantity ?? 0 }}</td>
                <td class="num">{{ getRemainingQty(line) }}</td>
                <td>
                  <app-badge [tone]="getLineReceiveTone(line)">
                    {{ getLineReceiveLabel(line) }}
                  </app-badge>
                </td>
                @if (canSeeCost()) {
                  <td class="num">{{ line.expectedUnitPrice ?? 0 | taka }}</td>
                  <td class="num">{{ getLineTotal(line) | taka }}</td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="po-summary">
        <div class="po-summary__item">
          <span class="po-summary__label">Total ordered</span>
          <span class="po-summary__value">{{ totalOrdered() }}</span>
        </div>
        <div class="po-summary__item">
          <span class="po-summary__label">Total received</span>
          <span class="po-summary__value">{{ totalReceived() }}</span>
        </div>
        @if (canSeeCost()) {
          <div class="po-summary__item">
            <span class="po-summary__label">Expected total</span>
            <span class="po-summary__value po-summary__value--strong">
              {{ totalAmount() | taka }}
            </span>
          </div>
        }
      </div>
    </div>
  }
</section>
`, styles: ["/* src/app/pages/purchase-order/purchase-order-detail/purchase-order-detail.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.cancel-banner {\n  padding: var(--space-3) var(--space-4);\n  background-color: rgba(176, 58, 46, 0.08);\n  border: var(--border-width) solid rgba(176, 58, 46, 0.28);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n}\n.cancel-banner__title {\n  font-size: 14px;\n  font-weight: 600;\n}\n.cancel-banner__reason {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.po-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.po-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.po-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.po-card__count {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.meta-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3) var(--space-4);\n  margin: 0;\n}\n.meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item--full {\n  grid-column: 1/-1;\n}\n.meta-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item__value {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.meta-item__value--num {\n  font-variant-numeric: tabular-nums;\n}\n.meta-item__sub {\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.table-wrap {\n  overflow-x: auto;\n}\n.lines-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table th,\n.lines-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.lines-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  white-space: nowrap;\n}\n.lines-table tbody tr:hover {\n  background-color: var(--color-row-hover);\n}\n.lines-table th.num,\n.lines-table td.num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.product-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.product-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-cell__code {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.po-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n}\n.po-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.po-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.po-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.po-summary__value--strong {\n  font-weight: 700;\n}\n/*# sourceMappingURL=purchase-order-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseOrderDetailComponent, { className: "PurchaseOrderDetailComponent", filePath: "src/app/pages/purchase-order/purchase-order-detail/purchase-order-detail.component.ts", lineNumber: 70 });
})();
export {
  PurchaseOrderDetailComponent
};
//# sourceMappingURL=chunk-CWBD6YTK.js.map
