import {
  SettlementCancelDialogComponent
} from "./chunk-K5EBFNE2.js";
import {
  SETTLEMENT_PARTY_TYPE_LABELS,
  SettlementService,
  getSettlementAccountName,
  getSettlementAdvanceAmount,
  getSettlementAllocatedTotal,
  getSettlementNo,
  getSettlementPartyName,
  getSettlementStatusLabel,
  getSettlementStatusTone,
  getSettlementTypeLabel
} from "./chunk-ZNE6U2PW.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/settlement/settlement-detail/settlement-detail.component.ts
var _forTrack0 = ($index, $item) => $item.documentId;
function SettlementDetailComponent_Conditional_6_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 6);
    \u0275\u0275listener("clicked", function SettlementDetailComponent_Conditional_6_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelSettlement());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Cancel settlement");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function SettlementDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SettlementDetailComponent_Conditional_6_ng_container_0_Template, 5, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", "collectionsPayments:cancel");
  }
}
function SettlementDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading settlement details...");
    \u0275\u0275elementEnd();
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2014 ", item_r3.cancelReason);
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "dateDmy");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", \u0275\u0275pipeBind1(2, 1, item_r3.cancelledAt), ") ");
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "strong");
    \u0275\u0275text(2, "Settlement cancelled");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, SettlementDetailComponent_Conditional_8_Conditional_0_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(4, SettlementDetailComponent_Conditional_8_Conditional_0_Conditional_4_Template, 3, 3, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r3.cancelReason ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r3.cancelledAt ? 4 : -1);
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "dt");
    \u0275\u0275text(2, "Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r3.reference);
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "dt");
    \u0275\u0275text(2, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r3.note);
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, " No document allocations. Full amount was kept as advance. ");
    \u0275\u0275elementEnd();
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const alloc_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openDocument(alloc_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alloc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", alloc_r5.documentNo || alloc_r5.documentId, " ");
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alloc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(alloc_r5.documentNo || alloc_r5.documentId);
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275conditionalCreate(2, SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Conditional_2_Template, 2, 1, "button", 25)(3, SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 26)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const alloc_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canOpenDocument(alloc_r5) ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.docTypeLabel(alloc_r5));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", alloc_r5.date ? \u0275\u0275pipeBind1(8, 4, alloc_r5.date) : "\u2014", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 6, alloc_r5.allocatedAmount));
  }
}
function SettlementDetailComponent_Conditional_8_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "table", 23)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Document no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 24);
    \u0275\u0275text(11, "Allocated");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275repeaterCreate(13, SettlementDetailComponent_Conditional_8_Conditional_70_For_14_Template, 13, 8, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275repeater(item_r3.allocations);
  }
}
function SettlementDetailComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettlementDetailComponent_Conditional_8_Conditional_0_Template, 5, 2, "div", 7);
    \u0275\u0275elementStart(1, "div", 8)(2, "section", 9)(3, "div", 10)(4, "h2", 11);
    \u0275\u0275text(5, "Settlement details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-badge", 12);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "dl", 13)(9, "div", 14)(10, "dt");
    \u0275\u0275text(11, "Voucher no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd", 15);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 14)(15, "dt");
    \u0275\u0275text(16, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "dd");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 14)(21, "dt");
    \u0275\u0275text(22, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "dd");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 14)(26, "dt");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "dd");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 14)(31, "dt");
    \u0275\u0275text(32, "Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "dd");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 14)(36, "dt");
    \u0275\u0275text(37, "Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "dd");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(40, SettlementDetailComponent_Conditional_8_Conditional_40_Template, 5, 1, "div", 14);
    \u0275\u0275conditionalCreate(41, SettlementDetailComponent_Conditional_8_Conditional_41_Template, 5, 1, "div", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "section", 9)(43, "div", 10)(44, "h2", 11);
    \u0275\u0275text(45, "Amount summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "dl", 17)(47, "div", 18)(48, "dt");
    \u0275\u0275text(49, "Total amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "dd", 15);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 18)(54, "dt");
    \u0275\u0275text(55, "Allocated to documents");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "dd", 15);
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 19)(60, "dt");
    \u0275\u0275text(61, "Kept as advance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "dd", 15);
    \u0275\u0275text(63);
    \u0275\u0275pipe(64, "taka");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(65, "section", 9)(66, "div", 10)(67, "h2", 11);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(69, SettlementDetailComponent_Conditional_8_Conditional_69_Template, 2, 0, "p", 20)(70, SettlementDetailComponent_Conditional_8_Conditional_70_Template, 15, 0, "div", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(item_r3.status === "cancelled" ? 0 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("tone", ctx_r1.getSettlementStatusTone(item_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSettlementStatusLabel(item_r3.status), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getSettlementNo(item_r3));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 17, item_r3.date));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getSettlementTypeLabel(item_r3));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.partyTypeLabel(item_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getSettlementPartyName(item_r3));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getSettlementAccountName(item_r3));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r3.method || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r3.reference ? 40 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r3.note ? 41 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(52, 19, item_r3.amount));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(58, 21, ctx_r1.allocatedTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(64, 23, ctx_r1.advanceAmount()));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Document allocations (", (item_r3.allocations == null ? null : item_r3.allocations.length) ?? 0, ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!(item_r3.allocations == null ? null : item_r3.allocations.length) ? 69 : 70);
  }
}
var SettlementDetailComponent = class _SettlementDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.settlementService = inject(SettlementService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.XCircleIcon = CircleX;
    this.settlementId = signal("", ...ngDevMode ? [{ debugName: "settlementId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.settlement = signal(null, ...ngDevMode ? [{ debugName: "settlement" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const item = this.settlement();
      return Boolean(item && item.status === "posted" && this.permissionService.can("collectionsPayments", "cancel"));
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.allocatedTotal = computed(() => {
      const item = this.settlement();
      return item ? getSettlementAllocatedTotal(item) : 0;
    }, ...ngDevMode ? [{ debugName: "allocatedTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.advanceAmount = computed(() => {
      const item = this.settlement();
      return item ? getSettlementAdvanceAmount(item) : 0;
    }, ...ngDevMode ? [{ debugName: "advanceAmount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.getSettlementNo = getSettlementNo;
    this.getSettlementTypeLabel = getSettlementTypeLabel;
    this.getSettlementPartyName = getSettlementPartyName;
    this.getSettlementAccountName = getSettlementAccountName;
    this.getSettlementStatusTone = getSettlementStatusTone;
    this.getSettlementStatusLabel = getSettlementStatusLabel;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.settlementId.set(id);
    if (id) {
      this.loadSettlement(id);
    } else {
      void this.router.navigate(["/money/collections-payments"]);
    }
  }
  partyTypeLabel(item) {
    return SETTLEMENT_PARTY_TYPE_LABELS[item.partyType] ?? item.partyType;
  }
  docTypeLabel(alloc) {
    switch (alloc.documentType) {
      case "salesCase":
      case "case":
        return "Sales case";
      case "purchaseReceipt":
      case "purchase-receipt":
        return "Purchase receipt";
      default:
        return alloc.documentType || "Document";
    }
  }
  canOpenDocument(alloc) {
    return Boolean(alloc.documentId) && (alloc.documentType === "salesCase" || alloc.documentType === "case" || alloc.documentType === "purchaseReceipt" || alloc.documentType === "purchase-receipt");
  }
  openDocument(alloc) {
    if (!alloc.documentId)
      return;
    if (alloc.documentType === "salesCase" || alloc.documentType === "case") {
      void this.router.navigate(["/sales/cases", alloc.documentId]);
    } else if (alloc.documentType === "purchaseReceipt" || alloc.documentType === "purchase-receipt") {
      void this.router.navigate(["/purchase/receipts", alloc.documentId]);
    }
  }
  goBack() {
    void this.router.navigate(["/money/collections-payments"]);
  }
  cancelSettlement() {
    const item = this.settlement();
    if (!item || !this.canCancel())
      return;
    const dialogRef = this.dialog.open(SettlementCancelDialogComponent, {
      data: {
        settlementNo: getSettlementNo(item),
        partyName: getSettlementPartyName(item)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.settlementService.cancelSettlement(item._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Settlement cancelled.");
            this.loadSettlement(item._id);
          } else {
            this.uiService.error(res.message || "Could not cancel settlement.");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not cancel settlement.");
        }
      });
    });
  }
  loadSettlement(id) {
    this.loading.set(true);
    this.settlementService.getSettlementById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.settlement.set(res.data);
        } else {
          this.uiService.error(res.message || "Settlement not found.");
          void this.router.navigate(["/money/collections-payments"]);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load settlement details.");
        void this.router.navigate(["/money/collections-payments"]);
      }
    });
  }
  static {
    this.\u0275fac = function SettlementDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettlementDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettlementDetailComponent, selectors: [["app-settlement-detail"]], decls: 9, vars: 6, consts: [[1, "settlement-detail-page"], [3, "title", "subtitle"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], [1, "surface-card", "loading-box"], [4, "appCan"], ["variant", "danger", 3, "clicked"], [1, "cancel-banner"], [1, "detail-grid"], [1, "surface-card"], [1, "card-header"], [1, "card-title"], [3, "tone"], [1, "meta-grid"], [1, "meta-item"], [1, "tabular"], [1, "meta-item", "meta-item--full"], [1, "money-rows"], [1, "money-row"], [1, "money-row", "money-row--total"], [1, "empty-note"], [1, "table-scroll"], [1, "cancel-banner__date"], [1, "detail-table"], [1, "num"], ["type", "button", 1, "link-btn"], [1, "num", "tabular"], ["type", "button", 1, "link-btn", 3, "click"]], template: function SettlementDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function SettlementDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, SettlementDetailComponent_Conditional_6_Template, 1, 1, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, SettlementDetailComponent_Conditional_7_Template, 2, 0, "div", 4)(8, SettlementDetailComponent_Conditional_8_Template, 71, 25);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.settlement() ? "Settlement " + ctx.getSettlementNo(ctx.settlement()) : "Settlement")("subtitle", ctx.settlement() ? ctx.getSettlementTypeLabel(ctx.settlement()) + " \u2014 " + ctx.getSettlementPartyName(ctx.settlement()) : "");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.canCancel() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 7 : (tmp_5_0 = ctx.settlement()) ? 8 : -1, tmp_5_0);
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
    ], styles: ["\n.settlement-detail-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.loading-box[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n.cancel-banner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: color-mix(in srgb, var(--color-danger) 8%, var(--color-surface));\n  color: var(--color-danger);\n  font-size: var(--font-size-body);\n}\n.cancel-banner__date[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.5fr 1fr;\n  gap: var(--space-4);\n}\n@media (max-width: 900px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin: 0;\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.meta-item--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.money-rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  margin: 0;\n}\n.money-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: var(--space-3);\n  font-size: var(--font-size-body);\n}\n.money-row[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.money-row[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.money-row--total[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n  font-weight: 600;\n}\n.money-row--total[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.table-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.detail-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.detail-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.detail-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.detail-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.detail-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.link-btn[_ngcontent-%COMP%] {\n  padding: 0;\n  border: none;\n  background: transparent;\n  color: var(--color-accent);\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n  text-decoration: underline;\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.empty-note[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n/*# sourceMappingURL=settlement-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettlementDetailComponent, [{
    type: Component,
    args: [{ selector: "app-settlement-detail", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="settlement-detail-page">
  <app-page-header
    [title]="
      settlement()
        ? 'Settlement ' + getSettlementNo(settlement()!)
        : 'Settlement'
    "
    [subtitle]="
      settlement()
        ? getSettlementTypeLabel(settlement()!) +
          ' \u2014 ' +
          getSettlementPartyName(settlement()!)
        : ''
    "
  >
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back</span>
    </app-button>

    @if (canCancel()) {
      <ng-container *appCan="'collectionsPayments:cancel'">
        <app-button variant="danger" (clicked)="cancelSettlement()">
          <lucide-icon [img]="XCircleIcon" [size]="16" />
          <span>Cancel settlement</span>
        </app-button>
      </ng-container>
    }
  </app-page-header>

  @if (loading()) {
    <div class="surface-card loading-box">Loading settlement details...</div>
  } @else if (settlement(); as item) {
    @if (item.status === 'cancelled') {
      <div class="cancel-banner">
        <strong>Settlement cancelled</strong>
        @if (item.cancelReason) {
          <span>\u2014 {{ item.cancelReason }}</span>
        }
        @if (item.cancelledAt) {
          <span class="cancel-banner__date">
            ({{ item.cancelledAt | dateDmy }})
          </span>
        }
      </div>
    }

    <div class="detail-grid">
      <section class="surface-card">
        <div class="card-header">
          <h2 class="card-title">Settlement details</h2>
          <app-badge [tone]="getSettlementStatusTone(item.status)">
            {{ getSettlementStatusLabel(item.status) }}
          </app-badge>
        </div>

        <dl class="meta-grid">
          <div class="meta-item">
            <dt>Voucher no</dt>
            <dd class="tabular">{{ getSettlementNo(item) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Date</dt>
            <dd>{{ item.date | dateDmy }}</dd>
          </div>
          <div class="meta-item">
            <dt>Type</dt>
            <dd>{{ getSettlementTypeLabel(item) }}</dd>
          </div>
          <div class="meta-item">
            <dt>{{ partyTypeLabel(item) }}</dt>
            <dd>{{ getSettlementPartyName(item) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Account</dt>
            <dd>{{ getSettlementAccountName(item) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Method</dt>
            <dd>{{ item.method || '\u2014' }}</dd>
          </div>
          @if (item.reference) {
            <div class="meta-item">
              <dt>Reference</dt>
              <dd>{{ item.reference }}</dd>
            </div>
          }
          @if (item.note) {
            <div class="meta-item meta-item--full">
              <dt>Note</dt>
              <dd>{{ item.note }}</dd>
            </div>
          }
        </dl>
      </section>

      <section class="surface-card">
        <div class="card-header">
          <h2 class="card-title">Amount summary</h2>
        </div>

        <dl class="money-rows">
          <div class="money-row">
            <dt>Total amount</dt>
            <dd class="tabular">{{ item.amount | taka }}</dd>
          </div>
          <div class="money-row">
            <dt>Allocated to documents</dt>
            <dd class="tabular">{{ allocatedTotal() | taka }}</dd>
          </div>
          <div class="money-row money-row--total">
            <dt>Kept as advance</dt>
            <dd class="tabular">{{ advanceAmount() | taka }}</dd>
          </div>
        </dl>
      </section>
    </div>

    <section class="surface-card">
      <div class="card-header">
        <h2 class="card-title">
          Document allocations ({{ item.allocations?.length ?? 0 }})
        </h2>
      </div>

      @if (!item.allocations?.length) {
        <p class="empty-note">
          No document allocations. Full amount was kept as advance.
        </p>
      } @else {
        <div class="table-scroll">
          <table class="detail-table">
            <thead>
              <tr>
                <th>Document no</th>
                <th>Type</th>
                <th>Date</th>
                <th class="num">Allocated</th>
              </tr>
            </thead>
            <tbody>
              @for (alloc of item.allocations; track alloc.documentId) {
                <tr>
                  <td class="tabular">
                    @if (canOpenDocument(alloc)) {
                      <button
                        type="button"
                        class="link-btn"
                        (click)="openDocument(alloc)"
                      >
                        {{ alloc.documentNo || alloc.documentId }}
                      </button>
                    } @else {
                      <span>{{ alloc.documentNo || alloc.documentId }}</span>
                    }
                  </td>
                  <td>{{ docTypeLabel(alloc) }}</td>
                  <td>
                    {{ alloc.date ? (alloc.date | dateDmy) : '\u2014' }}
                  </td>
                  <td class="num tabular">
                    <strong>{{ alloc.allocatedAmount | taka }}</strong>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  }
</div>
`, styles: ["/* src/app/pages/settlement/settlement-detail/settlement-detail.component.scss */\n.settlement-detail-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.loading-box {\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n.cancel-banner {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: color-mix(in srgb, var(--color-danger) 8%, var(--color-surface));\n  color: var(--color-danger);\n  font-size: var(--font-size-body);\n}\n.cancel-banner__date {\n  color: var(--color-muted);\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: 1.5fr 1fr;\n  gap: var(--space-4);\n}\n@media (max-width: 900px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.meta-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin: 0;\n}\n.meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.meta-item dt {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.meta-item dd {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.meta-item--full {\n  grid-column: 1/-1;\n}\n.money-rows {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  margin: 0;\n}\n.money-row {\n  display: flex;\n  justify-content: space-between;\n  gap: var(--space-3);\n  font-size: var(--font-size-body);\n}\n.money-row dt {\n  color: var(--color-muted);\n}\n.money-row dd {\n  margin: 0;\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.money-row--total {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n  font-weight: 600;\n}\n.money-row--total dt {\n  color: var(--color-ink);\n}\n.table-scroll {\n  overflow-x: auto;\n}\n.detail-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.detail-table th,\n.detail-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.detail-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.detail-table .num {\n  text-align: right;\n}\n.link-btn {\n  padding: 0;\n  border: none;\n  background: transparent;\n  color: var(--color-accent);\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n  text-decoration: underline;\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n.empty-note {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n/*# sourceMappingURL=settlement-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettlementDetailComponent, { className: "SettlementDetailComponent", filePath: "src/app/pages/settlement/settlement-detail/settlement-detail.component.ts", lineNumber: 68 });
})();
export {
  SettlementDetailComponent
};
//# sourceMappingURL=chunk-U7UVJWO2.js.map
