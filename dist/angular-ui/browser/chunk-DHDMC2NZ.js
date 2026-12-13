import {
  SalesReturnService
} from "./chunk-AQFNUMZB.js";
import {
  BillingDocumentService
} from "./chunk-ZHSLF6FY.js";
import {
  canCancelSalesCase,
  canEditSalesCase,
  getCaseCollectedByLabel,
  getCaseDoctorName,
  getCaseHospitalName,
  getCaseLineProductName,
  getCaseLineVariantLabel,
  getCaseNo,
  getCasePaymentStatus,
  getCaseTechnicianNames,
  getCaseWarningLabel
} from "./chunk-KNBVO7HU.js";
import {
  SalesCaseCancelDialogComponent
} from "./chunk-I2Y77BNH.js";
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
  SalesCaseService
} from "./chunk-QEU27IGH.js";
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
  FileText,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Printer,
  RotateCcw,
  TriangleAlert,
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

// src/app/pages/sales-case/sales-case-detail/sales-case-detail.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function SalesCaseDetailComponent_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 9);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_6_Conditional_8_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.collectPayment());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Collect");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.WalletIcon)("size", 16);
  }
}
function SalesCaseDetailComponent_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 10);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_6_Conditional_9_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openReturnForm());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Sales return");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.RotateCcwIcon)("size", 16);
  }
}
function SalesCaseDetailComponent_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 10);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_6_Conditional_10_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editCase());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Edit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 16);
  }
}
function SalesCaseDetailComponent_Conditional_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 11);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_6_Conditional_11_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelCase());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function SalesCaseDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 5);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_6_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.printDocument("challan"));
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "app-button", 5);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_6_Template_app_button_clicked_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.printDocument("invoice"));
    });
    \u0275\u0275element(5, "lucide-icon", 3);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, SalesCaseDetailComponent_Conditional_6_Conditional_8_Template, 4, 2, "app-button", 6);
    \u0275\u0275conditionalCreate(9, SalesCaseDetailComponent_Conditional_6_Conditional_9_Template, 4, 2, "app-button", 7);
    \u0275\u0275conditionalCreate(10, SalesCaseDetailComponent_Conditional_6_Conditional_10_Template, 4, 2, "app-button", 7);
    \u0275\u0275conditionalCreate(11, SalesCaseDetailComponent_Conditional_6_Conditional_11_Template, 4, 2, "app-button", 8);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.printingDoc() !== null);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.FileTextIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.printingDoc() === "challan" ? "Preparing..." : "Challan");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.printingDoc() !== null);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PrinterIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.printingDoc() === "invoice" ? "Preparing..." : "Invoice");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCollect() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canReturn() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canEdit() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCancel() ? 11 : -1);
  }
}
function SalesCaseDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "Loading sales case...");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 18);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.AlertTriangleIcon)("size", 12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getCaseWarningLabel(c_r7));
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "dt");
    \u0275\u0275text(2, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(c_r7.note);
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "dt");
    \u0275\u0275text(2, "Cancellation reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 32);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(c_r7.cancelReason);
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pay_r8 = ctx;
    \u0275\u0275property("tone", pay_r8.tone);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pay_r8.label);
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "dt");
    \u0275\u0275text(2, "Special discount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, c_r7.specialDiscountAmount));
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "dt");
    \u0275\u0275text(2, "Lot cost");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, c_r7.costOfItems ?? 0));
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "dt");
    \u0275\u0275text(2, "Gross profit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classProp("text-danger", (c_r7.grossProfit ?? 0) < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, c_r7.grossProfit ?? 0), " ");
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 33)(2, "span", 34);
    \u0275\u0275text(3, "Collected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 35);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 33)(8, "span", 34);
    \u0275\u0275text(9, "Due");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 35);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pay_r9 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, pay_r9.collected));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 4, pay_r9.due));
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, "Lot cost");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseDetailComponent_Conditional_8_For_130_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", line_r10.lotUnitCost != null ? \u0275\u0275pipeBind1(2, 1, line_r10.lotUnitCost) : "\u2014", " ");
  }
}
function SalesCaseDetailComponent_Conditional_8_For_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 21);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 36);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 36);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, SalesCaseDetailComponent_Conditional_8_For_130_Conditional_14_Template, 3, 3, "td", 36);
    \u0275\u0275elementStart(15, "td", 36);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r10 = ctx.$implicit;
    const $index_r11 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate($index_r11 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getCaseLineProductName(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getCaseLineVariantLabel(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r10.lotNumber || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r10.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 8, line_r10.unitPrice));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 10, line_r10.quantity * line_r10.unitPrice), " ");
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_135_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 37);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_8_Conditional_135_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openReturnForm());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "New return");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.RotateCcwIcon)("size", 14);
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_136_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "No sales returns recorded for this case.");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_137_For_20_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 39);
    \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Conditional_8_Conditional_137_For_20_Conditional_17_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ret_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelReturn(ret_r14));
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 15);
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_137_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 36);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 36);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "app-badge", 17);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 29);
    \u0275\u0275conditionalCreate(17, SalesCaseDetailComponent_Conditional_8_Conditional_137_For_20_Conditional_17_Template, 2, 2, "app-button", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ret_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ret_r14.creditNoteNo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 8, ret_r14.date));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ret_r14.reason || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getReturnQty(ret_r14));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 10, ret_r14.creditAmount));
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", ret_r14.status === "posted" ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ret_r14.status === "posted" ? "Posted" : "Cancelled", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canCancelPerm() && ret_r14.status === "posted" ? 17 : -1);
  }
}
function SalesCaseDetailComponent_Conditional_8_Conditional_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Credit note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 29);
    \u0275\u0275text(11, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 29);
    \u0275\u0275text(13, "Credit amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 29);
    \u0275\u0275text(17, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, SalesCaseDetailComponent_Conditional_8_Conditional_137_For_20_Template, 18, 12, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r1.returns());
  }
}
function SalesCaseDetailComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "section", 13)(2, "div", 14)(3, "h2", 15);
    \u0275\u0275text(4, "Case details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 16)(6, "app-badge", 17);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, SalesCaseDetailComponent_Conditional_8_Conditional_8_Template, 4, 3, "app-badge", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "dl", 19)(10, "div", 20)(11, "dt");
    \u0275\u0275text(12, "Case no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "dd", 21);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 20)(16, "dt");
    \u0275\u0275text(17, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dd");
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 20)(22, "dt");
    \u0275\u0275text(23, "Hospital");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 20)(27, "dt");
    \u0275\u0275text(28, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "dd");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 20)(32, "dt");
    \u0275\u0275text(33, "Patient name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "dd");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 20)(37, "dt");
    \u0275\u0275text(38, "Patient ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "dd");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 20)(42, "dt");
    \u0275\u0275text(43, "Technicians");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "dd");
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 20)(47, "dt");
    \u0275\u0275text(48, "Collected by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "dd");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(51, SalesCaseDetailComponent_Conditional_8_Conditional_51_Template, 5, 1, "div", 22);
    \u0275\u0275conditionalCreate(52, SalesCaseDetailComponent_Conditional_8_Conditional_52_Template, 5, 1, "div", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "section", 13)(54, "div", 14)(55, "h2", 15);
    \u0275\u0275text(56, "Money & payment");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(57, SalesCaseDetailComponent_Conditional_8_Conditional_57_Template, 2, 2, "app-badge", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "dl", 23)(59, "div", 24)(60, "dt");
    \u0275\u0275text(61, "Gross");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "dd", 21);
    \u0275\u0275text(63);
    \u0275\u0275pipe(64, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 24)(66, "dt");
    \u0275\u0275text(67, "Doctor discount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "dd", 21);
    \u0275\u0275text(69);
    \u0275\u0275pipe(70, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div", 24)(72, "dt");
    \u0275\u0275text(73, "Patient party less");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "dd", 21);
    \u0275\u0275text(75);
    \u0275\u0275pipe(76, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(77, "div", 24)(78, "dt");
    \u0275\u0275text(79, "Hospital charge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "dd", 21);
    \u0275\u0275text(81);
    \u0275\u0275pipe(82, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(83, SalesCaseDetailComponent_Conditional_8_Conditional_83_Template, 6, 3, "div", 24);
    \u0275\u0275elementStart(84, "div", 24)(85, "dt");
    \u0275\u0275text(86, "Doctor pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "dd", 21);
    \u0275\u0275text(88);
    \u0275\u0275pipe(89, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 24)(91, "dt");
    \u0275\u0275text(92, "Technician pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "dd", 21);
    \u0275\u0275text(94);
    \u0275\u0275pipe(95, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(96, "div", 25)(97, "dt");
    \u0275\u0275text(98, "Office amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "dd", 21);
    \u0275\u0275text(100);
    \u0275\u0275pipe(101, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(102, SalesCaseDetailComponent_Conditional_8_Conditional_102_Template, 6, 3, "div", 24);
    \u0275\u0275conditionalCreate(103, SalesCaseDetailComponent_Conditional_8_Conditional_103_Template, 6, 5, "div", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(104, SalesCaseDetailComponent_Conditional_8_Conditional_104_Template, 13, 6, "div", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(105, "section", 13)(106, "div", 14)(107, "h2", 15);
    \u0275\u0275text(108);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(109, "div", 27)(110, "table", 28)(111, "thead")(112, "tr")(113, "th");
    \u0275\u0275text(114, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "th");
    \u0275\u0275text(116, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(117, "th");
    \u0275\u0275text(118, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(119, "th");
    \u0275\u0275text(120, "Lot number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(121, "th", 29);
    \u0275\u0275text(122, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(123, "th", 29);
    \u0275\u0275text(124, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(125, SalesCaseDetailComponent_Conditional_8_Conditional_125_Template, 2, 0, "th", 29);
    \u0275\u0275elementStart(126, "th", 29);
    \u0275\u0275text(127, "Line total");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(128, "tbody");
    \u0275\u0275repeaterCreate(129, SalesCaseDetailComponent_Conditional_8_For_130_Template, 18, 12, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(131, "section", 13)(132, "div", 14)(133, "h2", 15);
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(135, SalesCaseDetailComponent_Conditional_8_Conditional_135_Template, 4, 2, "app-button", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(136, SalesCaseDetailComponent_Conditional_8_Conditional_136_Template, 2, 0, "p", 31)(137, SalesCaseDetailComponent_Conditional_8_Conditional_137_Template, 21, 0, "div", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_26_0;
    const c_r7 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("tone", c_r7.status === "posted" ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r7.status === "posted" ? "Posted" : "Cancelled", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((c_r7.warnings == null ? null : c_r7.warnings.length) ? 8 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getCaseNo(c_r7));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 30, c_r7.date));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getCaseHospitalName(c_r7));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getCaseDoctorName(c_r7));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r7.patientName || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r7.patientId || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getCaseTechnicianNames(c_r7));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getCaseCollectedByLabel(c_r7.collectedBy));
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r7.note ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r7.status === "cancelled" && c_r7.cancelReason ? 52 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((tmp_15_0 = ctx_r1.paymentStatus()) ? 57 : -1, tmp_15_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(64, 32, c_r7.gross));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(70, 34, c_r7.doctorDiscount));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(76, 36, c_r7.patientPartyLess));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(82, 38, c_r7.hospitalChargeAmount));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(c_r7.specialDiscountAmount ? 83 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(89, 40, c_r7.doctorPay));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(95, 42, c_r7.technicianPay));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(101, 44, c_r7.officeAmount));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 102 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeProfit() ? 103 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_26_0 = ctx_r1.paymentStatus()) ? 104 : -1, tmp_26_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Case lines (", c_r7.lines.length, ")");
    \u0275\u0275advance(17);
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 125 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(c_r7.lines);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Sales returns (", ctx_r1.returns().length, ")");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canReturn() ? 135 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.returns().length === 0 ? 136 : 137);
  }
}
var SalesCaseDetailComponent = class _SalesCaseDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.salesCaseService = inject(SalesCaseService);
    this.salesReturnService = inject(SalesReturnService);
    this.billingDocumentService = inject(BillingDocumentService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PencilIcon = Pencil;
    this.XCircleIcon = CircleX;
    this.RotateCcwIcon = RotateCcw;
    this.PrinterIcon = Printer;
    this.FileTextIcon = FileText;
    this.AlertTriangleIcon = TriangleAlert;
    this.WalletIcon = Wallet;
    this.caseId = signal("", ...ngDevMode ? [{ debugName: "caseId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.printingDoc = signal(null, ...ngDevMode ? [{ debugName: "printingDoc" }] : (
      /* istanbul ignore next */
      []
    ));
    this.salesCase = signal(null, ...ngDevMode ? [{ debugName: "salesCase" }] : (
      /* istanbul ignore next */
      []
    ));
    this.returns = signal([], ...ngDevMode ? [{ debugName: "returns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeProfit = computed(() => this.permissionService.canSeeProfit(), ...ngDevMode ? [{ debugName: "canSeeProfit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEditPerm = computed(() => this.permissionService.can("cases", "edit"), ...ngDevMode ? [{ debugName: "canEditPerm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancelPerm = computed(() => this.permissionService.can("cases", "cancel"), ...ngDevMode ? [{ debugName: "canCancelPerm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCreatePerm = computed(() => this.permissionService.can("cases", "create"), ...ngDevMode ? [{ debugName: "canCreatePerm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEdit = computed(() => {
      const c = this.salesCase();
      return Boolean(c && this.canEditPerm() && canEditSalesCase(c));
    }, ...ngDevMode ? [{ debugName: "canEdit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const c = this.salesCase();
      return Boolean(c && this.canCancelPerm() && canCancelSalesCase(c));
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canReturn = computed(() => {
      const c = this.salesCase();
      return Boolean(c && this.canCreatePerm() && c.status === "posted");
    }, ...ngDevMode ? [{ debugName: "canReturn" }] : (
      /* istanbul ignore next */
      []
    ));
    this.paymentStatus = computed(() => {
      const c = this.salesCase();
      return c ? getCasePaymentStatus(c) : null;
    }, ...ngDevMode ? [{ debugName: "paymentStatus" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCollect = computed(() => {
      const c = this.salesCase();
      const pay = this.paymentStatus();
      return Boolean(c && c.status === "posted" && pay && pay.due > 0 && this.permissionService.can("collectionsPayments", "create"));
    }, ...ngDevMode ? [{ debugName: "canCollect" }] : (
      /* istanbul ignore next */
      []
    ));
    this.getCaseNo = getCaseNo;
    this.getCaseHospitalName = getCaseHospitalName;
    this.getCaseDoctorName = getCaseDoctorName;
    this.getCaseTechnicianNames = getCaseTechnicianNames;
    this.getCaseCollectedByLabel = getCaseCollectedByLabel;
    this.getCaseLineProductName = getCaseLineProductName;
    this.getCaseLineVariantLabel = getCaseLineVariantLabel;
    this.getCaseWarningLabel = getCaseWarningLabel;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.caseId.set(id);
    if (id) {
      this.loadAll(id);
    }
  }
  loadAll(id) {
    this.loading.set(true);
    forkJoin({
      caseRes: this.salesCaseService.getSalesCaseById(id),
      returnsRes: this.salesReturnService.getAllSalesReturns({
        case: id,
        page: 1,
        pageSize: 100
      })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ caseRes, returnsRes }) => {
        if (caseRes.success && caseRes.data) {
          this.salesCase.set(caseRes.data);
        } else {
          this.uiService.error(caseRes.message || "Sales case not found.");
        }
        this.returns.set(returnsRes.data ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load sales case details.");
      }
    });
  }
  goBack() {
    this.router.navigate(["/sales/cases"]);
  }
  editCase() {
    this.router.navigate(["/sales/cases", this.caseId(), "edit"]);
  }
  openReturnForm() {
    this.router.navigate(["/sales/returns/new"], {
      queryParams: { caseId: this.caseId() }
    });
  }
  collectPayment() {
    const c = this.salesCase();
    if (!c)
      return;
    const hospitalId = typeof c.hospital === "string" ? c.hospital : c.hospital?._id || "";
    void this.router.navigate(["/money/collections-payments/new"], {
      queryParams: {
        type: "collect-hospital",
        partyId: hospitalId,
        documentId: c._id
      }
    });
  }
  printDocument(type) {
    const id = this.caseId();
    if (!id || this.printingDoc())
      return;
    this.printingDoc.set(type);
    this.billingDocumentService.generate(id, type).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.printingDoc.set(null);
        if (res.success && res.data?._id) {
          this.router.navigate(["/billing", type, res.data._id]);
        } else {
          this.uiService.error(res.message || `Could not generate ${type}.`);
        }
      },
      error: (err) => {
        this.printingDoc.set(null);
        this.uiService.error(err?.error?.message || `Could not generate ${type}.`);
      }
    });
  }
  cancelCase() {
    const c = this.salesCase();
    if (!c)
      return;
    const dialogRef = this.dialog.open(SalesCaseCancelDialogComponent, {
      data: {
        itemLabel: getCaseNo(c),
        subtitle: getCaseHospitalName(c)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.salesCaseService.cancelSalesCase(c._id, result.reason).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Sales case cancelled.");
            this.loadAll(c._id);
          } else {
            this.uiService.error(res.message || "Could not cancel case.");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not cancel case.");
        }
      });
    });
  }
  cancelReturn(ret) {
    const dialogRef = this.dialog.open(SalesCaseCancelDialogComponent, {
      data: {
        title: "Cancel sales return",
        itemLabel: ret.creditNoteNo,
        message: "Cancelling reverses the stock return and credit note adjustment.",
        keepLabel: "Keep return",
        confirmLabel: "Cancel return"
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.salesReturnService.cancelSalesReturn(ret._id, result.reason).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Sales return cancelled.");
            this.loadAll(this.caseId());
          } else {
            this.uiService.error(res.message || "Could not cancel sales return.");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not cancel sales return.");
        }
      });
    });
  }
  getReturnQty(ret) {
    return (ret.lines ?? []).reduce((sum, l) => sum + Number(l.quantity || 0), 0);
  }
  static {
    this.\u0275fac = function SalesCaseDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesCaseDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesCaseDetailComponent, selectors: [["app-sales-case-detail"]], decls: 9, vars: 6, consts: [[1, "page"], [3, "title", "subtitle"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], [1, "surface-card", "loading-box"], ["variant", "secondary", 3, "clicked", "disabled"], ["variant", "primary"], ["variant", "secondary"], ["variant", "danger"], ["variant", "primary", 3, "clicked"], ["variant", "secondary", 3, "clicked"], ["variant", "danger", 3, "clicked"], [1, "detail-grid"], [1, "surface-card"], [1, "card-header"], [1, "card-title"], [1, "header-badges"], [3, "tone"], ["tone", "warning"], [1, "meta-grid"], [1, "meta-item"], [1, "tabular"], [1, "meta-item", "meta-item--full"], [1, "money-rows"], [1, "money-row"], [1, "money-row", "money-row--total"], [1, "payment-summary"], [1, "table-scroll"], [1, "detail-table"], [1, "num"], ["variant", "secondary", "size", "sm"], [1, "empty-note"], [1, "text-danger"], [1, "payment-summary__item"], [1, "payment-summary__label"], [1, "payment-summary__val", "tabular"], [1, "num", "tabular"], ["variant", "secondary", "size", "sm", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Cancel return"], ["variant", "ghost", "size", "sm", "title", "Cancel return", 3, "clicked"]], template: function SalesCaseDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function SalesCaseDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, SalesCaseDetailComponent_Conditional_6_Template, 12, 12);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, SalesCaseDetailComponent_Conditional_7_Template, 2, 0, "div", 4)(8, SalesCaseDetailComponent_Conditional_8_Template, 138, 46);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.salesCase() ? "Case " + ctx.getCaseNo(ctx.salesCase()) : "Sales case")("subtitle", ctx.salesCase() ? ctx.getCaseHospitalName(ctx.salesCase()) : "");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.salesCase() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 7 : (tmp_5_0 = ctx.salesCase()) ? 8 : -1, tmp_5_0);
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.loading-box[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.35fr 1fr;\n  gap: var(--space-4);\n}\n@media (max-width: 900px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  margin-bottom: var(--space-3);\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.header-badges[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin: 0;\n}\n@media (max-width: 600px) {\n  .meta-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.meta-item[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  margin-bottom: 2px;\n}\n.meta-item[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.meta-item--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.money-rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  margin: 0;\n}\n.money-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  font-size: var(--font-size-body);\n}\n.money-row[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.money-row[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-ink);\n}\n.money-row--total[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n  font-weight: 600;\n}\n.money-row--total[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.payment-summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin-top: var(--space-4);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.payment-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.payment-summary__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.payment-summary__val[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.table-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.detail-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.detail-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.detail-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.detail-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.detail-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.empty-note[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n/*# sourceMappingURL=sales-case-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesCaseDetailComponent, [{
    type: Component,
    args: [{ selector: "app-sales-case-detail", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <app-page-header
    [title]="salesCase() ? 'Case ' + getCaseNo(salesCase()!) : 'Sales case'"
    [subtitle]="salesCase() ? getCaseHospitalName(salesCase()!) : ''"
  >
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back</span>
    </app-button>

    @if (salesCase()) {
      <app-button
        variant="secondary"
        [disabled]="printingDoc() !== null"
        (clicked)="printDocument('challan')"
      >
        <lucide-icon [img]="FileTextIcon" [size]="16" />
        <span>{{ printingDoc() === 'challan' ? 'Preparing...' : 'Challan' }}</span>
      </app-button>

      <app-button
        variant="secondary"
        [disabled]="printingDoc() !== null"
        (clicked)="printDocument('invoice')"
      >
        <lucide-icon [img]="PrinterIcon" [size]="16" />
        <span>{{ printingDoc() === 'invoice' ? 'Preparing...' : 'Invoice' }}</span>
      </app-button>

      @if (canCollect()) {
        <app-button variant="primary" (clicked)="collectPayment()">
          <lucide-icon [img]="WalletIcon" [size]="16" />
          <span>Collect</span>
        </app-button>
      }

      @if (canReturn()) {
        <app-button variant="secondary" (clicked)="openReturnForm()">
          <lucide-icon [img]="RotateCcwIcon" [size]="16" />
          <span>Sales return</span>
        </app-button>
      }

      @if (canEdit()) {
        <app-button variant="secondary" (clicked)="editCase()">
          <lucide-icon [img]="PencilIcon" [size]="16" />
          <span>Edit</span>
        </app-button>
      }

      @if (canCancel()) {
        <app-button variant="danger" (clicked)="cancelCase()">
          <lucide-icon [img]="XCircleIcon" [size]="16" />
          <span>Cancel</span>
        </app-button>
      }
    }
  </app-page-header>

  @if (loading()) {
    <div class="surface-card loading-box">Loading sales case...</div>
  } @else if (salesCase(); as c) {
    <div class="detail-grid">
      <section class="surface-card">
        <div class="card-header">
          <h2 class="card-title">Case details</h2>
          <div class="header-badges">
            <app-badge [tone]="c.status === 'posted' ? 'positive' : 'neutral'">
              {{ c.status === 'posted' ? 'Posted' : 'Cancelled' }}
            </app-badge>
            @if (c.warnings?.length) {
              <app-badge tone="warning">
                <lucide-icon [img]="AlertTriangleIcon" [size]="12" />
                <span>{{ getCaseWarningLabel(c) }}</span>
              </app-badge>
            }
          </div>
        </div>

        <dl class="meta-grid">
          <div class="meta-item">
            <dt>Case no</dt>
            <dd class="tabular">{{ getCaseNo(c) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Date</dt>
            <dd>{{ c.date | dateDmy }}</dd>
          </div>
          <div class="meta-item">
            <dt>Hospital</dt>
            <dd>{{ getCaseHospitalName(c) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Doctor</dt>
            <dd>{{ getCaseDoctorName(c) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Patient name</dt>
            <dd>{{ c.patientName || '\u2014' }}</dd>
          </div>
          <div class="meta-item">
            <dt>Patient ID</dt>
            <dd>{{ c.patientId || '\u2014' }}</dd>
          </div>
          <div class="meta-item">
            <dt>Technicians</dt>
            <dd>{{ getCaseTechnicianNames(c) }}</dd>
          </div>
          <div class="meta-item">
            <dt>Collected by</dt>
            <dd>{{ getCaseCollectedByLabel(c.collectedBy) }}</dd>
          </div>
          @if (c.note) {
            <div class="meta-item meta-item--full">
              <dt>Note</dt>
              <dd>{{ c.note }}</dd>
            </div>
          }
          @if (c.status === 'cancelled' && c.cancelReason) {
            <div class="meta-item meta-item--full">
              <dt>Cancellation reason</dt>
              <dd class="text-danger">{{ c.cancelReason }}</dd>
            </div>
          }
        </dl>
      </section>

      <section class="surface-card">
        <div class="card-header">
          <h2 class="card-title">Money &amp; payment</h2>
          @if (paymentStatus(); as pay) {
            <app-badge [tone]="pay.tone">{{ pay.label }}</app-badge>
          }
        </div>

        <dl class="money-rows">
          <div class="money-row">
            <dt>Gross</dt>
            <dd class="tabular">{{ c.gross | taka }}</dd>
          </div>
          <div class="money-row">
            <dt>Doctor discount</dt>
            <dd class="tabular">-{{ c.doctorDiscount | taka }}</dd>
          </div>
          <div class="money-row">
            <dt>Patient party less</dt>
            <dd class="tabular">-{{ c.patientPartyLess | taka }}</dd>
          </div>
          <div class="money-row">
            <dt>Hospital charge</dt>
            <dd class="tabular">-{{ c.hospitalChargeAmount | taka }}</dd>
          </div>
          @if (c.specialDiscountAmount) {
            <div class="money-row">
              <dt>Special discount</dt>
              <dd class="tabular">-{{ c.specialDiscountAmount | taka }}</dd>
            </div>
          }
          <div class="money-row">
            <dt>Doctor pay</dt>
            <dd class="tabular">-{{ c.doctorPay | taka }}</dd>
          </div>
          <div class="money-row">
            <dt>Technician pay</dt>
            <dd class="tabular">-{{ c.technicianPay | taka }}</dd>
          </div>
          <div class="money-row money-row--total">
            <dt>Office amount</dt>
            <dd class="tabular">{{ c.officeAmount | taka }}</dd>
          </div>
          @if (canSeeCost()) {
            <div class="money-row">
              <dt>Lot cost</dt>
              <dd class="tabular">{{ (c.costOfItems ?? 0) | taka }}</dd>
            </div>
          }
          @if (canSeeProfit()) {
            <div class="money-row money-row--total">
              <dt>Gross profit</dt>
              <dd
                class="tabular"
                [class.text-danger]="(c.grossProfit ?? 0) < 0"
              >
                {{ (c.grossProfit ?? 0) | taka }}
              </dd>
            </div>
          }
        </dl>

        @if (paymentStatus(); as pay) {
          <div class="payment-summary">
            <div class="payment-summary__item">
              <span class="payment-summary__label">Collected</span>
              <span class="payment-summary__val tabular">{{ pay.collected | taka }}</span>
            </div>
            <div class="payment-summary__item">
              <span class="payment-summary__label">Due</span>
              <span class="payment-summary__val tabular">{{ pay.due | taka }}</span>
            </div>
          </div>
        }
      </section>
    </div>

    <section class="surface-card">
      <div class="card-header">
        <h2 class="card-title">Case lines ({{ c.lines.length }})</h2>
      </div>
      <div class="table-scroll">
        <table class="detail-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Size</th>
              <th>Lot number</th>
              <th class="num">Qty</th>
              <th class="num">Unit price</th>
              @if (canSeeCost()) {
                <th class="num">Lot cost</th>
              }
              <th class="num">Line total</th>
            </tr>
          </thead>
          <tbody>
            @for (line of c.lines; track $index) {
              <tr>
                <td class="tabular">{{ $index + 1 }}</td>
                <td>{{ getCaseLineProductName(line) }}</td>
                <td>{{ getCaseLineVariantLabel(line) }}</td>
                <td class="tabular">{{ line.lotNumber || '\u2014' }}</td>
                <td class="num tabular">{{ line.quantity }}</td>
                <td class="num tabular">{{ line.unitPrice | taka }}</td>
                @if (canSeeCost()) {
                  <td class="num tabular">
                    {{ line.lotUnitCost != null ? (line.lotUnitCost | taka) : '\u2014' }}
                  </td>
                }
                <td class="num tabular">
                  {{ line.quantity * line.unitPrice | taka }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <section class="surface-card">
      <div class="card-header">
        <h2 class="card-title">Sales returns ({{ returns().length }})</h2>
        @if (canReturn()) {
          <app-button variant="secondary" size="sm" (clicked)="openReturnForm()">
            <lucide-icon [img]="RotateCcwIcon" [size]="14" />
            <span>New return</span>
          </app-button>
        }
      </div>

      @if (returns().length === 0) {
        <p class="empty-note">No sales returns recorded for this case.</p>
      } @else {
        <div class="table-scroll">
          <table class="detail-table">
            <thead>
              <tr>
                <th>Credit note</th>
                <th>Date</th>
                <th>Reason</th>
                <th class="num">Qty</th>
                <th class="num">Credit amount</th>
                <th>Status</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (ret of returns(); track ret._id) {
                <tr>
                  <td class="tabular">{{ ret.creditNoteNo }}</td>
                  <td>{{ ret.date | dateDmy }}</td>
                  <td>{{ ret.reason || '\u2014' }}</td>
                  <td class="num tabular">{{ getReturnQty(ret) }}</td>
                  <td class="num tabular">{{ ret.creditAmount | taka }}</td>
                  <td>
                    <app-badge
                      [tone]="ret.status === 'posted' ? 'positive' : 'neutral'"
                    >
                      {{ ret.status === 'posted' ? 'Posted' : 'Cancelled' }}
                    </app-badge>
                  </td>
                  <td class="num">
                    @if (canCancelPerm() && ret.status === 'posted') {
                      <app-button
                        variant="ghost"
                        size="sm"
                        title="Cancel return"
                        (clicked)="cancelReturn(ret)"
                      >
                        <lucide-icon [img]="XCircleIcon" [size]="15" />
                      </app-button>
                    }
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
`, styles: ["/* src/app/pages/sales-case/sales-case-detail/sales-case-detail.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.loading-box {\n  color: var(--color-muted);\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: 1.35fr 1fr;\n  gap: var(--space-4);\n}\n@media (max-width: 900px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  margin-bottom: var(--space-3);\n}\n.card-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.header-badges {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.meta-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin: 0;\n}\n@media (max-width: 600px) {\n  .meta-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.meta-item dt {\n  font-size: 12px;\n  color: var(--color-muted);\n  margin-bottom: 2px;\n}\n.meta-item dd {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.meta-item--full {\n  grid-column: 1/-1;\n}\n.money-rows {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  margin: 0;\n}\n.money-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  font-size: var(--font-size-body);\n}\n.money-row dt {\n  color: var(--color-muted);\n}\n.money-row dd {\n  margin: 0;\n  color: var(--color-ink);\n}\n.money-row--total {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n  font-weight: 600;\n}\n.money-row--total dt {\n  color: var(--color-ink);\n}\n.payment-summary {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n  margin-top: var(--space-4);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.payment-summary__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.payment-summary__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.payment-summary__val {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.table-scroll {\n  overflow-x: auto;\n}\n.detail-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.detail-table th,\n.detail-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.detail-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.detail-table .num {\n  text-align: right;\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n.text-danger {\n  color: var(--color-danger);\n}\n.empty-note {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n/*# sourceMappingURL=sales-case-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesCaseDetailComponent, { className: "SalesCaseDetailComponent", filePath: "src/app/pages/sales-case/sales-case-detail/sales-case-detail.component.ts", lineNumber: 78 });
})();
export {
  SalesCaseDetailComponent
};
//# sourceMappingURL=chunk-DHDMC2NZ.js.map
