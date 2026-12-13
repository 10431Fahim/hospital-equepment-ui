import {
  BillingDocumentService
} from "./chunk-ZHSLF6FY.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  CheckboxControlValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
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
  Printer
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-3NNACKLW.js";

// src/app/pages/billing/challan-print/challan-print.component.ts
function ChallanPrintComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "Loading delivery challan...");
    \u0275\u0275elementEnd();
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 11);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", d_r1.company.logoUrl, \u0275\u0275sanitizeUrl)("alt", d_r1.company.name);
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.company.address);
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, ChallanPrintComponent_Conditional_16_Conditional_8_Conditional_2_Template, 1, 0);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r1.company.phone, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.phone && d_r1.company.email ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r1.company.email, " ");
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.case.hospital == null ? null : d_r1.case.hospital["address"]);
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.case.hospital == null ? null : d_r1.case.hospital["phone"]);
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" (", d_r1.case.patientId, ") ");
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "th", 25);
    \u0275\u0275text(3, "Amount");
    \u0275\u0275elementEnd();
  }
}
function ChallanPrintComponent_Conditional_16_For_73_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", line_r2.product == null ? null : line_r2.product.code, ")");
  }
}
function ChallanPrintComponent_Conditional_16_For_73_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, line_r2.unitPrice ?? 0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, line_r2.lineTotal ?? 0));
  }
}
function ChallanPrintComponent_Conditional_16_For_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, ChallanPrintComponent_Conditional_16_For_73_Conditional_5_Template, 2, 1, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 32);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, ChallanPrintComponent_Conditional_16_For_73_Conditional_12_Template, 6, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r2 = ctx.$implicit;
    const $index_r3 = ctx.$index;
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate($index_r3 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (line_r2.product == null ? null : line_r2.product.name) || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((line_r2.product == null ? null : line_r2.product.code) ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r2.sizeLabel || (line_r2.variant == null ? null : line_r2.variant.sizeLabel) || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r2.lotNumber || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r2.quantity);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.showPrices ? 12 : -1);
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_74_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2, "Discounts & less");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const totals_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, totals_r4.discounts));
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_74_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2, "Hospital / OT charge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const totals_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, totals_r4.hospitalCharge));
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "table", 33)(2, "tr")(3, "td");
    \u0275\u0275text(4, "Gross amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 32);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, ChallanPrintComponent_Conditional_16_Conditional_74_Conditional_8_Template, 6, 3, "tr");
    \u0275\u0275conditionalCreate(9, ChallanPrintComponent_Conditional_16_Conditional_74_Conditional_9_Template, 6, 3, "tr");
    \u0275\u0275elementStart(10, "tr", 34)(11, "td");
    \u0275\u0275text(12, "Net payable");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 32);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "taka");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const totals_r4 = ctx;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 4, totals_r4.gross));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(totals_r4.discounts ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(totals_r4.hospitalCharge ? 9 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 6, totals_r4.netPayable));
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27)(1, "strong");
    \u0275\u0275text(2, "Note:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", d_r1.case.note);
  }
}
function ChallanPrintComponent_Conditional_16_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.company.billFooter);
  }
}
function ChallanPrintComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 8)(1, "header", 9)(2, "div", 10);
    \u0275\u0275conditionalCreate(3, ChallanPrintComponent_Conditional_16_Conditional_3_Template, 1, 2, "img", 11);
    \u0275\u0275elementStart(4, "div")(5, "h1", 12);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ChallanPrintComponent_Conditional_16_Conditional_7_Template, 2, 1, "p", 13);
    \u0275\u0275conditionalCreate(8, ChallanPrintComponent_Conditional_16_Conditional_8_Template, 4, 3, "p", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 14)(10, "div", 15);
    \u0275\u0275text(11, "DELIVERY CHALLAN");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 16)(13, "span");
    \u0275\u0275text(14, "Challan No:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "strong", 17);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 16)(18, "span");
    \u0275\u0275text(19, "Issue Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 16)(24, "span");
    \u0275\u0275text(25, "Case No:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "strong", 17);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "section", 18)(29, "div", 19)(30, "div", 20);
    \u0275\u0275text(31, "Delivered to (Hospital)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 21);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(34, ChallanPrintComponent_Conditional_16_Conditional_34_Template, 2, 1, "div", 22);
    \u0275\u0275conditionalCreate(35, ChallanPrintComponent_Conditional_16_Conditional_35_Template, 2, 1, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 19)(37, "div", 20);
    \u0275\u0275text(38, "Case & patient details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 22)(40, "strong");
    \u0275\u0275text(41, "Patient:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(42);
    \u0275\u0275conditionalCreate(43, ChallanPrintComponent_Conditional_16_Conditional_43_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 22)(45, "strong");
    \u0275\u0275text(46, "Doctor:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 22)(49, "strong");
    \u0275\u0275text(50, "Procedure Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 22)(54, "strong");
    \u0275\u0275text(55, "Technicians:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "table", 23)(58, "thead")(59, "tr")(60, "th", 24);
    \u0275\u0275text(61, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "th");
    \u0275\u0275text(63, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "th");
    \u0275\u0275text(65, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "th");
    \u0275\u0275text(67, "Lot number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "th", 25);
    \u0275\u0275text(69, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(70, ChallanPrintComponent_Conditional_16_Conditional_70_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "tbody");
    \u0275\u0275repeaterCreate(72, ChallanPrintComponent_Conditional_16_For_73_Template, 13, 7, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(74, ChallanPrintComponent_Conditional_16_Conditional_74_Template, 16, 8, "div", 26);
    \u0275\u0275conditionalCreate(75, ChallanPrintComponent_Conditional_16_Conditional_75_Template, 4, 1, "p", 27);
    \u0275\u0275conditionalCreate(76, ChallanPrintComponent_Conditional_16_Conditional_76_Template, 2, 1, "p", 28);
    \u0275\u0275elementStart(77, "footer", 29)(78, "div", 30)(79, "span");
    \u0275\u0275text(80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "div", 30)(82, "span");
    \u0275\u0275text(83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "div", 30)(85, "span");
    \u0275\u0275text(86);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const d_r1 = ctx;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(d_r1.company.logoUrl ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r1.company.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.address ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.phone || d_r1.company.email ? 8 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(d_r1.docNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 22, d_r1.issueDate));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(d_r1.case.caseNo);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (d_r1.case.hospital == null ? null : d_r1.case.hospital["name"]) || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((d_r1.case.hospital == null ? null : d_r1.case.hospital["address"]) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((d_r1.case.hospital == null ? null : d_r1.case.hospital["phone"]) ? 35 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", d_r1.case.patientName || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.case.patientId ? 43 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (d_r1.case.doctor == null ? null : d_r1.case.doctor["name"]) || "\u2014", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 24, d_r1.case.date), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r4.getTechnicianList(d_r1), " ");
    \u0275\u0275advance(14);
    \u0275\u0275conditional(d_r1.showPrices ? 70 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(d_r1.lines);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = d_r1.showPrices && d_r1.totals) ? 74 : -1, tmp_19_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.case.note ? 75 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.billFooter ? 76 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r1.signatureLabels.preparedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r1.signatureLabels.authorizedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r1.signatureLabels.receivedBy);
  }
}
var ChallanPrintComponent = class _ChallanPrintComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.billingDocumentService = inject(BillingDocumentService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PrinterIcon = Printer;
    this.docId = signal("", ...ngDevMode ? [{ debugName: "docId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doc = signal(null, ...ngDevMode ? [{ debugName: "doc" }] : (
      /* istanbul ignore next */
      []
    ));
    this.showPrices = false;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.docId.set(id);
    if (id) {
      this.loadPrintData(id, this.showPrices);
    }
  }
  onTogglePrices() {
    const id = this.docId();
    if (id) {
      this.loadPrintData(id, this.showPrices);
    }
  }
  loadPrintData(id, showPrices) {
    this.loading.set(true);
    this.billingDocumentService.getPrintData(id, showPrices).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.doc.set(res.data);
        } else {
          this.uiService.error(res.message || "Could not load challan.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load challan.");
      }
    });
  }
  print() {
    window.print();
  }
  goBack() {
    const caseId = this.doc()?.case?._id;
    if (caseId) {
      this.router.navigate(["/sales/cases", caseId]);
    } else {
      this.router.navigate(["/sales/cases"]);
    }
  }
  getTechnicianList(d) {
    const names = (d.case.technicians ?? []).map((t) => t.name).filter(Boolean);
    return names.length ? names.join(", ") : "\u2014";
  }
  static {
    this.\u0275fac = function ChallanPrintComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChallanPrintComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChallanPrintComponent, selectors: [["app-challan-print"]], decls: 17, vars: 7, consts: [[1, "a4-print-page"], [1, "print-toolbar", "no-print"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], [2, "display", "flex", "align-items", "center", "gap", "16px"], [2, "display", "inline-flex", "align-items", "center", "gap", "6px", "font-size", "13px", "cursor", "pointer"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], ["variant", "primary", 3, "clicked", "disabled"], [1, "a4-sheet"], [1, "a4-sheet__header"], [1, "a4-sheet__brand"], [1, "a4-sheet__logo", 3, "src", "alt"], [1, "a4-sheet__company"], [1, "a4-sheet__meta"], [1, "a4-sheet__doc-box"], [1, "a4-sheet__doc-title"], [1, "a4-sheet__doc-row"], [1, "tabular"], [1, "a4-sheet__info-grid"], [1, "a4-sheet__info-block"], [1, "a4-sheet__info-label"], [1, "a4-sheet__info-main"], [1, "a4-sheet__info-sub"], [1, "a4-sheet__table"], [1, "col-idx"], [1, "num"], [1, "a4-sheet__totals-wrap"], [1, "a4-sheet__note"], [1, "a4-sheet__footer-note"], [1, "a4-sheet__signatures"], [1, "a4-sheet__sig-line"], [1, "muted"], [1, "num", "tabular"], [1, "a4-sheet__totals"], [1, "a4-sheet__totals-final"]], template: function ChallanPrintComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function ChallanPrintComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back to case");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4)(7, "label", 5)(8, "input", 6);
        \u0275\u0275twoWayListener("ngModelChange", function ChallanPrintComponent_Template_input_ngModelChange_8_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showPrices, $event) || (ctx.showPrices = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function ChallanPrintComponent_Template_input_ngModelChange_8_listener() {
          return ctx.onTogglePrices();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "Include prices");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "app-button", 7);
        \u0275\u0275listener("clicked", function ChallanPrintComponent_Template_app_button_clicked_11_listener() {
          return ctx.print();
        });
        \u0275\u0275element(12, "lucide-icon", 3);
        \u0275\u0275elementStart(13, "span");
        \u0275\u0275text(14, "Print A4 challan");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275conditionalCreate(15, ChallanPrintComponent_Conditional_15_Template, 2, 0, "div", 8)(16, ChallanPrintComponent_Conditional_16_Template, 87, 26, "article", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_6_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.showPrices);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.doc());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PrinterIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 15 : (tmp_6_0 = ctx.doc()) ? 16 : -1, tmp_6_0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.a4-print-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  align-items: center;\n}\n.print-toolbar[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 210mm;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.a4-sheet[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 210mm;\n  min-height: 270mm;\n  background: #ffffff;\n  color: #000000;\n  border: 1px solid #d1d5db;\n  padding: 14mm;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  font-size: 13px;\n  line-height: 1.45;\n}\n.a4-sheet__header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 16px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid #000000;\n}\n.a4-sheet__brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.a4-sheet__logo[_ngcontent-%COMP%] {\n  max-width: 64px;\n  max-height: 64px;\n  object-fit: contain;\n  filter: grayscale(100%);\n}\n.a4-sheet__company[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: #000000;\n}\n.a4-sheet__meta[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: #111111;\n}\n.a4-sheet__doc-box[_ngcontent-%COMP%] {\n  text-align: right;\n  min-width: 180px;\n}\n.a4-sheet__doc-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  margin-bottom: 4px;\n}\n.a4-sheet__doc-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  font-size: 12px;\n}\n.a4-sheet__info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  padding: 10px 12px;\n  border: 1px solid #000000;\n}\n.a4-sheet__info-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n}\n.a4-sheet__info-main[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin-bottom: 2px;\n}\n.a4-sheet__info-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.a4-sheet__table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12.5px;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.a4-sheet__table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border: 1px solid #000000;\n  padding: 6px 8px;\n  text-align: left;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  font-weight: 700;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   .col-idx[_ngcontent-%COMP%] {\n  width: 34px;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #4b5563;\n  font-size: 11px;\n}\n.a4-sheet__totals-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.a4-sheet__totals[_ngcontent-%COMP%] {\n  width: 280px;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.a4-sheet__totals[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-bottom: 1px solid #d1d5db;\n}\n.a4-sheet__totals[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.a4-sheet__totals-final[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-top: 2px solid #000000;\n  border-bottom: 2px solid #000000;\n  font-weight: 700;\n  font-size: 14px;\n}\n.a4-sheet__note[_ngcontent-%COMP%], \n.a4-sheet__footer-note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n}\n.a4-sheet__signatures[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 36px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 24px;\n}\n.a4-sheet__sig-line[_ngcontent-%COMP%] {\n  border-top: 1px solid #000000;\n  padding-top: 6px;\n  text-align: center;\n  font-size: 12px;\n  font-weight: 600;\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=invoice-print.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChallanPrintComponent, [{
    type: Component,
    args: [{ selector: "app-challan-print", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      ButtonComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="a4-print-page">
  <div class="print-toolbar no-print">
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back to case</span>
    </app-button>
    <div style="display: flex; align-items: center; gap: 16px;">
      <label style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; cursor: pointer;">
        <input
          type="checkbox"
          [(ngModel)]="showPrices"
          (ngModelChange)="onTogglePrices()"
        />
        <span>Include prices</span>
      </label>
      <app-button variant="primary" [disabled]="!doc()" (clicked)="print()">
        <lucide-icon [img]="PrinterIcon" [size]="16" />
        <span>Print A4 challan</span>
      </app-button>
    </div>
  </div>

  @if (loading()) {
    <div class="a4-sheet">Loading delivery challan...</div>
  } @else if (doc(); as d) {
    <article class="a4-sheet">
      <header class="a4-sheet__header">
        <div class="a4-sheet__brand">
          @if (d.company.logoUrl) {
            <img
              [src]="d.company.logoUrl"
              [alt]="d.company.name"
              class="a4-sheet__logo"
            />
          }
          <div>
            <h1 class="a4-sheet__company">{{ d.company.name }}</h1>
            @if (d.company.address) {
              <p class="a4-sheet__meta">{{ d.company.address }}</p>
            }
            @if (d.company.phone || d.company.email) {
              <p class="a4-sheet__meta">
                {{ d.company.phone }}
                @if (d.company.phone && d.company.email) { \xB7 }
                {{ d.company.email }}
              </p>
            }
          </div>
        </div>
        <div class="a4-sheet__doc-box">
          <div class="a4-sheet__doc-title">DELIVERY CHALLAN</div>
          <div class="a4-sheet__doc-row">
            <span>Challan No:</span>
            <strong class="tabular">{{ d.docNo }}</strong>
          </div>
          <div class="a4-sheet__doc-row">
            <span>Issue Date:</span>
            <span>{{ d.issueDate | dateDmy }}</span>
          </div>
          <div class="a4-sheet__doc-row">
            <span>Case No:</span>
            <strong class="tabular">{{ d.case.caseNo }}</strong>
          </div>
        </div>
      </header>

      <section class="a4-sheet__info-grid">
        <div class="a4-sheet__info-block">
          <div class="a4-sheet__info-label">Delivered to (Hospital)</div>
          <div class="a4-sheet__info-main">
            {{ d.case.hospital?.['name'] || '\u2014' }}
          </div>
          @if (d.case.hospital?.['address']) {
            <div class="a4-sheet__info-sub">{{ d.case.hospital?.['address'] }}</div>
          }
          @if (d.case.hospital?.['phone']) {
            <div class="a4-sheet__info-sub">{{ d.case.hospital?.['phone'] }}</div>
          }
        </div>

        <div class="a4-sheet__info-block">
          <div class="a4-sheet__info-label">Case &amp; patient details</div>
          <div class="a4-sheet__info-sub">
            <strong>Patient:</strong> {{ d.case.patientName || '\u2014' }}
            @if (d.case.patientId) {
              ({{ d.case.patientId }})
            }
          </div>
          <div class="a4-sheet__info-sub">
            <strong>Doctor:</strong> {{ d.case.doctor?.['name'] || '\u2014' }}
          </div>
          <div class="a4-sheet__info-sub">
            <strong>Procedure Date:</strong> {{ d.case.date | dateDmy }}
          </div>
          <div class="a4-sheet__info-sub">
            <strong>Technicians:</strong> {{ getTechnicianList(d) }}
          </div>
        </div>
      </section>

      <table class="a4-sheet__table">
        <thead>
          <tr>
            <th class="col-idx">#</th>
            <th>Product</th>
            <th>Size</th>
            <th>Lot number</th>
            <th class="num">Qty</th>
            @if (d.showPrices) {
              <th class="num">Unit price</th>
              <th class="num">Amount</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (line of d.lines; track $index) {
            <tr>
              <td class="tabular">{{ $index + 1 }}</td>
              <td>
                {{ line.product?.name || '\u2014' }}
                @if (line.product?.code) {
                  <span class="muted">({{ line.product?.code }})</span>
                }
              </td>
              <td>{{ line.sizeLabel || line.variant?.sizeLabel || '\u2014' }}</td>
              <td class="tabular">{{ line.lotNumber || '\u2014' }}</td>
              <td class="num tabular">{{ line.quantity }}</td>
              @if (d.showPrices) {
                <td class="num tabular">{{ (line.unitPrice ?? 0) | taka }}</td>
                <td class="num tabular">{{ (line.lineTotal ?? 0) | taka }}</td>
              }
            </tr>
          }
        </tbody>
      </table>

      @if (d.showPrices && d.totals; as totals) {
        <div class="a4-sheet__totals-wrap">
          <table class="a4-sheet__totals">
            <tr>
              <td>Gross amount</td>
              <td class="num tabular">{{ totals.gross | taka }}</td>
            </tr>
            @if (totals.discounts) {
              <tr>
                <td>Discounts &amp; less</td>
                <td class="num tabular">-{{ totals.discounts | taka }}</td>
              </tr>
            }
            @if (totals.hospitalCharge) {
              <tr>
                <td>Hospital / OT charge</td>
                <td class="num tabular">-{{ totals.hospitalCharge | taka }}</td>
              </tr>
            }
            <tr class="a4-sheet__totals-final">
              <td>Net payable</td>
              <td class="num tabular">{{ totals.netPayable | taka }}</td>
            </tr>
          </table>
        </div>
      }

      @if (d.case.note) {
        <p class="a4-sheet__note"><strong>Note:</strong> {{ d.case.note }}</p>
      }

      @if (d.company.billFooter) {
        <p class="a4-sheet__footer-note">{{ d.company.billFooter }}</p>
      }

      <footer class="a4-sheet__signatures">
        <div class="a4-sheet__sig-line">
          <span>{{ d.signatureLabels.preparedBy }}</span>
        </div>
        <div class="a4-sheet__sig-line">
          <span>{{ d.signatureLabels.authorizedBy }}</span>
        </div>
        <div class="a4-sheet__sig-line">
          <span>{{ d.signatureLabels.receivedBy }}</span>
        </div>
      </footer>
    </article>
  }
</div>
`, styles: ["/* src/app/pages/billing/invoice-print/invoice-print.component.scss */\n.a4-print-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  align-items: center;\n}\n.print-toolbar {\n  width: 100%;\n  max-width: 210mm;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.a4-sheet {\n  width: 100%;\n  max-width: 210mm;\n  min-height: 270mm;\n  background: #ffffff;\n  color: #000000;\n  border: 1px solid #d1d5db;\n  padding: 14mm;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  font-size: 13px;\n  line-height: 1.45;\n}\n.a4-sheet__header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 16px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid #000000;\n}\n.a4-sheet__brand {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.a4-sheet__logo {\n  max-width: 64px;\n  max-height: 64px;\n  object-fit: contain;\n  filter: grayscale(100%);\n}\n.a4-sheet__company {\n  margin: 0 0 4px 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: #000000;\n}\n.a4-sheet__meta {\n  margin: 0;\n  font-size: 12px;\n  color: #111111;\n}\n.a4-sheet__doc-box {\n  text-align: right;\n  min-width: 180px;\n}\n.a4-sheet__doc-title {\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  margin-bottom: 4px;\n}\n.a4-sheet__doc-row {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  font-size: 12px;\n}\n.a4-sheet__info-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  padding: 10px 12px;\n  border: 1px solid #000000;\n}\n.a4-sheet__info-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n}\n.a4-sheet__info-main {\n  font-size: 14px;\n  font-weight: 600;\n  margin-bottom: 2px;\n}\n.a4-sheet__info-sub {\n  font-size: 12px;\n}\n.a4-sheet__table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12.5px;\n}\n.a4-sheet__table th,\n.a4-sheet__table td {\n  border: 1px solid #000000;\n  padding: 6px 8px;\n  text-align: left;\n}\n.a4-sheet__table th {\n  background: #f3f4f6;\n  font-weight: 700;\n}\n.a4-sheet__table .col-idx {\n  width: 34px;\n}\n.a4-sheet__table .num {\n  text-align: right;\n}\n.muted {\n  color: #4b5563;\n  font-size: 11px;\n}\n.a4-sheet__totals-wrap {\n  display: flex;\n  justify-content: flex-end;\n}\n.a4-sheet__totals {\n  width: 280px;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.a4-sheet__totals td {\n  padding: 4px 8px;\n  border-bottom: 1px solid #d1d5db;\n}\n.a4-sheet__totals .num {\n  text-align: right;\n}\n.a4-sheet__totals-final td {\n  border-top: 2px solid #000000;\n  border-bottom: 2px solid #000000;\n  font-weight: 700;\n  font-size: 14px;\n}\n.a4-sheet__note,\n.a4-sheet__footer-note {\n  margin: 0;\n  font-size: 12px;\n}\n.a4-sheet__signatures {\n  margin-top: auto;\n  padding-top: 36px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 24px;\n}\n.a4-sheet__sig-line {\n  border-top: 1px solid #000000;\n  padding-top: 6px;\n  text-align: center;\n  font-size: 12px;\n  font-weight: 600;\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=invoice-print.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChallanPrintComponent, { className: "ChallanPrintComponent", filePath: "src/app/pages/billing/challan-print/challan-print.component.ts", lineNumber: 36 });
})();
export {
  ChallanPrintComponent
};
//# sourceMappingURL=chunk-OVZDKI72.js.map
