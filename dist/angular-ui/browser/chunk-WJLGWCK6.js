import {
  LedgerService
} from "./chunk-2YKYEEKB.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  TechnicianService
} from "./chunk-VTZFBQY4.js";
import {
  DoctorService
} from "./chunk-23AERSVM.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
  BadgeComponent,
  DataTableComponent,
  DateInputComponent,
  FormsModule,
  NgControlStatus,
  NgModel,
  SelectComponent,
  TabsComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  Clock,
  ExternalLink,
  LucideAngularComponent,
  LucideAngularModule,
  Printer
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
  ButtonComponent,
  CommonModule,
  Router,
  RouterLink,
  TitleCasePipe
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/interfaces/common/ledger.interface.ts
var LEDGER_PARTY_TYPES = [
  "hospital",
  "supplier",
  "doctor",
  "technician"
];

// src/app/pages/ledger/party-ledger/party-ledger.component.ts
var _c0 = ["typeTpl"];
var _c1 = ["refTpl"];
var _c2 = ["debitTpl"];
var _c3 = ["creditTpl"];
var _c4 = ["runningTpl"];
var _c5 = () => [];
var _forTrack0 = ($index, $item) => $item.referenceNo + $item.date;
function PartyLedgerComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 23);
    \u0275\u0275listener("clicked", function PartyLedgerComponent_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.printStatement());
    });
    \u0275\u0275element(1, "lucide-icon", 8);
    \u0275\u0275text(2, " Print statement ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.PrinterIcon)("size", 16);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 34);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 37);
    \u0275\u0275text(1);
    \u0275\u0275element(2, "lucide-icon", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.referenceNo || "View document", " ");
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.ExternalLinkIcon)("size", 12);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.referenceNo || "\u2014");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Dr ", \u0275\u0275pipeBind1(2, 1, row_r4.debit));
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Cr ", \u0275\u0275pipeBind1(2, 1, row_r4.credit), " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.description);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 35)(1, "div", 36)(2, "div");
    \u0275\u0275conditionalCreate(3, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_3_Template, 3, 4, "a", 37)(4, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_4_Template, 2, 1, "div", 38);
    \u0275\u0275elementStart(5, "div", 39);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 40);
    \u0275\u0275conditionalCreate(9, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_9_Template, 3, 3, "div", 41);
    \u0275\u0275conditionalCreate(10, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_10_Template, 3, 3, "div", 42);
    \u0275\u0275elementStart(11, "div", 43);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 44)(15, "app-badge", 45);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Conditional_17_Template, 2, 1, "div", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const row_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.getDocumentRoute(row_r4)) ? 3 : 4, tmp_19_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 8, row_r4.date));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r4.debit > 0 ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.credit > 0 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Bal: ", \u0275\u0275pipeBind1(13, 10, row_r4.runningBalance), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", ctx_r2.getEntryTypeTone(row_r4.entryType));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getEntryTypeLabel(row_r4.entryType), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.description ? 17 : -1);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_For_1_Template, 18, 12, "article", 35, _forTrack0);
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(stmt_r5.entries);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26)(2, "span", 27);
    \u0275\u0275text(3, "Opening balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 28);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 26)(8, "span", 27);
    \u0275\u0275text(9, "Total debit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 28);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 26)(14, "span", 27);
    \u0275\u0275text(15, "Total credit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 29);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 30)(20, "span", 27);
    \u0275\u0275text(21, "Closing balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 28);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 31);
    \u0275\u0275element(26, "app-data-table", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 33);
    \u0275\u0275conditionalCreate(28, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_28_Template, 1, 0, "app-empty-state", 34)(29, PartyLedgerComponent_Conditional_24_Conditional_0_Conditional_29_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, stmt_r5.openingBalance));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 10, stmt_r5.totals.totalDebit));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 12, stmt_r5.totals.totalCredit), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 14, stmt_r5.closingBalance));
    \u0275\u0275advance(3);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", stmt_r5.entries)("loading", ctx_r2.loading());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.loading() && stmt_r5.entries.length === 0 ? 28 : 29);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 49);
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.logoUrl, \u0275\u0275sanitizeUrl)("alt", (stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.name) || "Company logo");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.address);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " \xB7 ");
    \u0275\u0275elementEnd();
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_8_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.phone, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.phone) && (stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.email) ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.email, " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " \xB7 ");
    \u0275\u0275elementEnd();
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_22_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", stmt_r5.party.phone, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(stmt_r5.party.phone && stmt_r5.party.address ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", stmt_r5.party.address, " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "dateDmy");
    \u0275\u0275pipe(2, "dateDmy");
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate2(" ", stmt_r5.period.from ? \u0275\u0275pipeBind1(1, 2, stmt_r5.period.from) : "Start", " \u2014 ", stmt_r5.period.to ? \u0275\u0275pipeBind1(2, 4, stmt_r5.period.to) : "Present", " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " All dates ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 69);
    \u0275\u0275text(2, " No entries in this period. ");
    \u0275\u0275elementEnd()();
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r6.referenceNo || "View", " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r6.referenceNo || "\u2014", " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275conditionalCreate(7, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_For_1_Conditional_7_Template, 2, 2, "a", 37)(8, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_For_1_Conditional_8_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 64);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 64);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 70);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_21_0;
    const row_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, row_r6.date));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getEntryTypeLabel(row_r6.entryType));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_21_0 = ctx_r2.getDocumentRoute(row_r6)) ? 7 : 8, tmp_21_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r6.description || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r6.debit > 0 ? \u0275\u0275pipeBind1(13, 9, row_r6.debit) : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r6.credit > 0 ? \u0275\u0275pipeBind1(16, 11, row_r6.credit) : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 13, row_r6.runningBalance), " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_For_1_Template, 20, 15, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(stmt_r5.entries);
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "footer", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.billFooter, " ");
  }
}
function PartyLedgerComponent_Conditional_24_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 24)(1, "header", 47)(2, "div", 48);
    \u0275\u0275conditionalCreate(3, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_3_Template, 1, 2, "img", 49);
    \u0275\u0275elementStart(4, "div")(5, "h2", 50);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_7_Template, 2, 1, "p", 51);
    \u0275\u0275conditionalCreate(8, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_8_Template, 4, 3, "p", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 52)(10, "h3", 53);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 51);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "dateDmy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 54)(16, "div")(17, "div", 55);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 56);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_22_Template, 4, 3, "div", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 58)(24, "div", 55);
    \u0275\u0275text(25, "Statement period");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 56);
    \u0275\u0275conditionalCreate(27, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_27_Template, 3, 6)(28, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_28_Template, 1, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 59)(30, "div", 60)(31, "span");
    \u0275\u0275text(32, "Opening balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "strong");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 60)(37, "span");
    \u0275\u0275text(38, "Total debit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "strong");
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 60)(43, "span");
    \u0275\u0275text(44, "Total credit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "strong");
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 61)(49, "span");
    \u0275\u0275text(50, "Closing balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "strong");
    \u0275\u0275text(52);
    \u0275\u0275pipe(53, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "div", 62)(55, "table", 63)(56, "thead")(57, "tr")(58, "th");
    \u0275\u0275text(59, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "th");
    \u0275\u0275text(61, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "th");
    \u0275\u0275text(63, "Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "th");
    \u0275\u0275text(65, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "th", 64);
    \u0275\u0275text(67, "Debit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "th", 64);
    \u0275\u0275text(69, "Credit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "th", 64);
    \u0275\u0275text(71, "Balance");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(72, "tbody")(73, "tr", 65)(74, "td", 66);
    \u0275\u0275text(75, "Opening balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "td", 64);
    \u0275\u0275text(77);
    \u0275\u0275pipe(78, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(79, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_79_Template, 3, 0, "tr")(80, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_80_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "tfoot")(82, "tr")(83, "td", 67);
    \u0275\u0275text(84);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "td", 64);
    \u0275\u0275text(86);
    \u0275\u0275pipe(87, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "td", 64);
    \u0275\u0275text(89);
    \u0275\u0275pipe(90, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "td", 64);
    \u0275\u0275text(92);
    \u0275\u0275pipe(93, "taka");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275conditionalCreate(94, PartyLedgerComponent_Conditional_24_Conditional_1_Conditional_94_Template, 2, 1, "footer", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.logoUrl) ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.name) || "Company Statement", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.address) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.phone) || (stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.email) ? 8 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(stmt_r5.statementTitle || "Party Statement");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Generated: ", \u0275\u0275pipeBind1(14, 21, stmt_r5.generatedAt), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Party (", \u0275\u0275pipeBind1(19, 23, stmt_r5.party.type), ")");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(stmt_r5.party.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(stmt_r5.party.phone || stmt_r5.party.address ? 22 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(stmt_r5.period.from || stmt_r5.period.to ? 27 : 28);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 25, stmt_r5.openingBalance));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 27, stmt_r5.totals.totalDebit));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 29, stmt_r5.totals.totalCredit));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(53, 31, stmt_r5.closingBalance));
    \u0275\u0275advance(25);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(78, 33, stmt_r5.openingBalance));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(stmt_r5.entries.length === 0 ? 79 : 80);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Totals (", stmt_r5.totals.entryCount, " entries)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(87, 35, stmt_r5.totals.totalDebit));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(90, 37, stmt_r5.totals.totalCredit));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(93, 39, stmt_r5.closingBalance));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((stmt_r5.companyProfile == null ? null : stmt_r5.companyProfile.billFooter) ? 94 : -1);
  }
}
function PartyLedgerComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PartyLedgerComponent_Conditional_24_Conditional_0_Template, 30, 16)(1, PartyLedgerComponent_Conditional_24_Conditional_1_Template, 95, 41, "article", 24);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.activeView === "ledger" ? 0 : 1);
  }
}
function PartyLedgerComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-data-table", 21);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", ctx_r2.columns)("rows", \u0275\u0275pureFunction0(3, _c5))("loading", true);
  }
}
function PartyLedgerComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 22);
  }
}
function PartyLedgerComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r2.getEntryTypeTone(row_r7.entryType));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getEntryTypeLabel(row_r7.entryType), " ");
  }
}
function PartyLedgerComponent_ng_template_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 37)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "lucide-icon", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r8.referenceNo || "Open");
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.ExternalLinkIcon)("size", 12);
  }
}
function PartyLedgerComponent_ng_template_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r8.referenceNo || "\u2014");
  }
}
function PartyLedgerComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PartyLedgerComponent_ng_template_29_Conditional_0_Template, 4, 4, "a", 37)(1, PartyLedgerComponent_ng_template_29_Conditional_1_Template, 2, 1, "span", 71);
  }
  if (rf & 2) {
    let tmp_7_0;
    const row_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_7_0 = ctx_r2.getDocumentRoute(row_r8)) ? 0 : 1, tmp_7_0);
  }
}
function PartyLedgerComponent_ng_template_31_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatTakaValue(row_r9.debit));
  }
}
function PartyLedgerComponent_ng_template_31_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function PartyLedgerComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PartyLedgerComponent_ng_template_31_Conditional_0_Template, 2, 1, "span", 72)(1, PartyLedgerComponent_ng_template_31_Conditional_1_Template, 2, 0, "span", 71);
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    \u0275\u0275conditional(row_r9.debit > 0 ? 0 : 1);
  }
}
function PartyLedgerComponent_ng_template_33_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatTakaValue(row_r10.credit));
  }
}
function PartyLedgerComponent_ng_template_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function PartyLedgerComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PartyLedgerComponent_ng_template_33_Conditional_0_Template, 2, 1, "span", 73)(1, PartyLedgerComponent_ng_template_33_Conditional_1_Template, 2, 0, "span", 71);
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275conditional(row_r10.credit > 0 ? 0 : 1);
  }
}
function PartyLedgerComponent_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatTakaValue(row_r11.runningBalance));
  }
}
var PARTY_TYPE_OPTIONS = [
  { label: "Hospital", value: "hospital" },
  { label: "Supplier", value: "supplier" },
  { label: "Doctor", value: "doctor" },
  { label: "Technician", value: "technician" }
];
var ENTRY_TYPE_LABELS = {
  case: "Sales case",
  "credit-note": "Credit note",
  collection: "Collection",
  "purchase-receipt": "Purchase receipt",
  "purchase-return": "Purchase return",
  payment: "Payment",
  "case-pay": "Case pay"
};
var ENTRY_TYPE_TONES = {
  case: "accent",
  "credit-note": "warning",
  collection: "positive",
  "purchase-receipt": "accent",
  "purchase-return": "warning",
  payment: "positive",
  "case-pay": "neutral"
};
var PartyLedgerComponent = class _PartyLedgerComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.ledgerService = inject(LedgerService);
    this.hospitalService = inject(HospitalService);
    this.supplierService = inject(SupplierService);
    this.doctorService = inject(DoctorService);
    this.technicianService = inject(TechnicianService);
    this.uiService = inject(UiService);
    this.ClockIcon = Clock;
    this.PrinterIcon = Printer;
    this.ExternalLinkIcon = ExternalLink;
    this.partyTypeOptions = PARTY_TYPE_OPTIONS;
    this.viewTabs = [
      { id: "ledger", label: "Ledger" },
      { id: "statement", label: "Statement view" }
    ];
    this.selectedPartyType = "hospital";
    this.selectedPartyId = "";
    this.fromDate = this.firstDayOfMonthIso();
    this.toDate = this.todayIso();
    this.activeView = "ledger";
    this.partyOptions = signal([], ...ngDevMode ? [{ debugName: "partyOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.partiesLoading = signal(false, ...ngDevMode ? [{ debugName: "partiesLoading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.statement = signal(null, ...ngDevMode ? [{ debugName: "statement" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    const qp = this.route.snapshot.queryParamMap;
    const qpType = qp.get("partyType");
    if (qpType && LEDGER_PARTY_TYPES.includes(qpType)) {
      this.selectedPartyType = qpType;
    }
    const qpPartyId = qp.get("partyId") || "";
    const qpFrom = qp.get("from");
    const qpTo = qp.get("to");
    const qpView = qp.get("view");
    if (qpFrom !== null) {
      this.fromDate = qpFrom;
    }
    if (qpTo !== null) {
      this.toDate = qpTo;
    }
    if (qpView === "statement" || qpView === "ledger") {
      this.activeView = qpView;
    }
    this.loadParties(qpPartyId);
  }
  buildColumns() {
    this.columns = [
      { key: "date", label: "Date", type: "date" },
      {
        key: "entryType",
        label: "Type",
        cellTemplate: this.typeTpl
      },
      {
        key: "referenceNo",
        label: "Document",
        cellTemplate: this.refTpl
      },
      {
        key: "description",
        label: "Description",
        hideOnMobile: true,
        formatter: (row) => row.description || "\u2014"
      },
      {
        key: "debit",
        label: "Debit",
        type: "money",
        align: "right",
        cellTemplate: this.debitTpl
      },
      {
        key: "credit",
        label: "Credit",
        type: "money",
        align: "right",
        cellTemplate: this.creditTpl
      },
      {
        key: "runningBalance",
        label: "Balance",
        type: "money",
        align: "right",
        cellTemplate: this.runningTpl
      }
    ];
  }
  onPartyTypeChange() {
    this.selectedPartyId = "";
    this.statement.set(null);
    this.loadParties();
  }
  onViewTabChange(tabId) {
    if (tabId === "ledger" || tabId === "statement") {
      this.activeView = tabId;
    }
  }
  setThisMonth() {
    this.fromDate = this.firstDayOfMonthIso();
    this.toDate = this.todayIso();
    this.loadLedger();
  }
  setLast30Days() {
    const end = /* @__PURE__ */ new Date();
    const start = /* @__PURE__ */ new Date();
    start.setDate(start.getDate() - 29);
    this.fromDate = this.toIsoDate(start);
    this.toDate = this.toIsoDate(end);
    this.loadLedger();
  }
  setAllDates() {
    this.fromDate = "";
    this.toDate = "";
    this.loadLedger();
  }
  printStatement() {
    window.print();
  }
  goToAging() {
    this.router.navigate(["/money/aging"]);
  }
  getEntryTypeLabel(type) {
    return ENTRY_TYPE_LABELS[type] || type;
  }
  getEntryTypeTone(type) {
    return ENTRY_TYPE_TONES[type] || "neutral";
  }
  getDocumentRoute(entry) {
    const mod = entry.documentModule;
    if (!entry.documentId) {
      return null;
    }
    switch (mod) {
      case "sales-case":
        return ["/sales/cases", entry.documentId];
      case "sales-return":
        return ["/sales/returns"];
      case "purchase-receipt":
        return ["/purchase/receipts", entry.documentId];
      case "purchase-return":
        return ["/purchase/returns"];
      case "settlement":
        return ["/money/collections-payments", entry.documentId];
      default:
        return null;
    }
  }
  formatTakaValue(value) {
    return formatTaka(value);
  }
  loadLedger() {
    if (!this.selectedPartyId) {
      this.statement.set(null);
      return;
    }
    this.loading.set(true);
    this.ledgerService.getPartyStatement({
      partyType: this.selectedPartyType,
      partyId: this.selectedPartyId,
      from: this.fromDate || void 0,
      to: this.toDate || void 0
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.statement.set(res.data);
        } else {
          this.statement.set(null);
          this.uiService.error(res.message || "Failed to load party ledger");
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.statement.set(null);
        this.uiService.error(err?.error?.message || "Failed to load party ledger");
      }
    });
  }
  loadParties(preselectId = "") {
    this.partiesLoading.set(true);
    const filter = { page: 1, pageSize: 500 };
    const handleResult = (items) => {
      this.partiesLoading.set(false);
      const opts = items.map((item) => ({
        value: item._id,
        label: item.phone ? `${item.name} (${item.phone})` : item.name
      }));
      this.partyOptions.set(opts);
      if (preselectId && opts.some((o) => o.value === preselectId)) {
        this.selectedPartyId = preselectId;
      } else if (opts.length > 0 && !this.selectedPartyId) {
        this.selectedPartyId = opts[0].value;
      }
      if (this.selectedPartyId) {
        this.loadLedger();
      } else {
        this.statement.set(null);
      }
    };
    const handleError = () => {
      this.partiesLoading.set(false);
      this.partyOptions.set([]);
      this.uiService.error("Failed to load parties");
    };
    switch (this.selectedPartyType) {
      case "hospital":
        this.hospitalService.getAllHospitals(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (res) => handleResult(res.data || []),
          error: handleError
        });
        break;
      case "supplier":
        this.supplierService.getAllSuppliers(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (res) => handleResult(res.data || []),
          error: handleError
        });
        break;
      case "doctor":
        this.doctorService.getAllDoctors(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (res) => handleResult(res.data || []),
          error: handleError
        });
        break;
      case "technician":
        this.technicianService.getAllTechnicians(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (res) => handleResult(res.data || []),
          error: handleError
        });
        break;
    }
  }
  todayIso() {
    return this.toIsoDate(/* @__PURE__ */ new Date());
  }
  firstDayOfMonthIso() {
    const now = /* @__PURE__ */ new Date();
    return this.toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }
  toIsoDate(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  static {
    this.\u0275fac = function PartyLedgerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PartyLedgerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PartyLedgerComponent, selectors: [["app-party-ledger"]], viewQuery: function PartyLedgerComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.typeTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.refTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.debitTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.creditTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.runningTpl = _t.first);
      }
    }, decls: 37, vars: 15, consts: [["typeTpl", ""], ["refTpl", ""], ["debitTpl", ""], ["creditTpl", ""], ["runningTpl", ""], [1, "page"], ["title", "Party ledgers & statements", "subtitle", "Opening balance, running entries, and printable statements for hospitals, suppliers, doctors, and technicians", 1, "no-print"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary"], [1, "ledger-filters", "no-print"], [1, "ledger-filters__field"], ["label", "Party type", 3, "ngModelChange", "options", "allowEmpty", "ngModel"], [1, "ledger-filters__field", "ledger-filters__field--party"], ["label", "Party", 3, "ngModelChange", "options", "allowEmpty", "disabled", "ngModel"], ["label", "From", 3, "ngModelChange", "ngModel"], ["label", "To", 3, "ngModelChange", "ngModel"], [1, "ledger-filters__presets"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "no-print"], [3, "tabChange", "tabs", "activeTab"], [3, "columns", "rows", "loading"], ["title", "Select a party", "message", "Choose a party type and party above to view their ledger and statement."], ["variant", "primary", 3, "clicked"], [1, "statement-sheet"], ["aria-label", "Party ledger summary", 1, "summary-strip"], [1, "summary-strip__item"], [1, "summary-strip__label"], [1, "summary-strip__value"], [1, "summary-strip__value", "summary-strip__value--positive"], [1, "summary-strip__item", "summary-strip__item--primary"], [1, "ledger-desktop"], ["trackByKey", "referenceNo", "emptyTitle", "No ledger entries", "emptyMessage", "No posted transactions or documents found for this party in the selected range.", 3, "columns", "rows", "loading"], ["aria-label", "Party ledger entries", 1, "ledger-mobile"], ["title", "No ledger entries", "message", "No posted transactions or documents found for this party in the selected range."], [1, "ledger-card"], [1, "ledger-card__top"], [1, "ledger-doc-link", 3, "routerLink"], [1, "ledger-card__ref"], [1, "ledger-card__date"], [1, "ledger-card__amounts"], [1, "ledger-card__delta"], [1, "ledger-card__delta", "ledger-card__delta--credit"], [1, "ledger-card__balance"], [1, "ledger-card__meta"], [3, "tone"], [1, "ledger-card__desc"], [1, "statement-header"], [1, "statement-company"], [1, "statement-company__logo", 3, "src", "alt"], [1, "statement-company__name"], [1, "statement-company__meta"], [1, "statement-title-block"], [1, "statement-title"], [1, "statement-party-bar"], [1, "statement-party-bar__label"], [1, "statement-party-bar__name"], [1, "statement-party-bar__meta"], [1, "statement-period"], [1, "statement-summary"], [1, "statement-summary__item"], [1, "statement-summary__item", "statement-summary__item--closing"], [1, "statement-table-wrap"], [1, "statement-table"], [1, "num"], [1, "statement-table__opening"], ["colspan", "6"], ["colspan", "4"], [1, "statement-footer"], ["colspan", "7", 1, "statement-table__empty"], [1, "num", "statement-table__balance"], [1, "ledger-muted"], [1, "ledger-num"], [1, "ledger-num", "ledger-num--positive"], [1, "ledger-running"]], template: function PartyLedgerComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 5)(1, "app-page-header", 6)(2, "app-button", 7);
        \u0275\u0275listener("clicked", function PartyLedgerComponent_Template_app_button_clicked_2_listener() {
          return ctx.goToAging();
        });
        \u0275\u0275element(3, "lucide-icon", 8);
        \u0275\u0275text(4, " Aging summary ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, PartyLedgerComponent_Conditional_5_Template, 3, 2, "app-button", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 10)(7, "div", 11)(8, "app-select", 12);
        \u0275\u0275twoWayListener("ngModelChange", function PartyLedgerComponent_Template_app_select_ngModelChange_8_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.selectedPartyType, $event) || (ctx.selectedPartyType = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function PartyLedgerComponent_Template_app_select_ngModelChange_8_listener() {
          return ctx.onPartyTypeChange();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 13)(10, "app-select", 14);
        \u0275\u0275twoWayListener("ngModelChange", function PartyLedgerComponent_Template_app_select_ngModelChange_10_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.selectedPartyId, $event) || (ctx.selectedPartyId = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function PartyLedgerComponent_Template_app_select_ngModelChange_10_listener() {
          return ctx.loadLedger();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 11)(12, "app-date-input", 15);
        \u0275\u0275twoWayListener("ngModelChange", function PartyLedgerComponent_Template_app_date_input_ngModelChange_12_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.fromDate, $event) || (ctx.fromDate = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function PartyLedgerComponent_Template_app_date_input_ngModelChange_12_listener() {
          return ctx.loadLedger();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 11)(14, "app-date-input", 16);
        \u0275\u0275twoWayListener("ngModelChange", function PartyLedgerComponent_Template_app_date_input_ngModelChange_14_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.toDate, $event) || (ctx.toDate = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function PartyLedgerComponent_Template_app_date_input_ngModelChange_14_listener() {
          return ctx.loadLedger();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 17)(16, "app-button", 18);
        \u0275\u0275listener("clicked", function PartyLedgerComponent_Template_app_button_clicked_16_listener() {
          return ctx.setThisMonth();
        });
        \u0275\u0275text(17, " This month ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "app-button", 18);
        \u0275\u0275listener("clicked", function PartyLedgerComponent_Template_app_button_clicked_18_listener() {
          return ctx.setLast30Days();
        });
        \u0275\u0275text(19, " Last 30 days ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "app-button", 18);
        \u0275\u0275listener("clicked", function PartyLedgerComponent_Template_app_button_clicked_20_listener() {
          return ctx.setAllDates();
        });
        \u0275\u0275text(21, " All dates ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "div", 19)(23, "app-tabs", 20);
        \u0275\u0275listener("tabChange", function PartyLedgerComponent_Template_app_tabs_tabChange_23_listener($event) {
          return ctx.onViewTabChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(24, PartyLedgerComponent_Conditional_24_Template, 2, 1)(25, PartyLedgerComponent_Conditional_25_Template, 1, 4, "app-data-table", 21)(26, PartyLedgerComponent_Conditional_26_Template, 1, 0, "app-empty-state", 22);
        \u0275\u0275template(27, PartyLedgerComponent_ng_template_27_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(29, PartyLedgerComponent_ng_template_29_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(31, PartyLedgerComponent_ng_template_31_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(33, PartyLedgerComponent_ng_template_33_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(35, PartyLedgerComponent_ng_template_35_Template, 2, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_19_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ClockIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.activeView === "statement" && ctx.statement() ? 5 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("options", ctx.partyTypeOptions)("allowEmpty", false);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedPartyType);
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.partyOptions())("allowEmpty", false)("disabled", ctx.partiesLoading());
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedPartyId);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.fromDate);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.toDate);
        \u0275\u0275advance(9);
        \u0275\u0275property("tabs", ctx.viewTabs)("activeTab", ctx.activeView);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_19_0 = ctx.statement()) ? 24 : ctx.loading() ? 25 : 26, tmp_19_0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      NgModel,
      RouterLink,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      SelectComponent,
      TabsComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TitleCasePipe,
      TakaPipe,
      DateDmyPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.ledger-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ledger-filters__field[_ngcontent-%COMP%] {\n  min-width: 150px;\n  flex: 1 1 150px;\n  max-width: 210px;\n}\n.ledger-filters__field--party[_ngcontent-%COMP%] {\n  min-width: 220px;\n  max-width: 300px;\n}\n.ledger-filters__presets[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-bottom: 2px;\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--positive[_ngcontent-%COMP%], \n.ledger-num--positive[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.ledger-num[_ngcontent-%COMP%], \n.ledger-running[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.ledger-running[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ledger-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.ledger-doc-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--color-accent);\n  font-weight: 500;\n  text-decoration: none;\n}\n.ledger-doc-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.ledger-mobile[_ngcontent-%COMP%] {\n  display: none;\n}\n.statement-sheet[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-5);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.statement-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n  padding-bottom: var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.statement-company[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.statement-company__logo[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  object-fit: contain;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n}\n.statement-company__name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.statement-company__meta[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.statement-title-block[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.statement-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.statement-party-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.statement-party-bar__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--color-muted);\n}\n.statement-party-bar__name[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.statement-party-bar__meta[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.statement-period[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.statement-summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.statement-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.statement-summary__item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.statement-summary__item--closing[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-accent);\n}\n.statement-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.statement-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.statement-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.statement-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n}\n.statement-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background: var(--color-page);\n}\n.statement-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.statement-table[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  font-weight: 600;\n  background: var(--color-page);\n  border-top: 2px solid var(--color-border);\n}\n.statement-table__opening[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-muted);\n}\n.statement-table__balance[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.statement-table__empty[_ngcontent-%COMP%] {\n  text-align: center;\n  color: var(--color-muted);\n  padding: var(--space-5);\n}\n.statement-footer[_ngcontent-%COMP%] {\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  color: var(--color-muted);\n  text-align: center;\n}\n@media (max-width: 768px) {\n  .ledger-filters__field[_ngcontent-%COMP%], \n   .ledger-filters__field--party[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .summary-strip[_ngcontent-%COMP%], \n   .statement-summary[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .ledger-desktop[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .ledger-mobile[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .ledger-card[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .ledger-card__top[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .ledger-card__ref[_ngcontent-%COMP%] {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .ledger-card__date[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .ledger-card__amounts[_ngcontent-%COMP%] {\n    text-align: right;\n    font-variant-numeric: tabular-nums;\n  }\n  .ledger-card__delta[_ngcontent-%COMP%] {\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .ledger-card__delta--credit[_ngcontent-%COMP%] {\n    color: var(--color-positive);\n  }\n  .ledger-card__balance[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .ledger-card__desc[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .statement-title-block[_ngcontent-%COMP%], \n   .statement-period[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n@media print {\n  .no-print[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .statement-sheet[_ngcontent-%COMP%] {\n    border: none;\n    padding: 0;\n  }\n}\n/*# sourceMappingURL=party-ledger.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PartyLedgerComponent, [{
    type: Component,
    args: [{ selector: "app-party-ledger", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      SelectComponent,
      TabsComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    class="no-print"
    title="Party ledgers & statements"
    subtitle="Opening balance, running entries, and printable statements for hospitals, suppliers, doctors, and technicians"
  >
    <app-button variant="secondary" (clicked)="goToAging()">
      <lucide-icon [img]="ClockIcon" [size]="16" />
      Aging summary
    </app-button>
    @if (activeView === 'statement' && statement()) {
      <app-button variant="primary" (clicked)="printStatement()">
        <lucide-icon [img]="PrinterIcon" [size]="16" />
        Print statement
      </app-button>
    }
  </app-page-header>

  <div class="ledger-filters no-print">
    <div class="ledger-filters__field">
      <app-select
        label="Party type"
        [options]="partyTypeOptions"
        [allowEmpty]="false"
        [(ngModel)]="selectedPartyType"
        (ngModelChange)="onPartyTypeChange()"
      />
    </div>

    <div class="ledger-filters__field ledger-filters__field--party">
      <app-select
        label="Party"
        [options]="partyOptions()"
        [allowEmpty]="false"
        [disabled]="partiesLoading()"
        [(ngModel)]="selectedPartyId"
        (ngModelChange)="loadLedger()"
      />
    </div>

    <div class="ledger-filters__field">
      <app-date-input
        label="From"
        [(ngModel)]="fromDate"
        (ngModelChange)="loadLedger()"
      />
    </div>

    <div class="ledger-filters__field">
      <app-date-input
        label="To"
        [(ngModel)]="toDate"
        (ngModelChange)="loadLedger()"
      />
    </div>

    <div class="ledger-filters__presets">
      <app-button variant="secondary" size="sm" (clicked)="setThisMonth()">
        This month
      </app-button>
      <app-button variant="secondary" size="sm" (clicked)="setLast30Days()">
        Last 30 days
      </app-button>
      <app-button variant="secondary" size="sm" (clicked)="setAllDates()">
        All dates
      </app-button>
    </div>
  </div>

  <div class="no-print">
    <app-tabs
      [tabs]="viewTabs"
      [activeTab]="activeView"
      (tabChange)="onViewTabChange($event)"
    />
  </div>

  @if (statement(); as stmt) {
    @if (activeView === 'ledger') {
      <div class="summary-strip" aria-label="Party ledger summary">
        <div class="summary-strip__item">
          <span class="summary-strip__label">Opening balance</span>
          <span class="summary-strip__value">{{ stmt.openingBalance | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">Total debit</span>
          <span class="summary-strip__value">{{ stmt.totals.totalDebit | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">Total credit</span>
          <span class="summary-strip__value summary-strip__value--positive">
            {{ stmt.totals.totalCredit | taka }}
          </span>
        </div>
        <div class="summary-strip__item summary-strip__item--primary">
          <span class="summary-strip__label">Closing balance</span>
          <span class="summary-strip__value">{{ stmt.closingBalance | taka }}</span>
        </div>
      </div>

      <div class="ledger-desktop">
        <app-data-table
          [columns]="columns"
          [rows]="stmt.entries"
          [loading]="loading()"
          trackByKey="referenceNo"
          emptyTitle="No ledger entries"
          emptyMessage="No posted transactions or documents found for this party in the selected range."
        />
      </div>

      <div class="ledger-mobile" aria-label="Party ledger entries">
        @if (!loading() && stmt.entries.length === 0) {
          <app-empty-state
            title="No ledger entries"
            message="No posted transactions or documents found for this party in the selected range."
          />
        } @else {
          @for (row of stmt.entries; track row.referenceNo + row.date) {
            <article class="ledger-card">
              <div class="ledger-card__top">
                <div>
                  @if (getDocumentRoute(row); as docRoute) {
                    <a class="ledger-doc-link" [routerLink]="docRoute">
                      {{ row.referenceNo || 'View document' }}
                      <lucide-icon [img]="ExternalLinkIcon" [size]="12" />
                    </a>
                  } @else {
                    <div class="ledger-card__ref">{{ row.referenceNo || '\u2014' }}</div>
                  }
                  <div class="ledger-card__date">{{ row.date | dateDmy }}</div>
                </div>
                <div class="ledger-card__amounts">
                  @if (row.debit > 0) {
                    <div class="ledger-card__delta">Dr {{ row.debit | taka }}</div>
                  }
                  @if (row.credit > 0) {
                    <div class="ledger-card__delta ledger-card__delta--credit">
                      Cr {{ row.credit | taka }}
                    </div>
                  }
                  <div class="ledger-card__balance">
                    Bal: {{ row.runningBalance | taka }}
                  </div>
                </div>
              </div>
              <div class="ledger-card__meta">
                <app-badge [tone]="getEntryTypeTone(row.entryType)">
                  {{ getEntryTypeLabel(row.entryType) }}
                </app-badge>
              </div>
              @if (row.description) {
                <div class="ledger-card__desc">{{ row.description }}</div>
              }
            </article>
          }
        }
      </div>
    } @else {
      <article class="statement-sheet">
        <header class="statement-header">
          <div class="statement-company">
            @if (stmt.companyProfile?.logoUrl) {
              <img
                class="statement-company__logo"
                [src]="stmt.companyProfile?.logoUrl"
                [alt]="stmt.companyProfile?.name || 'Company logo'"
              />
            }
            <div>
              <h2 class="statement-company__name">
                {{ stmt.companyProfile?.name || 'Company Statement' }}
              </h2>
              @if (stmt.companyProfile?.address) {
                <p class="statement-company__meta">{{ stmt.companyProfile?.address }}</p>
              }
              @if (stmt.companyProfile?.phone || stmt.companyProfile?.email) {
                <p class="statement-company__meta">
                  {{ stmt.companyProfile?.phone }}
                  @if (stmt.companyProfile?.phone && stmt.companyProfile?.email) {
                    <span> \xB7 </span>
                  }
                  {{ stmt.companyProfile?.email }}
                </p>
              }
            </div>
          </div>

          <div class="statement-title-block">
            <h3 class="statement-title">{{ stmt.statementTitle || 'Party Statement' }}</h3>
            <p class="statement-company__meta">
              Generated: {{ stmt.generatedAt | dateDmy }}
            </p>
          </div>
        </header>

        <div class="statement-party-bar">
          <div>
            <div class="statement-party-bar__label">Party ({{ stmt.party.type | titlecase }})</div>
            <div class="statement-party-bar__name">{{ stmt.party.name }}</div>
            @if (stmt.party.phone || stmt.party.address) {
              <div class="statement-party-bar__meta">
                {{ stmt.party.phone }}
                @if (stmt.party.phone && stmt.party.address) {
                  <span> \xB7 </span>
                }
                {{ stmt.party.address }}
              </div>
            }
          </div>
          <div class="statement-period">
            <div class="statement-party-bar__label">Statement period</div>
            <div class="statement-party-bar__name">
              @if (stmt.period.from || stmt.period.to) {
                {{ stmt.period.from ? (stmt.period.from | dateDmy) : 'Start' }}
                \u2014
                {{ stmt.period.to ? (stmt.period.to | dateDmy) : 'Present' }}
              } @else {
                All dates
              }
            </div>
          </div>
        </div>

        <div class="statement-summary">
          <div class="statement-summary__item">
            <span>Opening balance</span>
            <strong>{{ stmt.openingBalance | taka }}</strong>
          </div>
          <div class="statement-summary__item">
            <span>Total debit</span>
            <strong>{{ stmt.totals.totalDebit | taka }}</strong>
          </div>
          <div class="statement-summary__item">
            <span>Total credit</span>
            <strong>{{ stmt.totals.totalCredit | taka }}</strong>
          </div>
          <div class="statement-summary__item statement-summary__item--closing">
            <span>Closing balance</span>
            <strong>{{ stmt.closingBalance | taka }}</strong>
          </div>
        </div>

        <div class="statement-table-wrap">
          <table class="statement-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Document</th>
                <th>Description</th>
                <th class="num">Debit</th>
                <th class="num">Credit</th>
                <th class="num">Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr class="statement-table__opening">
                <td colspan="6">Opening balance</td>
                <td class="num">{{ stmt.openingBalance | taka }}</td>
              </tr>
              @if (stmt.entries.length === 0) {
                <tr>
                  <td colspan="7" class="statement-table__empty">
                    No entries in this period.
                  </td>
                </tr>
              } @else {
                @for (row of stmt.entries; track row.referenceNo + row.date) {
                  <tr>
                    <td>{{ row.date | dateDmy }}</td>
                    <td>{{ getEntryTypeLabel(row.entryType) }}</td>
                    <td>
                      @if (getDocumentRoute(row); as docRoute) {
                        <a class="ledger-doc-link" [routerLink]="docRoute">
                          {{ row.referenceNo || 'View' }}
                        </a>
                      } @else {
                        {{ row.referenceNo || '\u2014' }}
                      }
                    </td>
                    <td>{{ row.description || '\u2014' }}</td>
                    <td class="num">{{ row.debit > 0 ? (row.debit | taka) : '\u2014' }}</td>
                    <td class="num">{{ row.credit > 0 ? (row.credit | taka) : '\u2014' }}</td>
                    <td class="num statement-table__balance">
                      {{ row.runningBalance | taka }}
                    </td>
                  </tr>
                }
              }
            </tbody>
            <tfoot>
              <tr>
                <td colspan="4">Totals ({{ stmt.totals.entryCount }} entries)</td>
                <td class="num">{{ stmt.totals.totalDebit | taka }}</td>
                <td class="num">{{ stmt.totals.totalCredit | taka }}</td>
                <td class="num">{{ stmt.closingBalance | taka }}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        @if (stmt.companyProfile?.billFooter) {
          <footer class="statement-footer">
            {{ stmt.companyProfile?.billFooter }}
          </footer>
        }
      </article>
    }
  } @else if (loading()) {
    <app-data-table [columns]="columns" [rows]="[]" [loading]="true" />
  } @else {
    <app-empty-state
      title="Select a party"
      message="Choose a party type and party above to view their ledger and statement."
    />
  }

  <ng-template #typeTpl let-row>
    <app-badge [tone]="getEntryTypeTone(row.entryType)">
      {{ getEntryTypeLabel(row.entryType) }}
    </app-badge>
  </ng-template>

  <ng-template #refTpl let-row>
    @if (getDocumentRoute(row); as docRoute) {
      <a class="ledger-doc-link" [routerLink]="docRoute">
        <span>{{ row.referenceNo || 'Open' }}</span>
        <lucide-icon [img]="ExternalLinkIcon" [size]="12" />
      </a>
    } @else {
      <span class="ledger-muted">{{ row.referenceNo || '\u2014' }}</span>
    }
  </ng-template>

  <ng-template #debitTpl let-row>
    @if (row.debit > 0) {
      <span class="ledger-num">{{ formatTakaValue(row.debit) }}</span>
    } @else {
      <span class="ledger-muted">\u2014</span>
    }
  </ng-template>

  <ng-template #creditTpl let-row>
    @if (row.credit > 0) {
      <span class="ledger-num ledger-num--positive">{{ formatTakaValue(row.credit) }}</span>
    } @else {
      <span class="ledger-muted">\u2014</span>
    }
  </ng-template>

  <ng-template #runningTpl let-row>
    <span class="ledger-running">{{ formatTakaValue(row.runningBalance) }}</span>
  </ng-template>
</section>
`, styles: ["/* src/app/pages/ledger/party-ledger/party-ledger.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.ledger-filters {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ledger-filters__field {\n  min-width: 150px;\n  flex: 1 1 150px;\n  max-width: 210px;\n}\n.ledger-filters__field--party {\n  min-width: 220px;\n  max-width: 300px;\n}\n.ledger-filters__presets {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-bottom: 2px;\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--positive,\n.ledger-num--positive {\n  color: var(--color-positive);\n}\n.ledger-num,\n.ledger-running {\n  font-variant-numeric: tabular-nums;\n}\n.ledger-running {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ledger-muted {\n  color: var(--color-muted);\n}\n.ledger-doc-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--color-accent);\n  font-weight: 500;\n  text-decoration: none;\n}\n.ledger-doc-link:hover {\n  text-decoration: underline;\n}\n.ledger-mobile {\n  display: none;\n}\n.statement-sheet {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-5);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.statement-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n  padding-bottom: var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.statement-company {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.statement-company__logo {\n  width: 48px;\n  height: 48px;\n  object-fit: contain;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n}\n.statement-company__name {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.statement-company__meta {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.statement-title-block {\n  text-align: right;\n}\n.statement-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.statement-party-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.statement-party-bar__label {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--color-muted);\n}\n.statement-party-bar__name {\n  margin-top: 2px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.statement-party-bar__meta {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.statement-period {\n  text-align: right;\n}\n.statement-summary {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.statement-summary__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.statement-summary__item strong {\n  font-size: 15px;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.statement-summary__item--closing {\n  border-left: 3px solid var(--color-accent);\n}\n.statement-table-wrap {\n  overflow-x: auto;\n}\n.statement-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.statement-table th,\n.statement-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n}\n.statement-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background: var(--color-page);\n}\n.statement-table .num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.statement-table tfoot td {\n  font-weight: 600;\n  background: var(--color-page);\n  border-top: 2px solid var(--color-border);\n}\n.statement-table__opening td {\n  font-weight: 500;\n  color: var(--color-muted);\n}\n.statement-table__balance {\n  font-weight: 600;\n}\n.statement-table__empty {\n  text-align: center;\n  color: var(--color-muted);\n  padding: var(--space-5);\n}\n.statement-footer {\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  color: var(--color-muted);\n  text-align: center;\n}\n@media (max-width: 768px) {\n  .ledger-filters__field,\n  .ledger-filters__field--party {\n    max-width: none;\n  }\n  .summary-strip,\n  .statement-summary {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .ledger-desktop {\n    display: none;\n  }\n  .ledger-mobile {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .ledger-card {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .ledger-card__top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .ledger-card__ref {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .ledger-card__date {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .ledger-card__amounts {\n    text-align: right;\n    font-variant-numeric: tabular-nums;\n  }\n  .ledger-card__delta {\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .ledger-card__delta--credit {\n    color: var(--color-positive);\n  }\n  .ledger-card__balance {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .ledger-card__desc {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .statement-title-block,\n  .statement-period {\n    text-align: left;\n  }\n}\n@media print {\n  .no-print {\n    display: none !important;\n  }\n  .statement-sheet {\n    border: none;\n    padding: 0;\n  }\n}\n/*# sourceMappingURL=party-ledger.component.css.map */\n"] }]
  }], null, { typeTpl: [{
    type: ViewChild,
    args: ["typeTpl", { static: true }]
  }], refTpl: [{
    type: ViewChild,
    args: ["refTpl", { static: true }]
  }], debitTpl: [{
    type: ViewChild,
    args: ["debitTpl", { static: true }]
  }], creditTpl: [{
    type: ViewChild,
    args: ["creditTpl", { static: true }]
  }], runningTpl: [{
    type: ViewChild,
    args: ["runningTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PartyLedgerComponent, { className: "PartyLedgerComponent", filePath: "src/app/pages/ledger/party-ledger/party-ledger.component.ts", lineNumber: 104 });
})();
export {
  PartyLedgerComponent
};
//# sourceMappingURL=chunk-WJLGWCK6.js.map
