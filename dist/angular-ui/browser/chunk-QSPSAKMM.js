import {
  SalesReturnService
} from "./chunk-AQFNUMZB.js";
import {
  SalesCaseCancelDialogComponent
} from "./chunk-I2Y77BNH.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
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
import {
  formatDateDMY,
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  CircleX,
  Eye,
  LucideAngularComponent,
  LucideAngularModule,
  Plus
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/sales-return/sales-return-list/sales-return-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["cases", "create"];
function SalesReturnListComponent_app_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 8);
    \u0275\u0275listener("clicked", function SalesReturnListComponent_app_button_2_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew());
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "New return");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function SalesReturnListComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275property("tone", row_r3.status === "posted" ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r3.status === "posted" ? "Posted" : "Cancelled", " ");
  }
}
function SalesReturnListComponent_ng_template_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 14);
    \u0275\u0275listener("clicked", function SalesReturnListComponent_ng_template_8_Conditional_3_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r6);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelReturn(row_r5));
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 15);
  }
}
function SalesReturnListComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275listener("click", function SalesReturnListComponent_ng_template_8_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "app-button", 12);
    \u0275\u0275listener("clicked", function SalesReturnListComponent_ng_template_8_Template_app_button_clicked_1_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCase(row_r5));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, SalesReturnListComponent_ng_template_8_Conditional_3_Template, 2, 2, "app-button", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCancelPerm() && row_r5.status === "posted" ? 3 : -1);
  }
}
var SalesReturnListComponent = class _SalesReturnListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.salesReturnService = inject(SalesReturnService);
    this.hospitalService = inject(HospitalService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.EyeIcon = Eye;
    this.XCircleIcon = CircleX;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hospitals = signal([], ...ngDevMode ? [{ debugName: "hospitals" }] : (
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
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.hospitalFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.canCancelPerm = computed(() => this.permissionService.can("cases", "cancel"), ...ngDevMode ? [{ debugName: "canCancelPerm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => [
      {
        key: "hospital",
        label: "Hospital",
        placeholder: "All hospitals",
        options: [...this.hospitals()].sort((a, b) => a.name.localeCompare(b.name)).map((h) => ({ value: h._id, label: h.shortName || h.name }))
      },
      {
        key: "status",
        label: "Status",
        placeholder: "All statuses",
        options: [
          { value: "posted", label: "Posted" },
          { value: "cancelled", label: "Cancelled" }
        ]
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      {
        key: "creditNoteNo",
        label: "Credit note",
        accessor: (r) => r.creditNoteNo,
        width: "140px"
      },
      {
        key: "date",
        label: "Date",
        accessor: (r) => formatDateDMY(r.date),
        width: "110px"
      },
      {
        key: "caseNo",
        label: "Case",
        accessor: (r) => typeof r.case === "string" ? r.case : r.case?.caseNo || "\u2014",
        width: "130px"
      },
      {
        key: "hospital",
        label: "Hospital",
        accessor: (r) => typeof r.hospital === "string" ? r.hospital : r.hospital?.shortName || r.hospital?.name || "\u2014"
      },
      {
        key: "reason",
        label: "Reason",
        accessor: (r) => r.reason || "\u2014"
      },
      {
        key: "creditAmount",
        label: "Credit amount",
        align: "right",
        numeric: true,
        accessor: (r) => formatTaka(r.creditAmount ?? 0),
        width: "130px"
      },
      {
        key: "status",
        label: "Status",
        cellTemplate: this.statusTpl,
        width: "105px"
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl,
        width: "100px"
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.hospitalService.getAllHospitals({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => this.hospitals.set(res.data ?? [])
    });
    this.loadReturns();
  }
  loadReturns() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search.trim())
      filter.search = this.search.trim();
    if (this.hospitalFilter)
      filter.hospital = this.hospitalFilter;
    if (this.statusFilter)
      filter.status = this.statusFilter;
    if (this.startDate)
      filter.startDate = this.startDate;
    if (this.endDate)
      filter.endDate = this.endDate;
    this.salesReturnService.getAllSalesReturns(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalCount.set(res.count ?? res.data?.length ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load sales returns.");
      }
    });
  }
  onFiltersChange(state) {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.hospitalFilter = state.selectValues["hospital"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.currentPage.set(1);
    this.loadReturns();
  }
  onClearFilters() {
    this.search = "";
    this.startDate = "";
    this.endDate = "";
    this.hospitalFilter = "";
    this.statusFilter = "";
    this.currentPage.set(1);
    this.loadReturns();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadReturns();
  }
  openNew() {
    this.router.navigate(["/sales/returns/new"]);
  }
  openCase(row) {
    const caseId = typeof row.case === "string" ? row.case : row.case?._id;
    if (caseId) {
      this.router.navigate(["/sales/cases", caseId]);
    }
  }
  cancelReturn(row) {
    const dialogRef = this.dialog.open(SalesCaseCancelDialogComponent, {
      data: {
        title: "Cancel sales return",
        itemLabel: row.creditNoteNo,
        message: "Cancelling reverses the stock return and credit note.",
        keepLabel: "Keep return",
        confirmLabel: "Cancel return"
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.salesReturnService.cancelSalesReturn(row._id, result.reason).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Sales return cancelled.");
            this.loadReturns();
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
  static {
    this.\u0275fac = function SalesReturnListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesReturnListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesReturnListComponent, selectors: [["app-sales-return-list"]], viewQuery: function SalesReturnListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 11, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Sales returns", "subtitle", "Credit notes and stock returned from cases"], ["variant", "primary", 3, "clicked", 4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Credit note or reason...", 3, "filtersChange", "cleared", "showDateRange", "selects"], ["emptyTitle", "No sales returns found", "emptyDescription", "Returns recorded from sales cases appear here.", 3, "rowClick", "columns", "rows", "loading", "clickableRows"], [3, "pageChange", "page", "pageSize", "total"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "row-actions", 3, "click"], ["variant", "ghost", "size", "sm", "title", "View case", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Cancel return"], ["variant", "ghost", "size", "sm", "title", "Cancel return", 3, "clicked"]], template: function SalesReturnListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, SalesReturnListComponent_app_button_2_Template, 4, 2, "app-button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filtersChange", function SalesReturnListComponent_Template_app_filter_row_filtersChange_3_listener($event) {
          return ctx.onFiltersChange($event);
        })("cleared", function SalesReturnListComponent_Template_app_filter_row_cleared_3_listener() {
          return ctx.onClearFilters();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "app-data-table", 6);
        \u0275\u0275listener("rowClick", function SalesReturnListComponent_Template_app_data_table_rowClick_4_listener($event) {
          return ctx.openCase($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function SalesReturnListComponent_Template_app_pagination_pageChange_5_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, SalesReturnListComponent_ng_template_6_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(8, SalesReturnListComponent_ng_template_8_Template, 4, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(10, _c2));
        \u0275\u0275advance();
        \u0275\u0275property("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("clickableRows", true);
        \u0275\u0275advance();
        \u0275\u0275property("page", ctx.currentPage())("pageSize", ctx.pageSize())("total", ctx.totalCount());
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
      BadgeComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=sales-return-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesReturnListComponent, [{
    type: Component,
    args: [{ selector: "app-sales-return-list", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <app-page-header
    title="Sales returns"
    subtitle="Credit notes and stock returned from cases"
  >
    <app-button
      *appCan="['cases', 'create']"
      variant="primary"
      (clicked)="openNew()"
    >
      <lucide-icon [img]="PlusIcon" [size]="16" />
      <span>New return</span>
    </app-button>
  </app-page-header>

  <app-filter-row
    searchLabel="Search"
    searchPlaceholder="Credit note or reason..."
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filtersChange)="onFiltersChange($event)"
    (cleared)="onClearFilters()"
  />

  <app-data-table
    [columns]="columns()"
    [rows]="rows()"
    [loading]="loading()"
    [clickableRows]="true"
    emptyTitle="No sales returns found"
    emptyDescription="Returns recorded from sales cases appear here."
    (rowClick)="openCase($event)"
  />

  <app-pagination
    [page]="currentPage()"
    [pageSize]="pageSize()"
    [total]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</div>

<ng-template #statusTpl let-row>
  <app-badge [tone]="row.status === 'posted' ? 'positive' : 'neutral'">
    {{ row.status === 'posted' ? 'Posted' : 'Cancelled' }}
  </app-badge>
</ng-template>

<ng-template #actionsTpl let-row>
  <div class="row-actions" (click)="$event.stopPropagation()">
    <app-button
      variant="ghost"
      size="sm"
      title="View case"
      (clicked)="openCase(row)"
    >
      <lucide-icon [img]="EyeIcon" [size]="15" />
    </app-button>
    @if (canCancelPerm() && row.status === 'posted') {
      <app-button
        variant="ghost"
        size="sm"
        title="Cancel return"
        (clicked)="cancelReturn(row)"
      >
        <lucide-icon [img]="XCircleIcon" [size]="15" />
      </app-button>
    }
  </div>
</ng-template>
`, styles: ["/* angular:styles/component:scss;690dd307f113fc72348583c24a1e44fb7d77f36f28ca27460d6d715d27c09717;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/sales-return/sales-return-list/sales-return-list.component.ts */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=sales-return-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesReturnListComponent, { className: "SalesReturnListComponent", filePath: "src/app/pages/sales-return/sales-return-list/sales-return-list.component.ts", lineNumber: 78 });
})();
export {
  SalesReturnListComponent
};
//# sourceMappingURL=chunk-QSPSAKMM.js.map
