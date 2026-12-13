import {
  WriteOffCancelDialogComponent
} from "./chunk-6JKVTJYT.js";
import {
  WriteOffService,
  getWriteOffLineLotNumber,
  getWriteOffLineProductCode,
  getWriteOffLineProductName,
  getWriteOffLineVariantLabel,
  getWriteOffLineWarehouseName,
  getWriteOffReasonLabel,
  getWriteOffReasonTone,
  getWriteOffStatusLabel,
  getWriteOffStatusTone,
  getWriteOffTotalQty
} from "./chunk-ORGC5EDR.js";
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
  LucideAngularModule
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
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/write-off/write-off-detail/write-off-detail.component.ts
var _c0 = () => ["stock", "cancel"];
function WriteOffDetailComponent_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 6);
    \u0275\u0275listener("clicked", function WriteOffDetailComponent_Conditional_5_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelWriteOff());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275text(3, " Cancel write-off ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function WriteOffDetailComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, WriteOffDetailComponent_Conditional_5_ng_container_0_Template, 4, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c0));
  }
}
function WriteOffDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading write-off details...");
    \u0275\u0275elementEnd();
  }
}
function WriteOffDetailComponent_Conditional_7_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "dateDmy");
  }
  if (rf & 2) {
    const wo_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" on ", \u0275\u0275pipeBind1(1, 1, wo_r3.cancelledAt), " ");
  }
}
function WriteOffDetailComponent_Conditional_7_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wo_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Reason: ", wo_r3.cancelReason);
  }
}
function WriteOffDetailComponent_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 26);
    \u0275\u0275text(2, " Write-off cancelled ");
    \u0275\u0275conditionalCreate(3, WriteOffDetailComponent_Conditional_7_Conditional_0_Conditional_3_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, WriteOffDetailComponent_Conditional_7_Conditional_0_Conditional_4_Template, 2, 1, "p", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wo_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(wo_r3.cancelledAt ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(wo_r3.cancelReason ? 4 : -1);
  }
}
function WriteOffDetailComponent_Conditional_7_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "dt", 14);
    \u0275\u0275text(2, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const wo_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(wo_r3.note);
  }
}
function WriteOffDetailComponent_Conditional_7_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Unit cost");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "th", 21);
    \u0275\u0275text(3, "Loss value");
    \u0275\u0275elementEnd();
  }
}
function WriteOffDetailComponent_Conditional_7_For_54_Conditional_5_Template(rf, ctx) {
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
function WriteOffDetailComponent_Conditional_7_For_54_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, line_r4.unitCost ?? 0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, ctx_r1.getLineLoss(line_r4)));
  }
}
function WriteOffDetailComponent_Conditional_7_For_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 28)(3, "span", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, WriteOffDetailComponent_Conditional_7_For_54_Conditional_5_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 21);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 21);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, WriteOffDetailComponent_Conditional_7_For_54_Conditional_14_Template, 6, 6);
    \u0275\u0275elementEnd();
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
    \u0275\u0275textInterpolate(ctx_r1.getLotNumber(line_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getWarehouseName(line_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r4.quantity);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 14 : -1);
  }
}
function WriteOffDetailComponent_Conditional_7_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "span", 24);
    \u0275\u0275text(2, "Total loss value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const wo_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, wo_r3.totalLoss ?? 0), " ");
  }
}
function WriteOffDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, WriteOffDetailComponent_Conditional_7_Conditional_0_Template, 5, 2, "div", 7);
    \u0275\u0275elementStart(1, "div", 8)(2, "div", 9)(3, "h2", 10);
    \u0275\u0275text(4, "Write-off summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-badge", 11);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "dl", 12)(8, "div", 13)(9, "dt", 14);
    \u0275\u0275text(10, "Write-off no");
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
    \u0275\u0275text(21, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "dd", 16)(23, "app-badge", 11);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 13)(26, "dt", 14);
    \u0275\u0275text(27, "Created by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "dd", 16);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(30, WriteOffDetailComponent_Conditional_7_Conditional_30_Template, 5, 1, "div", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 8)(32, "div", 9)(33, "h2", 10);
    \u0275\u0275text(34, "Written-off lots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 18);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 19)(38, "table", 20)(39, "thead")(40, "tr")(41, "th");
    \u0275\u0275text(42, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "th");
    \u0275\u0275text(44, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "th");
    \u0275\u0275text(46, "Lot no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "th");
    \u0275\u0275text(48, "Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "th", 21);
    \u0275\u0275text(50, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(51, WriteOffDetailComponent_Conditional_7_Conditional_51_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "tbody");
    \u0275\u0275repeaterCreate(53, WriteOffDetailComponent_Conditional_7_For_54_Template, 15, 7, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "div", 22)(56, "div", 23)(57, "span", 24);
    \u0275\u0275text(58, "Total write-off qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "span", 25);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(61, WriteOffDetailComponent_Conditional_7_Conditional_61_Template, 6, 3, "div", 23);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const wo_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(wo_r3.status === "cancelled" ? 0 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("tone", ctx_r1.getStatusTone());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getStatusLabel());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(wo_r3.writeOffNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 13, wo_r3.date));
    \u0275\u0275advance(6);
    \u0275\u0275property("tone", ctx_r1.getReasonTone());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getReasonLabel());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getCreatedByName());
    \u0275\u0275advance();
    \u0275\u0275conditional(wo_r3.note ? 30 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r1.totalQty(), " units");
    \u0275\u0275advance(15);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 51 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(wo_r3.lines);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.totalQty());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 61 : -1);
  }
}
var WriteOffDetailComponent = class _WriteOffDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.writeOffService = inject(WriteOffService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.XCircleIcon = CircleX;
    this.writeOffId = signal("", ...ngDevMode ? [{ debugName: "writeOffId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.writeOff = signal(null, ...ngDevMode ? [{ debugName: "writeOff" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const wo = this.writeOff();
      return Boolean(wo && wo.status === "posted");
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalQty = computed(() => {
      const wo = this.writeOff();
      return wo ? getWriteOffTotalQty(wo) : 0;
    }, ...ngDevMode ? [{ debugName: "totalQty" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.writeOffId.set(id);
    if (id) {
      this.loadWriteOff(id);
    } else {
      void this.router.navigate(["/stock/write-offs"]);
    }
  }
  goBack() {
    void this.router.navigate(["/stock/write-offs"]);
  }
  cancelWriteOff() {
    const wo = this.writeOff();
    if (!wo || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(WriteOffCancelDialogComponent, {
      data: { writeOffNo: wo.writeOffNo }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.writeOffService.cancelWriteOff(wo._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Write-off cancelled");
            this.loadWriteOff(wo._id);
          } else {
            this.uiService.error(res.message || "Could not cancel write-off");
          }
        },
        error: () => {
          this.uiService.error("Failed to cancel write-off. Please try again.");
        }
      });
    });
  }
  getReasonLabel() {
    const wo = this.writeOff();
    return wo ? getWriteOffReasonLabel(wo.reason) : "";
  }
  getReasonTone() {
    const wo = this.writeOff();
    return wo ? getWriteOffReasonTone(wo.reason) : "neutral";
  }
  getStatusLabel() {
    const wo = this.writeOff();
    return wo ? getWriteOffStatusLabel(wo.status) : "";
  }
  getStatusTone() {
    const wo = this.writeOff();
    return wo ? getWriteOffStatusTone(wo.status) : "neutral";
  }
  getCreatedByName() {
    const wo = this.writeOff();
    if (wo && typeof wo.createdBy === "object" && wo.createdBy !== null) {
      return wo.createdBy.name || wo.createdBy.email || "\u2014";
    }
    return "\u2014";
  }
  getProductName(line) {
    return getWriteOffLineProductName(line);
  }
  getProductCode(line) {
    return getWriteOffLineProductCode(line);
  }
  getVariantLabel(line) {
    return getWriteOffLineVariantLabel(line);
  }
  getLotNumber(line) {
    return getWriteOffLineLotNumber(line);
  }
  getWarehouseName(line) {
    return getWriteOffLineWarehouseName(line);
  }
  getLineLoss(line) {
    return (Number(line.quantity) || 0) * (Number(line.unitCost) || 0);
  }
  loadWriteOff(id) {
    this.loading.set(true);
    this.writeOffService.getWriteOffById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.writeOff.set(res.data);
        } else {
          this.uiService.error(res.message || "Write-off not found");
          void this.router.navigate(["/stock/write-offs"]);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load write-off details");
        void this.router.navigate(["/stock/write-offs"]);
      }
    });
  }
  static {
    this.\u0275fac = function WriteOffDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WriteOffDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WriteOffDetailComponent, selectors: [["app-write-off-detail"]], decls: 8, vars: 6, consts: [[1, "page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "loading-card"], [4, "appCan"], ["variant", "danger", 3, "clicked"], ["role", "status", 1, "cancel-banner"], [1, "wo-card"], [1, "wo-card__header"], [1, "wo-card__title"], [3, "tone"], [1, "meta-grid"], [1, "meta-item"], [1, "meta-item__label"], [1, "meta-item__value", "meta-item__value--num"], [1, "meta-item__value"], [1, "meta-item", "meta-item--full"], [1, "wo-card__count"], [1, "table-wrap"], [1, "lines-table"], [1, "num"], [1, "wo-summary"], [1, "wo-summary__item"], [1, "wo-summary__label"], [1, "wo-summary__value"], [1, "cancel-banner__title"], [1, "cancel-banner__reason"], [1, "product-cell"], [1, "product-cell__name"], [1, "product-cell__code"], [1, "wo-summary__value", "wo-summary__value--strong"]], template: function WriteOffDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function WriteOffDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back to write-offs ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, WriteOffDetailComponent_Conditional_5_Template, 1, 2, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, WriteOffDetailComponent_Conditional_6_Template, 2, 0, "div", 4)(7, WriteOffDetailComponent_Conditional_7_Template, 62, 15);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_5_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ((tmp_0_0 = ctx.writeOff()) == null ? null : tmp_0_0.writeOffNo) || "Write-off")("subtitle", ctx.writeOff() ? "Reason: " + ctx.getReasonLabel() : "Write-off details and affected lots");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canCancel() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 6 : (tmp_5_0 = ctx.writeOff()) ? 7 : -1, tmp_5_0);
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.cancel-banner[_ngcontent-%COMP%] {\n  padding: var(--space-3) var(--space-4);\n  background-color: rgba(176, 58, 46, 0.08);\n  border: var(--border-width) solid rgba(176, 58, 46, 0.28);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n}\n.cancel-banner__title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n}\n.cancel-banner__reason[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.wo-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wo-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.wo-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.wo-card__count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3) var(--space-4);\n  margin: 0;\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.meta-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item__value[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.meta-item__value--num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n}\n.lines-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.lines-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  text-align: left;\n  border-bottom: var(--border-width) solid var(--color-border);\n  white-space: nowrap;\n}\n.lines-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n}\n.lines-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.product-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.product-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-cell__code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.wo-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.wo-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.wo-summary__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wo-summary__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.wo-summary__value--strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n/*# sourceMappingURL=write-off-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WriteOffDetailComponent, [{
    type: Component,
    args: [{ selector: "app-write-off-detail", standalone: true, imports: [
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
    [title]="writeOff()?.writeOffNo || 'Write-off'"
    [subtitle]="writeOff() ? ('Reason: ' + getReasonLabel()) : 'Write-off details and affected lots'"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Back to write-offs
    </app-button>

    @if (canCancel()) {
      <ng-container *appCan="['stock', 'cancel']">
        <app-button variant="danger" (clicked)="cancelWriteOff()">
          <lucide-icon [img]="XCircleIcon" [size]="16" />
          Cancel write-off
        </app-button>
      </ng-container>
    }
  </app-page-header>

  @if (loading()) {
    <div class="loading-card">Loading write-off details...</div>
  } @else if (writeOff(); as wo) {
    @if (wo.status === 'cancelled') {
      <div class="cancel-banner" role="status">
        <div class="cancel-banner__title">
          Write-off cancelled
          @if (wo.cancelledAt) {
            on {{ wo.cancelledAt | dateDmy }}
          }
        </div>
        @if (wo.cancelReason) {
          <p class="cancel-banner__reason">Reason: {{ wo.cancelReason }}</p>
        }
      </div>
    }

    <div class="wo-card">
      <div class="wo-card__header">
        <h2 class="wo-card__title">Write-off summary</h2>
        <app-badge [tone]="getStatusTone()">{{ getStatusLabel() }}</app-badge>
      </div>

      <dl class="meta-grid">
        <div class="meta-item">
          <dt class="meta-item__label">Write-off no</dt>
          <dd class="meta-item__value meta-item__value--num">{{ wo.writeOffNo }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Date</dt>
          <dd class="meta-item__value meta-item__value--num">{{ wo.date | dateDmy }}</dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Reason</dt>
          <dd class="meta-item__value">
            <app-badge [tone]="getReasonTone()">{{ getReasonLabel() }}</app-badge>
          </dd>
        </div>

        <div class="meta-item">
          <dt class="meta-item__label">Created by</dt>
          <dd class="meta-item__value">{{ getCreatedByName() }}</dd>
        </div>

        @if (wo.note) {
          <div class="meta-item meta-item--full">
            <dt class="meta-item__label">Note</dt>
            <dd class="meta-item__value">{{ wo.note }}</dd>
          </div>
        }
      </dl>
    </div>

    <div class="wo-card">
      <div class="wo-card__header">
        <h2 class="wo-card__title">Written-off lots</h2>
        <span class="wo-card__count">{{ totalQty() }} units</span>
      </div>

      <div class="table-wrap">
        <table class="lines-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Lot no</th>
              <th>Warehouse</th>
              <th class="num">Qty</th>
              @if (canSeeCost()) {
                <th class="num">Unit cost</th>
                <th class="num">Loss value</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (line of wo.lines; track $index) {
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
                <td class="num">{{ getLotNumber(line) }}</td>
                <td>{{ getWarehouseName(line) }}</td>
                <td class="num">{{ line.quantity }}</td>
                @if (canSeeCost()) {
                  <td class="num">{{ line.unitCost ?? 0 | taka }}</td>
                  <td class="num">{{ getLineLoss(line) | taka }}</td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="wo-summary">
        <div class="wo-summary__item">
          <span class="wo-summary__label">Total write-off qty</span>
          <span class="wo-summary__value">{{ totalQty() }}</span>
        </div>
        @if (canSeeCost()) {
          <div class="wo-summary__item">
            <span class="wo-summary__label">Total loss value</span>
            <span class="wo-summary__value wo-summary__value--strong">
              {{ wo.totalLoss ?? 0 | taka }}
            </span>
          </div>
        }
      </div>
    </div>
  }
</section>
`, styles: ["/* src/app/pages/write-off/write-off-detail/write-off-detail.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.loading-card {\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.cancel-banner {\n  padding: var(--space-3) var(--space-4);\n  background-color: rgba(176, 58, 46, 0.08);\n  border: var(--border-width) solid rgba(176, 58, 46, 0.28);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n}\n.cancel-banner__title {\n  font-size: 14px;\n  font-weight: 600;\n}\n.cancel-banner__reason {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.wo-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wo-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.wo-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.wo-card__count {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.meta-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3) var(--space-4);\n  margin: 0;\n}\n.meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item--full {\n  grid-column: 1/-1;\n}\n.meta-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item__value {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.meta-item__value--num {\n  font-variant-numeric: tabular-nums;\n}\n.table-wrap {\n  width: 100%;\n  overflow-x: auto;\n}\n.lines-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.lines-table th,\n.lines-table td {\n  padding: var(--space-2) var(--space-3);\n  text-align: left;\n  border-bottom: var(--border-width) solid var(--color-border);\n  white-space: nowrap;\n}\n.lines-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n}\n.lines-table .num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.product-cell {\n  display: flex;\n  flex-direction: column;\n}\n.product-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-cell__code {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.wo-summary {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: var(--space-6);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.wo-summary__item {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.wo-summary__label {\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wo-summary__value {\n  font-size: 15px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.wo-summary__value--strong {\n  font-weight: 700;\n}\n/*# sourceMappingURL=write-off-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WriteOffDetailComponent, { className: "WriteOffDetailComponent", filePath: "src/app/pages/write-off/write-off-detail/write-off-detail.component.ts", lineNumber: 66 });
})();
export {
  WriteOffDetailComponent
};
//# sourceMappingURL=chunk-NC64MEPK.js.map
