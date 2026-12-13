import {
  PurchaseReceiptCancelDialogComponent
} from "./chunk-GT22NL4S.js";
import {
  PurchaseReceiptService
} from "./chunk-N3BMBAEI.js";
import {
  getExtraCostPaidToLabel,
  getExtraCostTypeLabel,
  getPurchaseReceiptPaymentStatus,
  getPurchaseReceiptPoOrderNo,
  getPurchaseReceiptStatusLabel,
  getPurchaseReceiptStatusTone,
  getPurchaseReceiptSupplierName,
  getPurchaseReceiptTotalQty,
  getPurchaseReceiptWarehouseName,
  getReceiptLineProductCode,
  getReceiptLineProductName,
  getReceiptLineVariantLabel
} from "./chunk-B2J5PBM5.js";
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
import {
  AttachmentService
} from "./chunk-65ST5QK6.js";
import {
  MatDialog,
  MatDialogModule,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatDateDMY
} from "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  CircleX,
  ExternalLink,
  FileText,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Wallet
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
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-receipt/purchase-receipt-detail/purchase-receipt-detail.component.ts
var _c0 = () => [];
var _forTrack0 = ($index, $item) => $item._id || $item.url;
function PurchaseReceiptDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 6);
    \u0275\u0275listener("clicked", function PurchaseReceiptDetailComponent_Conditional_6_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paySupplier());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Pay");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.WalletIcon)("size", 16);
  }
}
function PurchaseReceiptDetailComponent_Conditional_7_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 2);
    \u0275\u0275listener("clicked", function PurchaseReceiptDetailComponent_Conditional_7_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 16);
  }
}
function PurchaseReceiptDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseReceiptDetailComponent_Conditional_7_ng_container_0_Template, 5, 2, "ng-container", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", "purchaseReceipts:edit");
  }
}
function PurchaseReceiptDetailComponent_Conditional_8_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function PurchaseReceiptDetailComponent_Conditional_8_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelReceipt());
    });
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Cancel receipt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function PurchaseReceiptDetailComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseReceiptDetailComponent_Conditional_8_ng_container_0_Template, 5, 2, "ng-container", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", "purchaseReceipts:cancel");
  }
}
function PurchaseReceiptDetailComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 9);
    \u0275\u0275text(2, "Loading purchase receipt...");
    \u0275\u0275elementEnd()();
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pr_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2014 ", pr_r5.cancelReason);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "dateDmy");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pr_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind1(2, 1, pr_r5.cancelledAt), ")");
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "strong");
    \u0275\u0275text(2, "Receipt cancelled");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PurchaseReceiptDetailComponent_Conditional_10_Conditional_0_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(4, PurchaseReceiptDetailComponent_Conditional_10_Conditional_0_Conditional_4_Template, 3, 3, "span", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pr_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(pr_r5.cancelReason ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(pr_r5.cancelledAt ? 4 : -1);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 13);
    \u0275\u0275text(2, "Purchase order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 28);
    \u0275\u0275listener("click", function PurchaseReceiptDetailComponent_Conditional_10_Conditional_34_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openPo());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pr_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.poOrderNo(pr_r5), " ");
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 13);
    \u0275\u0275text(2, "Note:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pr_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", pr_r5.note, " ");
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "th", 21);
    \u0275\u0275text(3, "Extra");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 21);
    \u0275\u0275text(5, "Landed / unit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 21);
    \u0275\u0275text(7, "Line total");
    \u0275\u0275elementEnd();
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_For_66_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.lineProductCode(line_r7));
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_For_66_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 21)(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 21);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 4, line_r7.unitPrice ?? 0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, line_r7.lineExtraTotal ?? 0));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 8, line_r7.landedUnitCost ?? 0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 10, ctx_r1.lineSubtotal(line_r7)));
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_For_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 29);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, PurchaseReceiptDetailComponent_Conditional_10_For_66_Conditional_4_Template, 2, 1, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 31);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 32);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 21);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, PurchaseReceiptDetailComponent_Conditional_10_For_66_Conditional_14_Template, 13, 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.lineProductName(line_r7));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.lineProductCode(line_r7) ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.lineVariantLabel(line_r7));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(line_r7.lotNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatLotFields(line_r7.lotFields), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r7.quantity);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 14 : -1);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 21);
    \u0275\u0275text(1, "Amount");
    \u0275\u0275elementEnd();
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_For_13_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ec_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ec_r8.amount));
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_For_13_Conditional_7_Template, 3, 3, "td", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ec_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.extraCostTypeLabel(ec_r8.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ec_r8.label || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.extraCostPaidToLabel(ec_r8.extraCostPaidTo));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 7 : -1);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "table", 20)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Paid to");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_Conditional_10_Template, 2, 0, "th", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "tbody");
    \u0275\u0275repeaterCreate(12, PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_For_13_Template, 8, 4, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pr_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(pr_r5.extraCosts || \u0275\u0275pureFunction0(1, _c0));
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1, "No extra costs on this receipt.");
    \u0275\u0275elementEnd();
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_75_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 13);
    \u0275\u0275text(2, "Payment status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-badge", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 12)(6, "span", 13);
    \u0275\u0275text(7, "Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 14);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 12)(12, "span", 13);
    \u0275\u0275text(13, "Due");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 14);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pay_r9 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", pay_r9.tone);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pay_r9.label);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 4, pay_r9.paid));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 6, pay_r9.due));
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 12)(2, "span", 13);
    \u0275\u0275text(3, "Invoice total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 14);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 12)(8, "span", 13);
    \u0275\u0275text(9, "Extra costs total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 14);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 12)(14, "span", 13);
    \u0275\u0275text(15, "Payable to supplier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 14);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(19, PurchaseReceiptDetailComponent_Conditional_10_Conditional_75_Conditional_19_Template, 17, 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const pr_r5 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, pr_r5.totalAmount ?? 0));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 6, pr_r5.extraCostTotal ?? 0));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 8, pr_r5.payableToSupplier ?? 0));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.paymentStatus()) ? 19 : -1, tmp_6_0);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1, "No invoice attachments uploaded.");
    \u0275\u0275elementEnd();
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 34);
  }
  if (rf & 2) {
    const att_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r1.attachmentUrl(att_r10.url), \u0275\u0275sanitizeUrl)("alt", att_r10.originalName);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.FileTextIcon)("size", 22);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 33);
    \u0275\u0275conditionalCreate(1, PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_For_2_Conditional_1_Template, 1, 2, "img", 34)(2, PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_For_2_Conditional_2_Template, 2, 2, "div", 35);
    \u0275\u0275elementStart(3, "div", 36)(4, "span", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 38);
    \u0275\u0275element(7, "lucide-icon", 3);
    \u0275\u0275text(8, " Open ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const att_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("href", ctx_r1.attachmentUrl(att_r10.url), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isImageAttachment(att_r10) ? 1 : 2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(att_r10.originalName);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.ExternalLinkIcon)("size", 12);
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275repeaterCreate(1, PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_For_2_Template, 9, 5, "a", 33, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.attachments());
  }
}
function PurchaseReceiptDetailComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PurchaseReceiptDetailComponent_Conditional_10_Conditional_0_Template, 5, 2, "div", 10);
    \u0275\u0275elementStart(1, "section", 5)(2, "div", 11)(3, "div", 12)(4, "span", 13);
    \u0275\u0275text(5, "Receipt no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 14);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 12)(9, "span", 13);
    \u0275\u0275text(10, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "app-badge", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 12)(14, "span", 13);
    \u0275\u0275text(15, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 16);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 12)(20, "span", 13);
    \u0275\u0275text(21, "Supplier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 16);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 12)(25, "span", 13);
    \u0275\u0275text(26, "Supplier invoice no.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 16);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 12)(30, "span", 13);
    \u0275\u0275text(31, "Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 16);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(34, PurchaseReceiptDetailComponent_Conditional_10_Conditional_34_Template, 5, 1, "div", 12);
    \u0275\u0275elementStart(35, "div", 12)(36, "span", 13);
    \u0275\u0275text(37, "Total qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 14);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 12)(41, "span", 13);
    \u0275\u0275text(42, "Created by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 16);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(45, PurchaseReceiptDetailComponent_Conditional_10_Conditional_45_Template, 4, 1, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "section", 5)(47, "h2", 18);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 19)(50, "table", 20)(51, "thead")(52, "tr")(53, "th");
    \u0275\u0275text(54, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "th");
    \u0275\u0275text(56, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "th");
    \u0275\u0275text(58, "Lot number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "th");
    \u0275\u0275text(60, "Lot details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "th", 21);
    \u0275\u0275text(62, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(63, PurchaseReceiptDetailComponent_Conditional_10_Conditional_63_Template, 8, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "tbody");
    \u0275\u0275repeaterCreate(65, PurchaseReceiptDetailComponent_Conditional_10_For_66_Template, 15, 7, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(67, "section", 5)(68, "div", 22)(69, "h2", 18);
    \u0275\u0275text(70, "Extra costs & totals");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "span", 23);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(73, PurchaseReceiptDetailComponent_Conditional_10_Conditional_73_Template, 14, 2, "div", 19)(74, PurchaseReceiptDetailComponent_Conditional_10_Conditional_74_Template, 2, 0, "p", 24);
    \u0275\u0275conditionalCreate(75, PurchaseReceiptDetailComponent_Conditional_10_Conditional_75_Template, 20, 10, "div", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "section", 5)(77, "h2", 18);
    \u0275\u0275text(78);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(79, PurchaseReceiptDetailComponent_Conditional_10_Conditional_79_Template, 2, 0, "p", 24)(80, PurchaseReceiptDetailComponent_Conditional_10_Conditional_80_Template, 3, 0, "div", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pr_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(pr_r5.status === "cancelled" ? 0 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(pr_r5.receiptNo);
    \u0275\u0275advance(4);
    \u0275\u0275property("tone", ctx_r1.statusTone(pr_r5));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabel(pr_r5));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 19, pr_r5.date));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.supplierName(pr_r5));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(pr_r5.supplierInvoiceNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.warehouseName(pr_r5));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.poOrderNo(pr_r5) ? 34 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.totalQty());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.createdByName(pr_r5));
    \u0275\u0275advance();
    \u0275\u0275conditional(pr_r5.note ? 45 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Received lots (", pr_r5.lines.length, ")");
    \u0275\u0275advance(15);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 63 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(pr_r5.lines);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" Allocation: ", pr_r5.allocationMethod === "quantity" ? "By quantity" : "By value", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((pr_r5.extraCosts == null ? null : pr_r5.extraCosts.length) ?? 0) > 0 ? 73 : 74);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 75 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Invoice attachments (", ctx_r1.attachments().length, ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.attachments().length === 0 ? 79 : 80);
  }
}
var PurchaseReceiptDetailComponent = class _PurchaseReceiptDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.purchaseReceiptService = inject(PurchaseReceiptService);
    this.attachmentService = inject(AttachmentService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PencilIcon = Pencil;
    this.XCircleIcon = CircleX;
    this.FileTextIcon = FileText;
    this.ExternalLinkIcon = ExternalLink;
    this.WalletIcon = Wallet;
    this.receiptId = signal("", ...ngDevMode ? [{ debugName: "receiptId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.receipt = signal(null, ...ngDevMode ? [{ debugName: "receipt" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEdit = computed(() => {
      const pr = this.receipt();
      return Boolean(pr && pr.status === "posted");
    }, ...ngDevMode ? [{ debugName: "canEdit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const pr = this.receipt();
      return Boolean(pr && pr.status === "posted");
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.paymentStatus = computed(() => {
      const pr = this.receipt();
      return pr ? getPurchaseReceiptPaymentStatus(pr) : null;
    }, ...ngDevMode ? [{ debugName: "paymentStatus" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canPay = computed(() => {
      const pr = this.receipt();
      const pay = this.paymentStatus();
      return Boolean(pr && pr.status === "posted" && pay && pay.due > 0 && this.permissionService.can("collectionsPayments", "create"));
    }, ...ngDevMode ? [{ debugName: "canPay" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalQty = computed(() => {
      const pr = this.receipt();
      return pr ? getPurchaseReceiptTotalQty(pr) : 0;
    }, ...ngDevMode ? [{ debugName: "totalQty" }] : (
      /* istanbul ignore next */
      []
    ));
    this.attachments = computed(() => {
      const pr = this.receipt();
      if (!pr?.invoiceAttachments) {
        return [];
      }
      return pr.invoiceAttachments.filter((a) => typeof a === "object" && a !== null);
    }, ...ngDevMode ? [{ debugName: "attachments" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.receiptId.set(id);
    if (id) {
      this.loadReceipt(id);
    } else {
      void this.router.navigate(["/purchase/receipts"]);
    }
  }
  goBack() {
    void this.router.navigate(["/purchase/receipts"]);
  }
  openEdit() {
    const pr = this.receipt();
    if (!pr || pr.status !== "posted") {
      return;
    }
    void this.router.navigate(["/purchase/receipts", pr._id, "edit"]);
  }
  paySupplier() {
    const pr = this.receipt();
    if (!pr)
      return;
    const supplierId = typeof pr.supplier === "string" ? pr.supplier : pr.supplier?._id || "";
    void this.router.navigate(["/money/collections-payments/new"], {
      queryParams: {
        type: "pay-supplier",
        partyId: supplierId,
        documentId: pr._id
      }
    });
  }
  openPo() {
    const pr = this.receipt();
    if (!pr?.purchaseOrder) {
      return;
    }
    const poId = typeof pr.purchaseOrder === "object" ? pr.purchaseOrder._id : pr.purchaseOrder;
    if (poId) {
      void this.router.navigate(["/purchase/orders", poId]);
    }
  }
  cancelReceipt() {
    const pr = this.receipt();
    if (!pr || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseReceiptCancelDialogComponent, {
      data: {
        receiptNo: pr.receiptNo,
        supplierName: getPurchaseReceiptSupplierName(pr)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.purchaseReceiptService.cancelPurchaseReceipt(pr._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Purchase receipt cancelled");
            this.loadReceipt(pr._id);
          } else {
            this.uiService.error(res.message || "Could not cancel purchase receipt");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Failed to cancel purchase receipt. Please try again.");
        }
      });
    });
  }
  statusLabel(pr) {
    return getPurchaseReceiptStatusLabel(pr.status);
  }
  statusTone(pr) {
    return getPurchaseReceiptStatusTone(pr.status);
  }
  supplierName(pr) {
    return getPurchaseReceiptSupplierName(pr);
  }
  warehouseName(pr) {
    return getPurchaseReceiptWarehouseName(pr);
  }
  poOrderNo(pr) {
    return getPurchaseReceiptPoOrderNo(pr);
  }
  lineProductName(line) {
    return getReceiptLineProductName(line);
  }
  lineProductCode(line) {
    return getReceiptLineProductCode(line);
  }
  lineVariantLabel(line) {
    return getReceiptLineVariantLabel(line);
  }
  lineSubtotal(line) {
    return (Number(line.quantity) || 0) * (Number(line.unitPrice) || 0);
  }
  formatLotFields(lotFields) {
    if (!lotFields) {
      return "\u2014";
    }
    const parts = [];
    for (const [key, val] of Object.entries(lotFields)) {
      if (val === void 0 || val === null || val === "") {
        continue;
      }
      if (key === "expiryDate" || key === "manufacturingDate") {
        const label = key === "expiryDate" ? "Exp" : "Mfg";
        parts.push(`${label}: ${formatDateDMY(String(val))}`);
      } else if (key === "serialNumber") {
        parts.push(`S/N: ${String(val)}`);
      } else if (key === "barcode") {
        parts.push(`Barcode: ${String(val)}`);
      } else if (key === "mrp") {
        parts.push(`MRP: ${String(val)}`);
      } else {
        parts.push(`${key}: ${String(val)}`);
      }
    }
    return parts.length > 0 ? parts.join(" \u2022 ") : "\u2014";
  }
  extraCostTypeLabel(type) {
    return getExtraCostTypeLabel(type);
  }
  extraCostPaidToLabel(paidTo) {
    return getExtraCostPaidToLabel(paidTo);
  }
  attachmentUrl(url) {
    return this.attachmentService.resolveUrl(url);
  }
  isImageAttachment(att) {
    return Boolean(att.mimeType?.startsWith("image/"));
  }
  createdByName(pr) {
    if (typeof pr.createdBy === "object" && pr.createdBy !== null) {
      return pr.createdBy.name;
    }
    return "\u2014";
  }
  loadReceipt(id) {
    this.loading.set(true);
    this.purchaseReceiptService.getPurchaseReceiptById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.receipt.set(res.data);
        } else {
          this.uiService.error(res.message || "Purchase receipt not found");
          void this.router.navigate(["/purchase/receipts"]);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load purchase receipt");
        void this.router.navigate(["/purchase/receipts"]);
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseReceiptDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReceiptDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReceiptDetailComponent, selectors: [["app-purchase-receipt-detail"]], decls: 11, vars: 7, consts: [[1, "pr-detail-page"], ["subtitle", "Lot-level receipt details, extra costs, and invoice attachments", 3, "title"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary"], [1, "pr-card"], ["variant", "primary", 3, "clicked"], [4, "appCan"], ["variant", "danger", 3, "clicked"], [1, "pr-loading"], [1, "pr-cancel-banner"], [1, "pr-meta-grid"], [1, "pr-meta-item"], [1, "pr-meta-item__label"], [1, "pr-meta-item__value", "num"], [3, "tone"], [1, "pr-meta-item__value"], [1, "pr-note"], [1, "pr-card__title"], [1, "pr-table-wrap"], [1, "pr-table"], [1, "num"], [1, "pr-card__header"], [1, "pr-allocation-pill"], [1, "pr-muted"], [1, "pr-totals-grid"], [1, "pr-attachments-grid"], [1, "pr-cancel-banner__date"], ["type", "button", 1, "pr-link-btn", 3, "click"], [1, "pr-product-name"], [1, "pr-product-code"], [1, "pr-lot-no"], [1, "pr-lot-details"], ["target", "_blank", "rel", "noopener noreferrer", 1, "pr-attachment-card", 3, "href"], [1, "pr-attachment-card__thumb", 3, "src", "alt"], [1, "pr-attachment-card__icon"], [1, "pr-attachment-card__info"], [1, "pr-attachment-card__name"], [1, "pr-attachment-card__open"]], template: function PurchaseReceiptDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function PurchaseReceiptDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, PurchaseReceiptDetailComponent_Conditional_6_Template, 4, 2, "app-button", 4);
        \u0275\u0275conditionalCreate(7, PurchaseReceiptDetailComponent_Conditional_7_Template, 1, 1, "ng-container");
        \u0275\u0275conditionalCreate(8, PurchaseReceiptDetailComponent_Conditional_8_Template, 1, 1, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(9, PurchaseReceiptDetailComponent_Conditional_9_Template, 3, 0, "div", 5)(10, PurchaseReceiptDetailComponent_Conditional_10_Template, 81, 21);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_6_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ((tmp_0_0 = ctx.receipt()) == null ? null : tmp_0_0.receiptNo) || "Purchase receipt");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.canPay() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canEdit() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canCancel() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 9 : (tmp_6_0 = ctx.receipt()) ? 10 : -1, tmp_6_0);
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
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.pr-detail-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.pr-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.pr-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-cancel-banner[_ngcontent-%COMP%] {\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: rgba(220, 38, 38, 0.06);\n  color: var(--color-danger);\n  font-size: var(--font-size-body);\n}\n.pr-cancel-banner__date[_ngcontent-%COMP%] {\n  margin-left: var(--space-1);\n  opacity: 0.85;\n}\n.pr-meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.pr-meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  align-items: flex-start;\n}\n.pr-meta-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-meta-item__value[_ngcontent-%COMP%] {\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.pr-link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 0;\n  font-size: var(--font-size-body);\n  font-weight: 600;\n  color: var(--color-accent);\n  cursor: pointer;\n}\n.pr-link-btn[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.pr-note[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.pr-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.pr-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.pr-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.pr-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n}\n.pr-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.pr-table[_ngcontent-%COMP%]   th.num[_ngcontent-%COMP%], \n.pr-table[_ngcontent-%COMP%]   td.num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.pr-product-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.pr-product-code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-lot-no[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-lot-details[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-allocation-pill[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-totals-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.pr-attachments-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\n  gap: var(--space-3);\n}\n.pr-attachment-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-decoration: none;\n  color: var(--color-ink);\n  background-color: var(--color-bg);\n}\n.pr-attachment-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-accent);\n}\n.pr-attachment-card__thumb[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  object-fit: cover;\n  border-radius: var(--radius);\n  flex-shrink: 0;\n}\n.pr-attachment-card__icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: var(--color-surface);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.pr-attachment-card__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 2px;\n}\n.pr-attachment-card__name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pr-attachment-card__open[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--color-accent);\n}\n.pr-loading[_ngcontent-%COMP%], \n.pr-muted[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n@media (max-width: 900px) {\n  .pr-meta-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 540px) {\n  .pr-meta-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-receipt-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReceiptDetailComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-receipt-detail", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="pr-detail-page">
  <app-page-header
    [title]="receipt()?.receiptNo || 'Purchase receipt'"
    subtitle="Lot-level receipt details, extra costs, and invoice attachments"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
      <span>Back</span>
    </app-button>

    @if (canPay()) {
      <app-button variant="primary" (clicked)="paySupplier()">
        <lucide-icon [img]="WalletIcon" [size]="16"></lucide-icon>
        <span>Pay</span>
      </app-button>
    }

    @if (canEdit()) {
      <ng-container *appCan="'purchaseReceipts:edit'">
        <app-button variant="secondary" (clicked)="openEdit()">
          <lucide-icon [img]="PencilIcon" [size]="16"></lucide-icon>
          <span>Edit</span>
        </app-button>
      </ng-container>
    }

    @if (canCancel()) {
      <ng-container *appCan="'purchaseReceipts:cancel'">
        <app-button variant="danger" (clicked)="cancelReceipt()">
          <lucide-icon [img]="XCircleIcon" [size]="16"></lucide-icon>
          <span>Cancel receipt</span>
        </app-button>
      </ng-container>
    }
  </app-page-header>

  @if (loading()) {
    <div class="pr-card">
      <p class="pr-loading">Loading purchase receipt...</p>
    </div>
  } @else if (receipt(); as pr) {
    @if (pr.status === 'cancelled') {
      <div class="pr-cancel-banner">
        <strong>Receipt cancelled</strong>
        @if (pr.cancelReason) {
          <span>\u2014 {{ pr.cancelReason }}</span>
        }
        @if (pr.cancelledAt) {
          <span class="pr-cancel-banner__date"
            >({{ pr.cancelledAt | dateDmy }})</span
          >
        }
      </div>
    }

    <section class="pr-card">
      <div class="pr-meta-grid">
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Receipt no</span>
          <span class="pr-meta-item__value num">{{ pr.receiptNo }}</span>
        </div>
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Status</span>
          <app-badge [tone]="statusTone(pr)">{{ statusLabel(pr) }}</app-badge>
        </div>
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Date</span>
          <span class="pr-meta-item__value">{{ pr.date | dateDmy }}</span>
        </div>
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Supplier</span>
          <span class="pr-meta-item__value">{{ supplierName(pr) }}</span>
        </div>
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Supplier invoice no.</span>
          <span class="pr-meta-item__value">{{ pr.supplierInvoiceNo }}</span>
        </div>
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Warehouse</span>
          <span class="pr-meta-item__value">{{ warehouseName(pr) }}</span>
        </div>
        @if (poOrderNo(pr)) {
          <div class="pr-meta-item">
            <span class="pr-meta-item__label">Purchase order</span>
            <button type="button" class="pr-link-btn" (click)="openPo()">
              {{ poOrderNo(pr) }}
            </button>
          </div>
        }
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Total qty</span>
          <span class="pr-meta-item__value num">{{ totalQty() }}</span>
        </div>
        <div class="pr-meta-item">
          <span class="pr-meta-item__label">Created by</span>
          <span class="pr-meta-item__value">{{ createdByName(pr) }}</span>
        </div>
      </div>
      @if (pr.note) {
        <div class="pr-note">
          <span class="pr-meta-item__label">Note:</span> {{ pr.note }}
        </div>
      }
    </section>

    <section class="pr-card">
      <h2 class="pr-card__title">Received lots ({{ pr.lines.length }})</h2>
      <div class="pr-table-wrap">
        <table class="pr-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Lot number</th>
              <th>Lot details</th>
              <th class="num">Qty</th>
              @if (canSeeCost()) {
                <th class="num">Unit price</th>
                <th class="num">Extra</th>
                <th class="num">Landed / unit</th>
                <th class="num">Line total</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (line of pr.lines; track $index) {
              <tr>
                <td>
                  <div class="pr-product-name">{{ lineProductName(line) }}</div>
                  @if (lineProductCode(line)) {
                    <div class="pr-product-code">{{ lineProductCode(line) }}</div>
                  }
                </td>
                <td>{{ lineVariantLabel(line) }}</td>
                <td>
                  <span class="pr-lot-no">{{ line.lotNumber }}</span>
                </td>
                <td class="pr-lot-details">
                  {{ formatLotFields(line.lotFields) }}
                </td>
                <td class="num">{{ line.quantity }}</td>
                @if (canSeeCost()) {
                  <td class="num">{{ line.unitPrice ?? 0 | taka }}</td>
                  <td class="num">{{ line.lineExtraTotal ?? 0 | taka }}</td>
                  <td class="num">
                    <strong>{{ line.landedUnitCost ?? 0 | taka }}</strong>
                  </td>
                  <td class="num">{{ lineSubtotal(line) | taka }}</td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <section class="pr-card">
      <div class="pr-card__header">
        <h2 class="pr-card__title">Extra costs &amp; totals</h2>
        <span class="pr-allocation-pill">
          Allocation:
          {{ pr.allocationMethod === 'quantity' ? 'By quantity' : 'By value' }}
        </span>
      </div>

      @if ((pr.extraCosts?.length ?? 0) > 0) {
        <div class="pr-table-wrap">
          <table class="pr-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Paid to</th>
                @if (canSeeCost()) {
                  <th class="num">Amount</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (ec of pr.extraCosts || []; track $index) {
                <tr>
                  <td>{{ extraCostTypeLabel(ec.type) }}</td>
                  <td>{{ ec.label || '\u2014' }}</td>
                  <td>{{ extraCostPaidToLabel(ec.extraCostPaidTo) }}</td>
                  @if (canSeeCost()) {
                    <td class="num">{{ ec.amount | taka }}</td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
      } @else {
        <p class="pr-muted">No extra costs on this receipt.</p>
      }

      @if (canSeeCost()) {
        <div class="pr-totals-grid">
          <div class="pr-meta-item">
            <span class="pr-meta-item__label">Invoice total</span>
            <span class="pr-meta-item__value num">{{
              pr.totalAmount ?? 0 | taka
            }}</span>
          </div>
          <div class="pr-meta-item">
            <span class="pr-meta-item__label">Extra costs total</span>
            <span class="pr-meta-item__value num">{{
              pr.extraCostTotal ?? 0 | taka
            }}</span>
          </div>
          <div class="pr-meta-item">
            <span class="pr-meta-item__label">Payable to supplier</span>
            <span class="pr-meta-item__value num">{{
              pr.payableToSupplier ?? 0 | taka
            }}</span>
          </div>
          @if (paymentStatus(); as pay) {
            <div class="pr-meta-item">
              <span class="pr-meta-item__label">Payment status</span>
              <app-badge [tone]="pay.tone">{{ pay.label }}</app-badge>
            </div>
            <div class="pr-meta-item">
              <span class="pr-meta-item__label">Paid</span>
              <span class="pr-meta-item__value num">{{ pay.paid | taka }}</span>
            </div>
            <div class="pr-meta-item">
              <span class="pr-meta-item__label">Due</span>
              <span class="pr-meta-item__value num">{{ pay.due | taka }}</span>
            </div>
          }
        </div>
      }
    </section>

    <section class="pr-card">
      <h2 class="pr-card__title">
        Invoice attachments ({{ attachments().length }})
      </h2>
      @if (attachments().length === 0) {
        <p class="pr-muted">No invoice attachments uploaded.</p>
      } @else {
        <div class="pr-attachments-grid">
          @for (att of attachments(); track att._id || att.url) {
            <a
              class="pr-attachment-card"
              [href]="attachmentUrl(att.url)"
              target="_blank"
              rel="noopener noreferrer"
            >
              @if (isImageAttachment(att)) {
                <img
                  class="pr-attachment-card__thumb"
                  [src]="attachmentUrl(att.url)"
                  [alt]="att.originalName"
                />
              } @else {
                <div class="pr-attachment-card__icon">
                  <lucide-icon [img]="FileTextIcon" [size]="22"></lucide-icon>
                </div>
              }
              <div class="pr-attachment-card__info">
                <span class="pr-attachment-card__name">{{
                  att.originalName
                }}</span>
                <span class="pr-attachment-card__open">
                  <lucide-icon [img]="ExternalLinkIcon" [size]="12"></lucide-icon>
                  Open
                </span>
              </div>
            </a>
          }
        </div>
      }
    </section>
  }
</div>
`, styles: ["/* src/app/pages/purchase-receipt/purchase-receipt-detail/purchase-receipt-detail.component.scss */\n:host {\n  display: block;\n}\n.pr-detail-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.pr-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.pr-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-cancel-banner {\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: rgba(220, 38, 38, 0.06);\n  color: var(--color-danger);\n  font-size: var(--font-size-body);\n}\n.pr-cancel-banner__date {\n  margin-left: var(--space-1);\n  opacity: 0.85;\n}\n.pr-meta-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.pr-meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  align-items: flex-start;\n}\n.pr-meta-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-meta-item__value {\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.pr-link-btn {\n  background: none;\n  border: none;\n  padding: 0;\n  font-size: var(--font-size-body);\n  font-weight: 600;\n  color: var(--color-accent);\n  cursor: pointer;\n}\n.pr-link-btn:hover {\n  text-decoration: underline;\n}\n.pr-note {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.pr-table-wrap {\n  overflow-x: auto;\n}\n.pr-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.pr-table th,\n.pr-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n}\n.pr-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.pr-table th.num,\n.pr-table td.num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.pr-product-name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.pr-product-code {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-lot-no {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-lot-details {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-allocation-pill {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-totals-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.pr-attachments-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\n  gap: var(--space-3);\n}\n.pr-attachment-card {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-decoration: none;\n  color: var(--color-ink);\n  background-color: var(--color-bg);\n}\n.pr-attachment-card:hover {\n  border-color: var(--color-accent);\n}\n.pr-attachment-card__thumb {\n  width: 44px;\n  height: 44px;\n  object-fit: cover;\n  border-radius: var(--radius);\n  flex-shrink: 0;\n}\n.pr-attachment-card__icon {\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: var(--color-surface);\n  border-radius: var(--radius);\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.pr-attachment-card__info {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 2px;\n}\n.pr-attachment-card__name {\n  font-size: 13px;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pr-attachment-card__open {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--color-accent);\n}\n.pr-loading,\n.pr-muted {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n@media (max-width: 900px) {\n  .pr-meta-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 540px) {\n  .pr-meta-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-receipt-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReceiptDetailComponent, { className: "PurchaseReceiptDetailComponent", filePath: "src/app/pages/purchase-receipt/purchase-receipt-detail/purchase-receipt-detail.component.ts", lineNumber: 80 });
})();
export {
  PurchaseReceiptDetailComponent
};
//# sourceMappingURL=chunk-JSGYN552.js.map
