import {
  SettlementCancelDialogComponent
} from "./chunk-K5EBFNE2.js";
import {
  SETTLEMENT_STATUS_OPTIONS,
  SETTLEMENT_TYPE_OPTIONS,
  SettlementService,
  getSettlementAccountName,
  getSettlementAdvanceAmount,
  getSettlementNo,
  getSettlementPartyName,
  getSettlementStatusLabel,
  getSettlementStatusTone,
  getSettlementType,
  getSettlementTypeLabel
} from "./chunk-ZNE6U2PW.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  DataTableComponent,
  FilterRowComponent,
  PaginationComponent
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
  ArrowDownLeft,
  ArrowUpRight,
  CircleX,
  Eye,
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
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/settlement/settlement-list/settlement-list.component.ts
var _c0 = ["typeTpl"];
var _c1 = ["amountTpl"];
var _c2 = ["statusTpl"];
var _c3 = ["actionsTpl"];
function SettlementListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 11);
    \u0275\u0275listener("clicked", function SettlementListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew("collect-hospital"));
    });
    \u0275\u0275element(2, "lucide-icon", 12);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Collect from hospital");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-button", 13);
    \u0275\u0275listener("clicked", function SettlementListComponent_ng_container_2_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew("pay-supplier"));
    });
    \u0275\u0275element(6, "lucide-icon", 12);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Pay supplier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "app-button", 13);
    \u0275\u0275listener("clicked", function SettlementListComponent_ng_container_2_Template_app_button_clicked_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew("pay-doctor"));
    });
    \u0275\u0275element(10, "lucide-icon", 12);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Pay doctor");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "app-button", 13);
    \u0275\u0275listener("clicked", function SettlementListComponent_ng_container_2_Template_app_button_clicked_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew("pay-technician"));
    });
    \u0275\u0275element(14, "lucide-icon", 12);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Pay technician");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.ArrowDownLeftIcon)("size", 16);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.ArrowUpRightIcon)("size", 16);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.ArrowUpRightIcon)("size", 16);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.ArrowUpRightIcon)("size", 16);
  }
}
function SettlementListComponent_ng_template_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 15);
  }
}
function SettlementListComponent_ng_template_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 16);
  }
}
function SettlementListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275conditionalCreate(1, SettlementListComponent_ng_template_7_Conditional_1_Template, 1, 0, "span", 15)(2, SettlementListComponent_ng_template_7_Conditional_2_Template, 1, 0, "span", 16);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getSettlementType(row_r3) === "collect-hospital" ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getSettlementTypeLabel(row_r3));
  }
}
function SettlementListComponent_ng_template_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Advance: ", \u0275\u0275pipeBind1(2, 1, ctx_r1.getSettlementAdvanceAmount(row_r4)), " ");
  }
}
function SettlementListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SettlementListComponent_ng_template_9_Conditional_4_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, row_r4.amount));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getSettlementAdvanceAmount(row_r4) > 0 ? 4 : -1);
  }
}
function SettlementListComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getSettlementStatusTone(row_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSettlementStatusLabel(row_r5.status), " ");
  }
}
function SettlementListComponent_ng_template_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 22);
    \u0275\u0275listener("clicked", function SettlementListComponent_ng_template_13_Conditional_5_Template_app_button_clicked_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelSettlement(row_r7, $event));
    });
    \u0275\u0275element(1, "lucide-icon", 12);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 14);
  }
}
function SettlementListComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "app-button", 22);
    \u0275\u0275listener("clicked", function SettlementListComponent_ng_template_13_Template_app_button_clicked_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openDetail(row_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(2, "lucide-icon", 12);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "View");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, SettlementListComponent_ng_template_13_Conditional_5_Template, 4, 2, "app-button", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r7.status === "posted" && ctx_r1.canCancel() ? 5 : -1);
  }
}
var SettlementListComponent = class _SettlementListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.settlementService = inject(SettlementService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowDownLeftIcon = ArrowDownLeft;
    this.ArrowUpRightIcon = ArrowUpRight;
    this.EyeIcon = Eye;
    this.XCircleIcon = CircleX;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageSize = signal(20, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalItems = signal(0, ...ngDevMode ? [{ debugName: "totalItems" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = signal("", ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    ));
    this.fromDate = signal("", ...ngDevMode ? [{ debugName: "fromDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.toDate = signal("", ...ngDevMode ? [{ debugName: "toDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.typeFilter = signal("", ...ngDevMode ? [{ debugName: "typeFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.statusFilter = signal("", ...ngDevMode ? [{ debugName: "statusFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => this.permissionService.can("collectionsPayments", "cancel"), ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => [
      {
        key: "type",
        label: "Type",
        placeholder: "All types",
        options: SETTLEMENT_TYPE_OPTIONS,
        value: this.typeFilter()
      },
      {
        key: "status",
        label: "Status",
        placeholder: "All statuses",
        options: SETTLEMENT_STATUS_OPTIONS,
        value: this.statusFilter()
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      {
        key: "settlementNo",
        label: "Voucher no",
        width: "120px",
        formatter: (row) => getSettlementNo(row)
      },
      {
        key: "date",
        label: "Date",
        type: "date",
        width: "110px"
      },
      {
        key: "type",
        label: "Type",
        cellTemplate: this.typeTpl
      },
      {
        key: "party",
        label: "Party",
        formatter: (row) => getSettlementPartyName(row)
      },
      {
        key: "account",
        label: "Account",
        hideOnMobile: true,
        formatter: (row) => getSettlementAccountName(row)
      },
      {
        key: "method",
        label: "Method",
        hideOnMobile: true,
        formatter: (row) => row.method || "\u2014"
      },
      {
        key: "amount",
        label: "Amount",
        type: "money",
        align: "right",
        cellTemplate: this.amountTpl
      },
      {
        key: "status",
        label: "Status",
        width: "105px",
        cellTemplate: this.statusTpl
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        width: "140px",
        cellTemplate: this.actionsTpl
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.getSettlementType = getSettlementType;
    this.getSettlementTypeLabel = getSettlementTypeLabel;
    this.getSettlementStatusTone = getSettlementStatusTone;
    this.getSettlementStatusLabel = getSettlementStatusLabel;
    this.getSettlementAdvanceAmount = getSettlementAdvanceAmount;
  }
  ngOnInit() {
    this.loadSettlements();
  }
  loadSettlements() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    const s = this.search().trim();
    if (s)
      filter.search = s;
    if (this.fromDate())
      filter.from = this.fromDate();
    if (this.toDate())
      filter.to = this.toDate();
    if (this.typeFilter())
      filter.type = this.typeFilter();
    if (this.statusFilter()) {
      filter.status = this.statusFilter();
    }
    this.settlementService.getAllSettlements(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalItems.set(res.count ?? res.data?.length ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load collections and payments.");
      }
    });
  }
  onFiltersChange(state) {
    this.search.set(state.search);
    this.fromDate.set(state.fromDate);
    this.toDate.set(state.toDate);
    this.typeFilter.set(state.selectValues["type"] || "");
    this.statusFilter.set(state.selectValues["status"] || "");
    this.currentPage.set(1);
    this.loadSettlements();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadSettlements();
  }
  openNew(type) {
    void this.router.navigate(["/money/collections-payments/new"], {
      queryParams: { type }
    });
  }
  openDetail(row) {
    void this.router.navigate(["/money/collections-payments", row._id]);
  }
  cancelSettlement(row, event) {
    event.stopPropagation();
    if (row.status !== "posted" || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(SettlementCancelDialogComponent, {
      data: {
        settlementNo: getSettlementNo(row),
        partyName: getSettlementPartyName(row)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.settlementService.cancelSettlement(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Settlement cancelled.");
            this.loadSettlements();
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
  static {
    this.\u0275fac = function SettlementListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettlementListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettlementListComponent, selectors: [["app-settlement-list"]], viewQuery: function SettlementListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.typeTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.amountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 15, vars: 11, consts: [["typeTpl", ""], ["amountTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "settlement-list-page"], ["title", "Collections and payments", "subtitle", "Collect from hospitals and pay suppliers, doctors, and technicians against open documents"], [4, "appCan"], [1, "surface-card"], ["searchPlaceholder", "Search voucher no, party, reference...", 3, "filtersChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No collections or payments yet", "emptyMessage", "Record a hospital collection or party payment to allocate against open documents.", 3, "rowClick", "columns", "rows", "loading", "clickable"], [3, "pageChange", "totalCount", "currentPage", "pageSize"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["variant", "secondary", 3, "clicked"], [1, "type-cell"], ["aria-hidden", "true", 1, "type-dot", "type-dot--in"], ["aria-hidden", "true", 1, "type-dot", "type-dot--out"], [1, "amount-cell"], [1, "tabular", "amount-cell__main"], [1, "amount-cell__sub", "tabular"], [3, "tone"], [1, "row-actions"], ["variant", "ghost", "size", "sm", 3, "clicked"], ["variant", "ghost", "size", "sm"]], template: function SettlementListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4)(1, "app-page-header", 5);
        \u0275\u0275template(2, SettlementListComponent_ng_container_2_Template, 17, 8, "ng-container", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "section", 7)(4, "app-filter-row", 8);
        \u0275\u0275listener("filtersChange", function SettlementListComponent_Template_app_filter_row_filtersChange_4_listener($event) {
          return ctx.onFiltersChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "app-data-table", 9);
        \u0275\u0275listener("rowClick", function SettlementListComponent_Template_app_data_table_rowClick_5_listener($event) {
          return ctx.openDetail($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "app-pagination", 10);
        \u0275\u0275listener("pageChange", function SettlementListComponent_Template_app_pagination_pageChange_6_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, SettlementListComponent_ng_template_7_Template, 5, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(9, SettlementListComponent_ng_template_9_Template, 5, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(11, SettlementListComponent_ng_template_11_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(13, SettlementListComponent_ng_template_13_Template, 6, 3, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", "collectionsPayments:create");
        \u0275\u0275advance(2);
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("clickable", true);
        \u0275\u0275advance();
        \u0275\u0275property("totalCount", ctx.totalItems())("currentPage", ctx.currentPage())("pageSize", ctx.pageSize());
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent,
      TakaPipe
    ], styles: ["\n.settlement-list-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.type-cell[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.type-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.type-dot--in[_ngcontent-%COMP%] {\n  background-color: var(--color-positive);\n}\n.type-dot--out[_ngcontent-%COMP%] {\n  background-color: var(--color-warning);\n}\n.amount-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n}\n.amount-cell__main[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.amount-cell__sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=settlement-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettlementListComponent, [{
    type: Component,
    args: [{ selector: "app-settlement-list", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="settlement-list-page">
  <app-page-header
    title="Collections and payments"
    subtitle="Collect from hospitals and pay suppliers, doctors, and technicians against open documents"
  >
    <ng-container *appCan="'collectionsPayments:create'">
      <app-button variant="primary" (clicked)="openNew('collect-hospital')">
        <lucide-icon [img]="ArrowDownLeftIcon" [size]="16" />
        <span>Collect from hospital</span>
      </app-button>
      <app-button variant="secondary" (clicked)="openNew('pay-supplier')">
        <lucide-icon [img]="ArrowUpRightIcon" [size]="16" />
        <span>Pay supplier</span>
      </app-button>
      <app-button variant="secondary" (clicked)="openNew('pay-doctor')">
        <lucide-icon [img]="ArrowUpRightIcon" [size]="16" />
        <span>Pay doctor</span>
      </app-button>
      <app-button variant="secondary" (clicked)="openNew('pay-technician')">
        <lucide-icon [img]="ArrowUpRightIcon" [size]="16" />
        <span>Pay technician</span>
      </app-button>
    </ng-container>
  </app-page-header>

  <section class="surface-card">
    <app-filter-row
      [showSearch]="true"
      searchPlaceholder="Search voucher no, party, reference..."
      [showDateRange]="true"
      [selects]="filterSelects()"
      (filtersChange)="onFiltersChange($event)"
    />

    <app-data-table
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [clickable]="true"
      emptyTitle="No collections or payments yet"
      emptyMessage="Record a hospital collection or party payment to allocate against open documents."
      (rowClick)="openDetail($event)"
    />

    <app-pagination
      [totalCount]="totalItems()"
      [currentPage]="currentPage()"
      [pageSize]="pageSize()"
      (pageChange)="onPageChange($event)"
    />
  </section>
</div>

<ng-template #typeTpl let-row>
  <span class="type-cell">
    @if (getSettlementType(row) === 'collect-hospital') {
      <span class="type-dot type-dot--in" aria-hidden="true"></span>
    } @else {
      <span class="type-dot type-dot--out" aria-hidden="true"></span>
    }
    <span>{{ getSettlementTypeLabel(row) }}</span>
  </span>
</ng-template>

<ng-template #amountTpl let-row>
  <div class="amount-cell">
    <span class="tabular amount-cell__main">{{ row.amount | taka }}</span>
    @if (getSettlementAdvanceAmount(row) > 0) {
      <span class="amount-cell__sub tabular">
        Advance: {{ getSettlementAdvanceAmount(row) | taka }}
      </span>
    }
  </div>
</ng-template>

<ng-template #statusTpl let-row>
  <app-badge [tone]="getSettlementStatusTone(row.status)">
    {{ getSettlementStatusLabel(row.status) }}
  </app-badge>
</ng-template>

<ng-template #actionsTpl let-row>
  <div class="row-actions">
    <app-button
      variant="ghost"
      size="sm"
      (clicked)="openDetail(row); $event.stopPropagation()"
    >
      <lucide-icon [img]="EyeIcon" [size]="14" />
      <span>View</span>
    </app-button>

    @if (row.status === 'posted' && canCancel()) {
      <app-button
        variant="ghost"
        size="sm"
        (clicked)="cancelSettlement(row, $event)"
      >
        <lucide-icon [img]="XCircleIcon" [size]="14" />
        <span>Cancel</span>
      </app-button>
    }
  </div>
</ng-template>
`, styles: ["/* src/app/pages/settlement/settlement-list/settlement-list.component.scss */\n.settlement-list-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.type-cell {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.type-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.type-dot--in {\n  background-color: var(--color-positive);\n}\n.type-dot--out {\n  background-color: var(--color-warning);\n}\n.amount-cell {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n}\n.amount-cell__main {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.amount-cell__sub {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=settlement-list.component.css.map */\n"] }]
  }], null, { typeTpl: [{
    type: ViewChild,
    args: ["typeTpl", { static: true }]
  }], amountTpl: [{
    type: ViewChild,
    args: ["amountTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettlementListComponent, { className: "SettlementListComponent", filePath: "src/app/pages/settlement/settlement-list/settlement-list.component.ts", lineNumber: 82 });
})();
export {
  SettlementListComponent
};
//# sourceMappingURL=chunk-C5EAABAC.js.map
