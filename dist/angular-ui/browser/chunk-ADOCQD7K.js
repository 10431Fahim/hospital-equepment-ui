import {
  QuotationService
} from "./chunk-HGLYQGIW.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import "./chunk-XHAS3GEB.js";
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
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/quotation/quotation-print/quotation-print.component.ts
function QuotationPrintComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1, "Loading quotation...");
    \u0275\u0275elementEnd();
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 8);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", d_r1.company.logoUrl, \u0275\u0275sanitizeUrl)("alt", d_r1.company.name);
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.company.address);
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, QuotationPrintComponent_Conditional_11_Conditional_8_Conditional_2_Template, 1, 0);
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
function QuotationPrintComponent_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span");
    \u0275\u0275text(2, "Valid Until:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "dateDmy");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, d_r1.validUntil));
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.hospital == null ? null : d_r1.hospital["address"]);
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1.hospital == null ? null : d_r1.hospital["phone"]);
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" (", d_r1.patientId, ") ");
  }
}
function QuotationPrintComponent_Conditional_11_For_61_Conditional_5_Template(rf, ctx) {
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
function QuotationPrintComponent_Conditional_11_For_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, QuotationPrintComponent_Conditional_11_For_61_Conditional_5_Template, 2, 1, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 26);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 26);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 26);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r2 = ctx.$implicit;
    const $index_r3 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate($index_r3 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (line_r2.product == null ? null : line_r2.product.name) || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((line_r2.product == null ? null : line_r2.product.code) ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r2.sizeLabel || (line_r2.variant == null ? null : line_r2.variant.sizeLabel) || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r2.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 7, line_r2.unitPrice));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 9, line_r2.lineTotal));
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_70_Template(rf, ctx) {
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
    \u0275\u0275textInterpolate1(" ", d_r1.note);
  }
}
function QuotationPrintComponent_Conditional_11_Conditional_71_Template(rf, ctx) {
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
function QuotationPrintComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 5)(1, "header", 6)(2, "div", 7);
    \u0275\u0275conditionalCreate(3, QuotationPrintComponent_Conditional_11_Conditional_3_Template, 1, 2, "img", 8);
    \u0275\u0275elementStart(4, "div")(5, "h1", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, QuotationPrintComponent_Conditional_11_Conditional_7_Template, 2, 1, "p", 10);
    \u0275\u0275conditionalCreate(8, QuotationPrintComponent_Conditional_11_Conditional_8_Template, 4, 3, "p", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 11)(10, "div", 12);
    \u0275\u0275text(11, "QUOTATION");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 13)(13, "span");
    \u0275\u0275text(14, "Quotation No:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "strong", 14);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 13)(18, "span");
    \u0275\u0275text(19, "Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(23, QuotationPrintComponent_Conditional_11_Conditional_23_Template, 6, 3, "div", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "section", 15)(25, "div", 16)(26, "div", 17);
    \u0275\u0275text(27, "Quoted to (Hospital)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 18);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(30, QuotationPrintComponent_Conditional_11_Conditional_30_Template, 2, 1, "div", 19);
    \u0275\u0275conditionalCreate(31, QuotationPrintComponent_Conditional_11_Conditional_31_Template, 2, 1, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 16)(33, "div", 17);
    \u0275\u0275text(34, "Reference details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 19)(36, "strong");
    \u0275\u0275text(37, "Patient:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(38);
    \u0275\u0275conditionalCreate(39, QuotationPrintComponent_Conditional_11_Conditional_39_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 19)(41, "strong");
    \u0275\u0275text(42, "Doctor:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "table", 20)(45, "thead")(46, "tr")(47, "th", 21);
    \u0275\u0275text(48, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "th");
    \u0275\u0275text(50, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "th");
    \u0275\u0275text(52, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "th", 22);
    \u0275\u0275text(54, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "th", 22);
    \u0275\u0275text(56, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "th", 22);
    \u0275\u0275text(58, "Amount");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "tbody");
    \u0275\u0275repeaterCreate(60, QuotationPrintComponent_Conditional_11_For_61_Template, 16, 11, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 23)(63, "table", 24)(64, "tr", 25)(65, "td");
    \u0275\u0275text(66, "Total quoted amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "td", 26);
    \u0275\u0275text(68);
    \u0275\u0275pipe(69, "taka");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(70, QuotationPrintComponent_Conditional_11_Conditional_70_Template, 4, 1, "p", 27);
    \u0275\u0275conditionalCreate(71, QuotationPrintComponent_Conditional_11_Conditional_71_Template, 2, 1, "p", 28);
    \u0275\u0275elementStart(72, "footer", 29)(73, "div", 30)(74, "span");
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(76, "div", 30)(77, "span");
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 30)(80, "span");
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const d_r1 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275conditional(d_r1.company.logoUrl ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r1.company.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.address ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.phone || d_r1.company.email ? 8 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(d_r1.quotationNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 19, d_r1.date));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r1.validUntil ? 23 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (d_r1.hospital == null ? null : d_r1.hospital["name"]) || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((d_r1.hospital == null ? null : d_r1.hospital["address"]) ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((d_r1.hospital == null ? null : d_r1.hospital["phone"]) ? 31 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", d_r1.patientName || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.patientId ? 39 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (d_r1.doctor == null ? null : d_r1.doctor["name"]) || "\u2014", " ");
    \u0275\u0275advance(17);
    \u0275\u0275repeater(d_r1.lines);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(69, 21, d_r1.totalAmount));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r1.note ? 70 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r1.company.billFooter ? 71 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r1.signatureLabels.preparedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r1.signatureLabels.authorizedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r1.signatureLabels.receivedBy);
  }
}
var QuotationPrintComponent = class _QuotationPrintComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.quotationService = inject(QuotationService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PrinterIcon = Printer;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doc = signal(null, ...ngDevMode ? [{ debugName: "doc" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    if (id) {
      this.loading.set(true);
      this.quotationService.getPrintData(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.doc.set(res.data);
          } else {
            this.uiService.error(res.message || "Could not load quotation.");
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error("Could not load quotation.");
        }
      });
    }
  }
  print() {
    window.print();
  }
  goBack() {
    this.router.navigate(["/sales/quotations"]);
  }
  static {
    this.\u0275fac = function QuotationPrintComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuotationPrintComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuotationPrintComponent, selectors: [["app-quotation-print"]], decls: 12, vars: 6, consts: [[1, "a4-print-page"], [1, "print-toolbar", "no-print"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], ["variant", "primary", 3, "clicked", "disabled"], [1, "a4-sheet"], [1, "a4-sheet__header"], [1, "a4-sheet__brand"], [1, "a4-sheet__logo", 3, "src", "alt"], [1, "a4-sheet__company"], [1, "a4-sheet__meta"], [1, "a4-sheet__doc-box"], [1, "a4-sheet__doc-title"], [1, "a4-sheet__doc-row"], [1, "tabular"], [1, "a4-sheet__info-grid"], [1, "a4-sheet__info-block"], [1, "a4-sheet__info-label"], [1, "a4-sheet__info-main"], [1, "a4-sheet__info-sub"], [1, "a4-sheet__table"], [1, "col-idx"], [1, "num"], [1, "a4-sheet__totals-wrap"], [1, "a4-sheet__totals"], [1, "a4-sheet__totals-final"], [1, "num", "tabular"], [1, "a4-sheet__note"], [1, "a4-sheet__footer-note"], [1, "a4-sheet__signatures"], [1, "a4-sheet__sig-line"], [1, "muted"]], template: function QuotationPrintComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function QuotationPrintComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back to quotations");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-button", 4);
        \u0275\u0275listener("clicked", function QuotationPrintComponent_Template_app_button_clicked_6_listener() {
          return ctx.print();
        });
        \u0275\u0275element(7, "lucide-icon", 3);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Print A4 quotation");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(10, QuotationPrintComponent_Conditional_10_Template, 2, 0, "div", 5)(11, QuotationPrintComponent_Conditional_11_Template, 82, 23, "article", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.doc());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PrinterIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 10 : (tmp_5_0 = ctx.doc()) ? 11 : -1, tmp_5_0);
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.a4-print-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  align-items: center;\n}\n.print-toolbar[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 210mm;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.a4-sheet[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 210mm;\n  min-height: 270mm;\n  background: #ffffff;\n  color: #000000;\n  border: 1px solid #d1d5db;\n  padding: 14mm;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  font-size: 13px;\n  line-height: 1.45;\n}\n.a4-sheet__header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 16px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid #000000;\n}\n.a4-sheet__brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.a4-sheet__logo[_ngcontent-%COMP%] {\n  max-width: 64px;\n  max-height: 64px;\n  object-fit: contain;\n  filter: grayscale(100%);\n}\n.a4-sheet__company[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: #000000;\n}\n.a4-sheet__meta[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: #111111;\n}\n.a4-sheet__doc-box[_ngcontent-%COMP%] {\n  text-align: right;\n  min-width: 180px;\n}\n.a4-sheet__doc-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  margin-bottom: 4px;\n}\n.a4-sheet__doc-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  font-size: 12px;\n}\n.a4-sheet__info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  padding: 10px 12px;\n  border: 1px solid #000000;\n}\n.a4-sheet__info-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n}\n.a4-sheet__info-main[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin-bottom: 2px;\n}\n.a4-sheet__info-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.a4-sheet__table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12.5px;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.a4-sheet__table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border: 1px solid #000000;\n  padding: 6px 8px;\n  text-align: left;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  font-weight: 700;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   .col-idx[_ngcontent-%COMP%] {\n  width: 34px;\n}\n.a4-sheet__table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #4b5563;\n  font-size: 11px;\n}\n.a4-sheet__totals-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.a4-sheet__totals[_ngcontent-%COMP%] {\n  width: 280px;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.a4-sheet__totals[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-bottom: 1px solid #d1d5db;\n}\n.a4-sheet__totals[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.a4-sheet__totals-final[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-top: 2px solid #000000;\n  border-bottom: 2px solid #000000;\n  font-weight: 700;\n  font-size: 14px;\n}\n.a4-sheet__note[_ngcontent-%COMP%], \n.a4-sheet__footer-note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n}\n.a4-sheet__signatures[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 36px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 24px;\n}\n.a4-sheet__sig-line[_ngcontent-%COMP%] {\n  border-top: 1px solid #000000;\n  padding-top: 6px;\n  text-align: center;\n  font-size: 12px;\n  font-weight: 600;\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=invoice-print.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuotationPrintComponent, [{
    type: Component,
    args: [{ selector: "app-quotation-print", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      ButtonComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="a4-print-page">
  <div class="print-toolbar no-print">
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back to quotations</span>
    </app-button>
    <app-button variant="primary" [disabled]="!doc()" (clicked)="print()">
      <lucide-icon [img]="PrinterIcon" [size]="16" />
      <span>Print A4 quotation</span>
    </app-button>
  </div>

  @if (loading()) {
    <div class="a4-sheet">Loading quotation...</div>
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
          <div class="a4-sheet__doc-title">QUOTATION</div>
          <div class="a4-sheet__doc-row">
            <span>Quotation No:</span>
            <strong class="tabular">{{ d.quotationNo }}</strong>
          </div>
          <div class="a4-sheet__doc-row">
            <span>Date:</span>
            <span>{{ d.date | dateDmy }}</span>
          </div>
          @if (d.validUntil) {
            <div class="a4-sheet__doc-row">
              <span>Valid Until:</span>
              <span>{{ d.validUntil | dateDmy }}</span>
            </div>
          }
        </div>
      </header>

      <section class="a4-sheet__info-grid">
        <div class="a4-sheet__info-block">
          <div class="a4-sheet__info-label">Quoted to (Hospital)</div>
          <div class="a4-sheet__info-main">
            {{ d.hospital?.['name'] || '\u2014' }}
          </div>
          @if (d.hospital?.['address']) {
            <div class="a4-sheet__info-sub">{{ d.hospital?.['address'] }}</div>
          }
          @if (d.hospital?.['phone']) {
            <div class="a4-sheet__info-sub">{{ d.hospital?.['phone'] }}</div>
          }
        </div>

        <div class="a4-sheet__info-block">
          <div class="a4-sheet__info-label">Reference details</div>
          <div class="a4-sheet__info-sub">
            <strong>Patient:</strong> {{ d.patientName || '\u2014' }}
            @if (d.patientId) {
              ({{ d.patientId }})
            }
          </div>
          <div class="a4-sheet__info-sub">
            <strong>Doctor:</strong> {{ d.doctor?.['name'] || '\u2014' }}
          </div>
        </div>
      </section>

      <table class="a4-sheet__table">
        <thead>
          <tr>
            <th class="col-idx">#</th>
            <th>Product</th>
            <th>Size</th>
            <th class="num">Qty</th>
            <th class="num">Unit price</th>
            <th class="num">Amount</th>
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
              <td class="num tabular">{{ line.quantity }}</td>
              <td class="num tabular">{{ line.unitPrice | taka }}</td>
              <td class="num tabular">{{ line.lineTotal | taka }}</td>
            </tr>
          }
        </tbody>
      </table>

      <div class="a4-sheet__totals-wrap">
        <table class="a4-sheet__totals">
          <tr class="a4-sheet__totals-final">
            <td>Total quoted amount</td>
            <td class="num tabular">{{ d.totalAmount | taka }}</td>
          </tr>
        </table>
      </div>

      @if (d.note) {
        <p class="a4-sheet__note"><strong>Note:</strong> {{ d.note }}</p>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuotationPrintComponent, { className: "QuotationPrintComponent", filePath: "src/app/pages/quotation/quotation-print/quotation-print.component.ts", lineNumber: 34 });
})();
export {
  QuotationPrintComponent
};
//# sourceMappingURL=chunk-ADOCQD7K.js.map
