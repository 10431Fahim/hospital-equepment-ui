import {
  LedgerService
} from "./chunk-2YKYEEKB.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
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
  BookOpen,
  LucideAngularComponent,
  LucideAngularModule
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
  Router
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
  ɵɵclassProp,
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
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/ledger/aging/aging.component.ts
var _c0 = ["partyTpl"];
var _c1 = ["bucket60Tpl"];
var _c2 = ["totalDueTpl"];
var _c3 = () => [];
var _forTrack0 = ($index, $item) => $item.partyId;
var _forTrack1 = ($index, $item) => $item.key;
function AgingComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "app-select", 14);
    \u0275\u0275twoWayListener("ngModelChange", function AgingComponent_Conditional_9_Template_app_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.payablePartyType, $event) || (ctx_r2.payablePartyType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AgingComponent_Conditional_9_Template_app_select_ngModelChange_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.loadData());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r2.payableFilterOptions)("allowEmpty", false);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.payablePartyType);
  }
}
function AgingComponent_Conditional_14_Conditional_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 25);
  }
}
function AgingComponent_Conditional_14_Conditional_0_Conditional_29_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r6.phone);
  }
}
function AgingComponent_Conditional_14_Conditional_0_Conditional_29_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function AgingComponent_Conditional_14_Conditional_0_Conditional_29_For_1_Template_button_click_0_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openPartyLedger(row_r6));
    });
    \u0275\u0275elementStart(1, "div", 28)(2, "div")(3, "div", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, AgingComponent_Conditional_14_Conditional_0_Conditional_29_For_1_Conditional_5_Template, 2, 1, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 31);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 32)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(row_r6.partyName);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r6.phone ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, row_r6.totalDue));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("0\u201330: ", \u0275\u0275pipeBind1(12, 10, row_r6.days0To30));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("31\u201360: ", \u0275\u0275pipeBind1(15, 12, row_r6.days31To60));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("aging-warn", row_r6.days60Plus > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" 60+: ", \u0275\u0275pipeBind1(18, 14, row_r6.days60Plus), " ");
  }
}
function AgingComponent_Conditional_14_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AgingComponent_Conditional_14_Conditional_0_Conditional_29_For_1_Template, 19, 16, "button", 26, _forTrack0);
  }
  if (rf & 2) {
    const rec_r7 = \u0275\u0275nextContext();
    \u0275\u0275repeater(rec_r7.items);
  }
}
function AgingComponent_Conditional_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 17)(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 19);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 20)(8, "span", 18);
    \u0275\u0275text(9, "0\u201330 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 19);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 20)(14, "span", 18);
    \u0275\u0275text(15, "31\u201360 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 19);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 20)(20, "span", 18);
    \u0275\u0275text(21, "60+ days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 21);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 22)(26, "app-data-table", 23);
    \u0275\u0275listener("rowClick", function AgingComponent_Conditional_14_Conditional_0_Template_app_data_table_rowClick_26_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPartyLedger($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 24);
    \u0275\u0275conditionalCreate(28, AgingComponent_Conditional_14_Conditional_0_Conditional_28_Template, 1, 0, "app-empty-state", 25)(29, AgingComponent_Conditional_14_Conditional_0_Conditional_29_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r7 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Total receivable (", rec_r7.totals.partyCount, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 10, rec_r7.totals.totalDue));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 12, rec_r7.totals.days0To30));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 14, rec_r7.totals.days31To60));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 16, rec_r7.totals.days60Plus), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", rec_r7.items)("loading", ctx_r2.loading())("clickable", true);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.loading() && rec_r7.items.length === 0 ? 28 : 29);
  }
}
function AgingComponent_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-data-table", 15);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", \u0275\u0275pureFunction0(3, _c3))("loading", true);
  }
}
function AgingComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AgingComponent_Conditional_14_Conditional_0_Template, 30, 18)(1, AgingComponent_Conditional_14_Conditional_1_Template, 1, 4, "app-data-table", 15);
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_4_0 = ctx_r2.receivable()) ? 0 : ctx_r2.loading() ? 1 : -1, tmp_4_0);
  }
}
function AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 41);
  }
}
function AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r10.phone);
  }
}
function AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_For_1_Template_button_click_0_listener() {
      const row_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.openPartyLedger(row_r10));
    });
    \u0275\u0275elementStart(1, "div", 28)(2, "div")(3, "div", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_For_1_Conditional_5_Template, 2, 1, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 31);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 32)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(row_r10.partyName);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r10.phone ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, row_r10.totalDue));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("0\u201330: ", \u0275\u0275pipeBind1(12, 10, row_r10.days0To30));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("31\u201360: ", \u0275\u0275pipeBind1(15, 12, row_r10.days31To60));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("aging-warn", row_r10.days60Plus > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" 60+: ", \u0275\u0275pipeBind1(18, 14, row_r10.days60Plus), " ");
  }
}
function AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_For_1_Template, 19, 16, "button", 26, _forTrack0);
  }
  if (rf & 2) {
    const section_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275repeater(section_r11.group.items);
  }
}
function AgingComponent_Conditional_15_Conditional_0_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 34)(1, "header", 35)(2, "h2", 36);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "app-badge", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 38);
    \u0275\u0275text(7, " Total: ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 22)(12, "app-data-table", 39);
    \u0275\u0275listener("rowClick", function AgingComponent_Conditional_15_Conditional_0_For_26_Template_app_data_table_rowClick_12_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openPartyLedger($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 40);
    \u0275\u0275conditionalCreate(14, AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_14_Template, 1, 0, "app-empty-state", 41)(15, AgingComponent_Conditional_15_Conditional_0_For_26_Conditional_15_Template, 2, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", section_r11.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(section_r11.group.totals.partyCount);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 8, section_r11.group.totals.totalDue));
    \u0275\u0275advance(3);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", section_r11.group.items)("loading", ctx_r2.loading())("clickable", true);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.loading() && section_r11.group.items.length === 0 ? 14 : 15);
  }
}
function AgingComponent_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 17)(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 19);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 20)(8, "span", 18);
    \u0275\u0275text(9, "0\u201330 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 19);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 20)(14, "span", 18);
    \u0275\u0275text(15, "31\u201360 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 19);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 20)(20, "span", 18);
    \u0275\u0275text(21, "60+ days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 21);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275repeaterCreate(25, AgingComponent_Conditional_15_Conditional_0_For_26_Template, 16, 10, "section", 34, _forTrack1);
  }
  if (rf & 2) {
    const pay_r12 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Total payable (", pay_r12.grandTotals.partyCount, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, pay_r12.grandTotals.totalDue));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 7, pay_r12.grandTotals.days0To30));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 9, pay_r12.grandTotals.days31To60));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 11, pay_r12.grandTotals.days60Plus), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.getPayableGroups(pay_r12));
  }
}
function AgingComponent_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-data-table", 15);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", \u0275\u0275pureFunction0(3, _c3))("loading", true);
  }
}
function AgingComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AgingComponent_Conditional_15_Conditional_0_Template, 27, 13)(1, AgingComponent_Conditional_15_Conditional_1_Template, 1, 4, "app-data-table", 15);
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_4_0 = ctx_r2.payable()) ? 0 : ctx_r2.loading() ? 1 : -1, tmp_4_0);
  }
}
function AgingComponent_ng_template_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r13.phone);
  }
}
function AgingComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "span", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AgingComponent_ng_template_16_Conditional_3_Template, 2, 1, "span", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r13 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r13.partyName);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r13.phone ? 3 : -1);
  }
}
function AgingComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("aging-warn", row_r14.days60Plus > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatTakaValue(row_r14.days60Plus), " ");
  }
}
function AgingComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r15 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatTakaValue(row_r15.totalDue));
  }
}
var PAYABLE_FILTER_OPTIONS = [
  { label: "All payable parties", value: "" },
  { label: "Suppliers", value: "supplier" },
  { label: "Doctors", value: "doctor" },
  { label: "Technicians", value: "technician" }
];
var AgingComponent = class _AgingComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.ledgerService = inject(LedgerService);
    this.uiService = inject(UiService);
    this.BookOpenIcon = BookOpen;
    this.payableFilterOptions = PAYABLE_FILTER_OPTIONS;
    this.tabs = [
      { id: "receivable", label: "Receivable aging (Hospitals)" },
      { id: "payable", label: "Payable summary" }
    ];
    this.activeTab = "receivable";
    this.asOfDate = this.todayIso();
    this.includeZero = false;
    this.payablePartyType = "";
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.receivable = signal(null, ...ngDevMode ? [{ debugName: "receivable" }] : (
      /* istanbul ignore next */
      []
    ));
    this.payable = signal(null, ...ngDevMode ? [{ debugName: "payable" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    const qpTab = this.route.snapshot.queryParamMap.get("tab");
    if (qpTab === "payable" || qpTab === "receivable") {
      this.activeTab = qpTab;
    }
    this.loadData();
  }
  buildColumns() {
    this.columns = [
      {
        key: "partyName",
        label: "Party",
        cellTemplate: this.partyTpl
      },
      {
        key: "days0To30",
        label: "0\u201330 days",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(row.days0To30)
      },
      {
        key: "days31To60",
        label: "31\u201360 days",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(row.days31To60)
      },
      {
        key: "days60Plus",
        label: "60+ days",
        type: "money",
        align: "right",
        cellTemplate: this.bucket60Tpl
      },
      {
        key: "totalDue",
        label: "Total due",
        type: "money",
        align: "right",
        cellTemplate: this.totalDueTpl
      },
      {
        key: "advanceAmount",
        label: "Advance",
        type: "money",
        align: "right",
        hideOnMobile: true,
        formatter: (row) => row.advanceAmount > 0 ? formatTaka(row.advanceAmount) : "\u2014"
      },
      {
        key: "openDocumentsCount",
        label: "Open docs",
        type: "number",
        align: "right",
        hideOnMobile: true
      }
    ];
  }
  onTabChange(tabId) {
    if (tabId === "receivable" || tabId === "payable") {
      this.activeTab = tabId;
      this.loadData();
    }
  }
  loadData() {
    if (this.activeTab === "receivable") {
      this.loadReceivableAging();
    } else {
      this.loadPayableSummary();
    }
  }
  openPartyLedger(row) {
    this.router.navigate(["/money/ledgers"], {
      queryParams: {
        partyType: row.partyType,
        partyId: row.partyId
      }
    });
  }
  goToLedgers() {
    this.router.navigate(["/money/ledgers"]);
  }
  formatTakaValue(value) {
    return formatTaka(value);
  }
  getPayableGroups(result) {
    const groups = [];
    if (result.suppliers) {
      groups.push({ key: "suppliers", label: "Suppliers", group: result.suppliers });
    }
    if (result.doctors) {
      groups.push({ key: "doctors", label: "Doctors", group: result.doctors });
    }
    if (result.technicians) {
      groups.push({
        key: "technicians",
        label: "Technicians",
        group: result.technicians
      });
    }
    return groups;
  }
  loadReceivableAging() {
    this.loading.set(true);
    this.ledgerService.getReceivableAging({
      asOfDate: this.asOfDate || void 0,
      includeZero: this.includeZero
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.receivable.set(res.data);
        } else {
          this.uiService.error(res.message || "Failed to load receivable aging");
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load receivable aging");
      }
    });
  }
  loadPayableSummary() {
    this.loading.set(true);
    this.ledgerService.getPayableSummary({
      asOfDate: this.asOfDate || void 0,
      partyType: this.payablePartyType || void 0,
      includeZero: this.includeZero
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.payable.set(res.data);
        } else {
          this.uiService.error(res.message || "Failed to load payable summary");
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load payable summary");
      }
    });
  }
  todayIso() {
    const now = /* @__PURE__ */ new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  static {
    this.\u0275fac = function AgingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AgingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AgingComponent, selectors: [["app-aging"]], viewQuery: function AgingComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.partyTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.bucket60Tpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.totalDueTpl = _t.first);
      }
    }, decls: 22, vars: 8, consts: [["partyTpl", ""], ["bucket60Tpl", ""], ["totalDueTpl", ""], [1, "page"], ["title", "Receivable & payable aging", "subtitle", "Outstanding balances by age bucket (0\u201330, 31\u201360, 60+ days). Click any row to open the party ledger."], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [3, "tabChange", "tabs", "activeTab"], [1, "aging-filters"], [1, "aging-filters__field"], ["label", "As of date", 3, "ngModelChange", "ngModel"], [1, "aging-filters__field", "aging-filters__field--wide"], [1, "aging-checkbox"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], ["label", "Party type", 3, "ngModelChange", "options", "allowEmpty", "ngModel"], [3, "columns", "rows", "loading"], ["aria-label", "Receivable aging totals", 1, "summary-strip"], [1, "summary-strip__item", "summary-strip__item--primary"], [1, "summary-strip__label"], [1, "summary-strip__value"], [1, "summary-strip__item"], [1, "summary-strip__value", "summary-strip__value--warn"], [1, "aging-desktop"], ["trackByKey", "partyId", "emptyTitle", "No receivables", "emptyMessage", "No hospitals have outstanding balances as of this date.", 3, "rowClick", "columns", "rows", "loading", "clickable"], ["aria-label", "Receivable aging list", 1, "aging-mobile"], ["title", "No receivables", "message", "No hospitals have outstanding balances as of this date."], ["type", "button", 1, "aging-card"], ["type", "button", 1, "aging-card", 3, "click"], [1, "aging-card__top"], [1, "aging-card__name"], [1, "aging-card__phone"], [1, "aging-card__total"], [1, "aging-card__buckets"], ["aria-label", "Payable grand totals", 1, "summary-strip"], [1, "payable-group"], [1, "payable-group__header"], [1, "payable-group__title"], ["tone", "neutral"], [1, "payable-group__total"], ["trackByKey", "partyId", "emptyTitle", "No payables", "emptyMessage", "No outstanding balances in this group.", 3, "rowClick", "columns", "rows", "loading", "clickable"], [1, "aging-mobile"], ["title", "No payables", "message", "No outstanding balances in this group."], [1, "party-cell"], [1, "party-cell__name"], [1, "party-cell__phone"], [1, "aging-num"], [1, "aging-total"]], template: function AgingComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 3)(1, "app-page-header", 4)(2, "app-button", 5);
        \u0275\u0275listener("clicked", function AgingComponent_Template_app_button_clicked_2_listener() {
          return ctx.goToLedgers();
        });
        \u0275\u0275element(3, "lucide-icon", 6);
        \u0275\u0275text(4, " Party ledgers ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "app-tabs", 7);
        \u0275\u0275listener("tabChange", function AgingComponent_Template_app_tabs_tabChange_5_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 8)(7, "div", 9)(8, "app-date-input", 10);
        \u0275\u0275twoWayListener("ngModelChange", function AgingComponent_Template_app_date_input_ngModelChange_8_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.asOfDate, $event) || (ctx.asOfDate = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function AgingComponent_Template_app_date_input_ngModelChange_8_listener() {
          return ctx.loadData();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(9, AgingComponent_Conditional_9_Template, 2, 3, "div", 11);
        \u0275\u0275elementStart(10, "label", 12)(11, "input", 13);
        \u0275\u0275twoWayListener("ngModelChange", function AgingComponent_Template_input_ngModelChange_11_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.includeZero, $event) || (ctx.includeZero = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function AgingComponent_Template_input_ngModelChange_11_listener() {
          return ctx.loadData();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "span");
        \u0275\u0275text(13, "Include zero-balance parties");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(14, AgingComponent_Conditional_14_Template, 2, 1)(15, AgingComponent_Conditional_15_Template, 2, 1);
        \u0275\u0275template(16, AgingComponent_ng_template_16_Template, 4, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(18, AgingComponent_ng_template_18_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(20, AgingComponent_ng_template_20_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.BookOpenIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.activeTab);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.asOfDate);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab === "payable" ? 9 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.includeZero);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.activeTab === "receivable" ? 14 : 15);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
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
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.aging-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.aging-filters__field[_ngcontent-%COMP%] {\n  min-width: 170px;\n  flex: 1 1 170px;\n  max-width: 230px;\n}\n.aging-filters__field--wide[_ngcontent-%COMP%] {\n  max-width: 260px;\n}\n.aging-checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 38px;\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.aging-checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--warn[_ngcontent-%COMP%], \n.aging-warn[_ngcontent-%COMP%] {\n  color: var(--color-danger, #b42318);\n  font-weight: 600;\n}\n.aging-num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.aging-total[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.party-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.party-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.party-cell__phone[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.payable-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.payable-group__header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.payable-group__title[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.payable-group__total[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.payable-group__total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.aging-mobile[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 768px) {\n  .aging-filters__field[_ngcontent-%COMP%], \n   .aging-filters__field--wide[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .aging-desktop[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .aging-mobile[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .aging-card[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    width: 100%;\n    padding: var(--space-3);\n    text-align: left;\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n    cursor: pointer;\n  }\n  .aging-card__top[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .aging-card__name[_ngcontent-%COMP%] {\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .aging-card__phone[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .aging-card__total[_ngcontent-%COMP%] {\n    font-size: 15px;\n    font-weight: 600;\n    color: var(--color-ink);\n    font-variant-numeric: tabular-nums;\n  }\n  .aging-card__buckets[_ngcontent-%COMP%] {\n    display: flex;\n    flex-wrap: wrap;\n    gap: var(--space-3);\n    font-size: 12px;\n    color: var(--color-muted);\n    font-variant-numeric: tabular-nums;\n  }\n}\n/*# sourceMappingURL=aging.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AgingComponent, [{
    type: Component,
    args: [{ selector: "app-aging", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      SelectComponent,
      TabsComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Receivable & payable aging"
    subtitle="Outstanding balances by age bucket (0\u201330, 31\u201360, 60+ days). Click any row to open the party ledger."
  >
    <app-button variant="secondary" (clicked)="goToLedgers()">
      <lucide-icon [img]="BookOpenIcon" [size]="16" />
      Party ledgers
    </app-button>
  </app-page-header>

  <app-tabs
    [tabs]="tabs"
    [activeTab]="activeTab"
    (tabChange)="onTabChange($event)"
  />

  <div class="aging-filters">
    <div class="aging-filters__field">
      <app-date-input
        label="As of date"
        [(ngModel)]="asOfDate"
        (ngModelChange)="loadData()"
      />
    </div>

    @if (activeTab === 'payable') {
      <div class="aging-filters__field aging-filters__field--wide">
        <app-select
          label="Party type"
          [options]="payableFilterOptions"
          [allowEmpty]="false"
          [(ngModel)]="payablePartyType"
          (ngModelChange)="loadData()"
        />
      </div>
    }

    <label class="aging-checkbox">
      <input
        type="checkbox"
        [(ngModel)]="includeZero"
        (ngModelChange)="loadData()"
      />
      <span>Include zero-balance parties</span>
    </label>
  </div>

  @if (activeTab === 'receivable') {
    @if (receivable(); as rec) {
      <div class="summary-strip" aria-label="Receivable aging totals">
        <div class="summary-strip__item summary-strip__item--primary">
          <span class="summary-strip__label">Total receivable ({{ rec.totals.partyCount }})</span>
          <span class="summary-strip__value">{{ rec.totals.totalDue | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">0\u201330 days</span>
          <span class="summary-strip__value">{{ rec.totals.days0To30 | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">31\u201360 days</span>
          <span class="summary-strip__value">{{ rec.totals.days31To60 | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">60+ days</span>
          <span class="summary-strip__value summary-strip__value--warn">
            {{ rec.totals.days60Plus | taka }}
          </span>
        </div>
      </div>

      <div class="aging-desktop">
        <app-data-table
          [columns]="columns"
          [rows]="rec.items"
          [loading]="loading()"
          [clickable]="true"
          trackByKey="partyId"
          emptyTitle="No receivables"
          emptyMessage="No hospitals have outstanding balances as of this date."
          (rowClick)="openPartyLedger($event)"
        />
      </div>

      <div class="aging-mobile" aria-label="Receivable aging list">
        @if (!loading() && rec.items.length === 0) {
          <app-empty-state
            title="No receivables"
            message="No hospitals have outstanding balances as of this date."
          />
        } @else {
          @for (row of rec.items; track row.partyId) {
            <button
              type="button"
              class="aging-card"
              (click)="openPartyLedger(row)"
            >
              <div class="aging-card__top">
                <div>
                  <div class="aging-card__name">{{ row.partyName }}</div>
                  @if (row.phone) {
                    <div class="aging-card__phone">{{ row.phone }}</div>
                  }
                </div>
                <div class="aging-card__total">{{ row.totalDue | taka }}</div>
              </div>
              <div class="aging-card__buckets">
                <span>0\u201330: {{ row.days0To30 | taka }}</span>
                <span>31\u201360: {{ row.days31To60 | taka }}</span>
                <span [class.aging-warn]="row.days60Plus > 0">
                  60+: {{ row.days60Plus | taka }}
                </span>
              </div>
            </button>
          }
        }
      </div>
    } @else if (loading()) {
      <app-data-table [columns]="columns" [rows]="[]" [loading]="true" />
    }
  } @else {
    @if (payable(); as pay) {
      <div class="summary-strip" aria-label="Payable grand totals">
        <div class="summary-strip__item summary-strip__item--primary">
          <span class="summary-strip__label">Total payable ({{ pay.grandTotals.partyCount }})</span>
          <span class="summary-strip__value">{{ pay.grandTotals.totalDue | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">0\u201330 days</span>
          <span class="summary-strip__value">{{ pay.grandTotals.days0To30 | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">31\u201360 days</span>
          <span class="summary-strip__value">{{ pay.grandTotals.days31To60 | taka }}</span>
        </div>
        <div class="summary-strip__item">
          <span class="summary-strip__label">60+ days</span>
          <span class="summary-strip__value summary-strip__value--warn">
            {{ pay.grandTotals.days60Plus | taka }}
          </span>
        </div>
      </div>

      @for (section of getPayableGroups(pay); track section.key) {
        <section class="payable-group">
          <header class="payable-group__header">
            <h2 class="payable-group__title">
              {{ section.label }}
              <app-badge tone="neutral">{{ section.group.totals.partyCount }}</app-badge>
            </h2>
            <div class="payable-group__total">
              Total: <strong>{{ section.group.totals.totalDue | taka }}</strong>
            </div>
          </header>

          <div class="aging-desktop">
            <app-data-table
              [columns]="columns"
              [rows]="section.group.items"
              [loading]="loading()"
              [clickable]="true"
              trackByKey="partyId"
              emptyTitle="No payables"
              emptyMessage="No outstanding balances in this group."
              (rowClick)="openPartyLedger($event)"
            />
          </div>

          <div class="aging-mobile">
            @if (!loading() && section.group.items.length === 0) {
              <app-empty-state
                title="No payables"
                message="No outstanding balances in this group."
              />
            } @else {
              @for (row of section.group.items; track row.partyId) {
                <button
                  type="button"
                  class="aging-card"
                  (click)="openPartyLedger(row)"
                >
                  <div class="aging-card__top">
                    <div>
                      <div class="aging-card__name">{{ row.partyName }}</div>
                      @if (row.phone) {
                        <div class="aging-card__phone">{{ row.phone }}</div>
                      }
                    </div>
                    <div class="aging-card__total">{{ row.totalDue | taka }}</div>
                  </div>
                  <div class="aging-card__buckets">
                    <span>0\u201330: {{ row.days0To30 | taka }}</span>
                    <span>31\u201360: {{ row.days31To60 | taka }}</span>
                    <span [class.aging-warn]="row.days60Plus > 0">
                      60+: {{ row.days60Plus | taka }}
                    </span>
                  </div>
                </button>
              }
            }
          </div>
        </section>
      }
    } @else if (loading()) {
      <app-data-table [columns]="columns" [rows]="[]" [loading]="true" />
    }
  }

  <ng-template #partyTpl let-row>
    <div class="party-cell">
      <span class="party-cell__name">{{ row.partyName }}</span>
      @if (row.phone) {
        <span class="party-cell__phone">{{ row.phone }}</span>
      }
    </div>
  </ng-template>

  <ng-template #bucket60Tpl let-row>
    <span [class.aging-warn]="row.days60Plus > 0" class="aging-num">
      {{ formatTakaValue(row.days60Plus) }}
    </span>
  </ng-template>

  <ng-template #totalDueTpl let-row>
    <span class="aging-total">{{ formatTakaValue(row.totalDue) }}</span>
  </ng-template>
</section>
`, styles: ["/* src/app/pages/ledger/aging/aging.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.aging-filters {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.aging-filters__field {\n  min-width: 170px;\n  flex: 1 1 170px;\n  max-width: 230px;\n}\n.aging-filters__field--wide {\n  max-width: 260px;\n}\n.aging-checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 38px;\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.aging-checkbox input {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--warn,\n.aging-warn {\n  color: var(--color-danger, #b42318);\n  font-weight: 600;\n}\n.aging-num {\n  font-variant-numeric: tabular-nums;\n}\n.aging-total {\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.party-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.party-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.party-cell__phone {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.payable-group {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.payable-group__header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.payable-group__title {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.payable-group__total {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.payable-group__total strong {\n  color: var(--color-ink);\n}\n.aging-mobile {\n  display: none;\n}\n@media (max-width: 768px) {\n  .aging-filters__field,\n  .aging-filters__field--wide {\n    max-width: none;\n  }\n  .summary-strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .aging-desktop {\n    display: none;\n  }\n  .aging-mobile {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .aging-card {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    width: 100%;\n    padding: var(--space-3);\n    text-align: left;\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n    cursor: pointer;\n  }\n  .aging-card__top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .aging-card__name {\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .aging-card__phone {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .aging-card__total {\n    font-size: 15px;\n    font-weight: 600;\n    color: var(--color-ink);\n    font-variant-numeric: tabular-nums;\n  }\n  .aging-card__buckets {\n    display: flex;\n    flex-wrap: wrap;\n    gap: var(--space-3);\n    font-size: 12px;\n    color: var(--color-muted);\n    font-variant-numeric: tabular-nums;\n  }\n}\n/*# sourceMappingURL=aging.component.css.map */\n"] }]
  }], null, { partyTpl: [{
    type: ViewChild,
    args: ["partyTpl", { static: true }]
  }], bucket60Tpl: [{
    type: ViewChild,
    args: ["bucket60Tpl", { static: true }]
  }], totalDueTpl: [{
    type: ViewChild,
    args: ["totalDueTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AgingComponent, { className: "AgingComponent", filePath: "src/app/pages/ledger/aging/aging.component.ts", lineNumber: 70 });
})();
export {
  AgingComponent
};
//# sourceMappingURL=chunk-YB4FCLJT.js.map
