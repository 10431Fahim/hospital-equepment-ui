import {
  WriteOffCancelDialogComponent
} from "./chunk-6JKVTJYT.js";
import {
  WriteOffService,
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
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

// src/app/pages/write-off/write-off-list/write-off-list.component.ts
var _c0 = ["reasonTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
var _c3 = () => ["stock", "create"];
var _c4 = () => ["stock", "cancel"];
function WriteOffListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 9);
    \u0275\u0275listener("clicked", function WriteOffListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNewWriteOff());
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275text(3, " New write-off ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function WriteOffListComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getReasonTone(row_r3.reason));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getReasonLabel(row_r3.reason), " ");
  }
}
function WriteOffListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getStatusTone(row_r4.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(row_r4.status), " ");
  }
}
function WriteOffListComponent_ng_template_9_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 14);
    \u0275\u0275listener("click", function WriteOffListComponent_ng_template_9_Conditional_5_ng_container_0_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const row_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelWriteOff(row_r6, $event));
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 15);
  }
}
function WriteOffListComponent_ng_template_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, WriteOffListComponent_ng_template_9_Conditional_5_ng_container_0_Template, 5, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c4));
  }
}
function WriteOffListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "button", 13);
    \u0275\u0275listener("click", function WriteOffListComponent_ng_template_9_Template_button_click_1_listener($event) {
      const row_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openDetail(row_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "View");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, WriteOffListComponent_ng_template_9_Conditional_5_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canCancelWriteOff(row_r6) ? 5 : -1);
  }
}
var WriteOffListComponent = class _WriteOffListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.writeOffService = inject(WriteOffService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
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
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.reasonFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = [
      {
        key: "reason",
        label: "Reason",
        placeholder: "All reasons",
        options: [
          { label: "All reasons", value: "" },
          { label: "Damaged", value: "damaged" },
          { label: "Expired", value: "expired" },
          { label: "Other", value: "other" }
        ]
      },
      {
        key: "status",
        label: "Status",
        placeholder: "All statuses",
        options: [
          { label: "All statuses", value: "" },
          { label: "Posted", value: "posted" },
          { label: "Cancelled", value: "cancelled" }
        ]
      }
    ];
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    this.loadWriteOffs();
  }
  buildColumns() {
    const cols = [
      {
        key: "writeOffNo",
        label: "Write-off no"
      },
      {
        key: "date",
        label: "Date",
        type: "date"
      },
      {
        key: "reason",
        label: "Reason",
        cellTemplate: this.reasonTpl
      },
      {
        key: "lines",
        label: "Qty",
        align: "right",
        formatter: (row) => String(getWriteOffTotalQty(row))
      }
    ];
    if (this.canSeeCost()) {
      cols.push({
        key: "totalLoss",
        label: "Loss value",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(row.totalLoss ?? 0)
      });
    }
    cols.push({
      key: "note",
      label: "Note",
      hideOnMobile: true,
      formatter: (row) => row.note || "\u2014"
    }, {
      key: "status",
      label: "Status",
      cellTemplate: this.statusTpl
    }, {
      key: "actions",
      label: "Actions",
      align: "right",
      cellTemplate: this.actionsTpl
    });
    this.columns = cols;
  }
  loadWriteOffs() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.reasonFilter) {
      filter.reason = this.reasonFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }
    this.writeOffService.getAllWriteOffs(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.rows.set(res.data);
          this.totalCount.set(res.count ?? res.data.length);
        } else {
          this.rows.set([]);
          this.totalCount.set(0);
        }
      },
      error: () => {
        this.loading.set(false);
        this.rows.set([]);
        this.totalCount.set(0);
        this.uiService.error("Could not load write-offs");
      }
    });
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.reasonFilter = state.selectValues["reason"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadWriteOffs();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadWriteOffs();
  }
  openNewWriteOff() {
    void this.router.navigate(["/stock/write-offs/new"]);
  }
  openDetail(row) {
    void this.router.navigate(["/stock/write-offs", row._id]);
  }
  canCancelWriteOff(row) {
    return row.status === "posted";
  }
  cancelWriteOff(row, event) {
    event.stopPropagation();
    if (!this.canCancelWriteOff(row)) {
      return;
    }
    const dialogRef = this.dialog.open(WriteOffCancelDialogComponent, {
      data: {
        writeOffNo: row.writeOffNo
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.writeOffService.cancelWriteOff(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Write-off cancelled");
            this.loadWriteOffs();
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
  getReasonLabel(reason) {
    return getWriteOffReasonLabel(reason);
  }
  getReasonTone(reason) {
    return getWriteOffReasonTone(reason);
  }
  getStatusLabel(status) {
    return getWriteOffStatusLabel(status);
  }
  getStatusTone(status) {
    return getWriteOffStatusTone(status);
  }
  static {
    this.\u0275fac = function WriteOffListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WriteOffListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WriteOffListComponent, selectors: [["app-write-off-list"]], viewQuery: function WriteOffListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.reasonTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 12, vars: 12, consts: [["reasonTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Write-offs", "subtitle", "Record damaged, expired, or lost stock and cancel posted write-offs"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by write-off no or note", 3, "filterChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No write-offs found", "emptyMessage", "No write-offs match the current filters. Try clearing filters or record a new write-off.", 3, "rowClick", "columns", "rows", "loading", "clickableRows"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "wo-actions"], ["type", "button", "title", "View write-off", "aria-label", "View write-off", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Cancel write-off", "aria-label", "Cancel write-off", 1, "icon-btn", "icon-btn--danger", 3, "click"]], template: function WriteOffListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 3)(1, "app-page-header", 4);
        \u0275\u0275template(2, WriteOffListComponent_ng_container_2_Template, 4, 2, "ng-container", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 6);
        \u0275\u0275listener("filterChange", function WriteOffListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "app-data-table", 7);
        \u0275\u0275listener("rowClick", function WriteOffListComponent_Template_app_data_table_rowClick_4_listener($event) {
          return ctx.openDetail($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, WriteOffListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, WriteOffListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(9, WriteOffListComponent_ng_template_9_Template, 6, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(11, "app-pagination", 8);
        \u0275\u0275listener("pageChange", function WriteOffListComponent_Template_app_pagination_pageChange_11_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(11, _c3));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading())("clickableRows", true);
        \u0275\u0275advance(7);
        \u0275\u0275property("currentPage", ctx.currentPage())("pageSize", ctx.pageSize())("totalCount", ctx.totalCount());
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wo-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.icon-btn--danger[_ngcontent-%COMP%]:hover {\n  background-color: rgba(176, 58, 46, 0.08);\n}\n/*# sourceMappingURL=write-off-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WriteOffListComponent, [{
    type: Component,
    args: [{ selector: "app-write-off-list", standalone: true, imports: [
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
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Write-offs"
    subtitle="Record damaged, expired, or lost stock and cancel posted write-offs"
  >
    <ng-container *appCan="['stock', 'create']">
      <app-button variant="primary" (clicked)="openNewWriteOff()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        New write-off
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by write-off no or note"
    [showDateRange]="true"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    [clickableRows]="true"
    emptyTitle="No write-offs found"
    emptyMessage="No write-offs match the current filters. Try clearing filters or record a new write-off."
    (rowClick)="openDetail($event)"
  />

  <ng-template #reasonTpl let-row>
    <app-badge [tone]="getReasonTone(row.reason)">
      {{ getReasonLabel(row.reason) }}
    </app-badge>
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="getStatusTone(row.status)">
      {{ getStatusLabel(row.status) }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="wo-actions">
      <button
        type="button"
        class="icon-btn"
        title="View write-off"
        aria-label="View write-off"
        (click)="openDetail(row); $event.stopPropagation()"
      >
        <lucide-icon [img]="EyeIcon" [size]="15" />
        <span>View</span>
      </button>

      @if (canCancelWriteOff(row)) {
        <ng-container *appCan="['stock', 'cancel']">
          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Cancel write-off"
            aria-label="Cancel write-off"
            (click)="cancelWriteOff(row, $event)"
          >
            <lucide-icon [img]="XCircleIcon" [size]="15" />
            <span>Cancel</span>
          </button>
        </ng-container>
      }
    </div>
  </ng-template>

  <app-pagination
    [currentPage]="currentPage()"
    [pageSize]="pageSize()"
    [totalCount]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</section>
`, styles: ["/* src/app/pages/write-off/write-off-list/write-off-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wo-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n.icon-btn--danger:hover {\n  background-color: rgba(176, 58, 46, 0.08);\n}\n/*# sourceMappingURL=write-off-list.component.css.map */\n"] }]
  }], null, { reasonTpl: [{
    type: ViewChild,
    args: ["reasonTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WriteOffListComponent, { className: "WriteOffListComponent", filePath: "src/app/pages/write-off/write-off-list/write-off-list.component.ts", lineNumber: 70 });
})();
export {
  WriteOffListComponent
};
//# sourceMappingURL=chunk-ZFDUVUIY.js.map
