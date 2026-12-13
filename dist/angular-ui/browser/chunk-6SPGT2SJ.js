import {
  SalesCaseCancelDialogComponent
} from "./chunk-I2Y77BNH.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  QuotationService
} from "./chunk-HGLYQGIW.js";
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
  CircleArrowRight,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus,
  Printer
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
  Router,
  TitleCasePipe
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
  ɵɵpipe,
  ɵɵpipeBind1,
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

// src/app/pages/quotation/quotation-list/quotation-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["cases", "create"];
function QuotationListComponent_app_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 8);
    \u0275\u0275listener("clicked", function QuotationListComponent_app_button_2_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew());
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "New quotation");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function QuotationListComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getStatusTone(row_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, row_r3.status), " ");
  }
}
function QuotationListComponent_ng_template_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 16);
    \u0275\u0275listener("clicked", function QuotationListComponent_ng_template_8_Conditional_1_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r5);
      const row_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.convertToCase(row_r6));
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Convert to case");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.ArrowRightCircleIcon)("size", 14);
  }
}
function QuotationListComponent_ng_template_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 17);
    \u0275\u0275listener("clicked", function QuotationListComponent_ng_template_8_Conditional_4_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r7);
      const row_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r6));
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 15);
  }
}
function QuotationListComponent_ng_template_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 18);
    \u0275\u0275listener("clicked", function QuotationListComponent_ng_template_8_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r8);
      const row_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelQuotation(row_r6));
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
function QuotationListComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275listener("click", function QuotationListComponent_ng_template_8_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275conditionalCreate(1, QuotationListComponent_ng_template_8_Conditional_1_Template, 4, 2, "app-button", 12);
    \u0275\u0275elementStart(2, "app-button", 13);
    \u0275\u0275listener("clicked", function QuotationListComponent_ng_template_8_Template_app_button_clicked_2_listener() {
      const row_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openPrint(row_r6));
    });
    \u0275\u0275element(3, "lucide-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, QuotationListComponent_ng_template_8_Conditional_4_Template, 2, 2, "app-button", 14);
    \u0275\u0275conditionalCreate(5, QuotationListComponent_ng_template_8_Conditional_5_Template, 2, 2, "app-button", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCreate() && row_r6.status === "open" ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PrinterIcon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canEditPerm() && row_r6.status === "open" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCancelPerm() && row_r6.status === "open" ? 5 : -1);
  }
}
var QuotationListComponent = class _QuotationListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.quotationService = inject(QuotationService);
    this.hospitalService = inject(HospitalService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.PrinterIcon = Printer;
    this.PencilIcon = Pencil;
    this.XCircleIcon = CircleX;
    this.ArrowRightCircleIcon = CircleArrowRight;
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
    this.fromDate = "";
    this.toDate = "";
    this.canCreate = computed(() => this.permissionService.can("cases", "create"), ...ngDevMode ? [{ debugName: "canCreate" }] : (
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
          { value: "open", label: "Open" },
          { value: "converted", label: "Converted" },
          { value: "cancelled", label: "Cancelled" }
        ]
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      {
        key: "quotationNo",
        label: "Quotation no",
        accessor: (r) => r.quotationNo,
        width: "136px"
      },
      {
        key: "date",
        label: "Date",
        accessor: (r) => formatDateDMY(r.date),
        width: "108px"
      },
      {
        key: "validUntil",
        label: "Valid until",
        accessor: (r) => r.validUntil ? formatDateDMY(r.validUntil) : "\u2014",
        width: "108px"
      },
      {
        key: "hospital",
        label: "Hospital",
        accessor: (r) => typeof r.hospital === "string" ? r.hospital : r.hospital?.shortName || r.hospital?.name || "\u2014"
      },
      {
        key: "patient",
        label: "Patient",
        accessor: (r) => r.patientName || "\u2014"
      },
      {
        key: "total",
        label: "Total",
        align: "right",
        numeric: true,
        accessor: (r) => formatTaka(this.getTotalAmount(r)),
        width: "124px"
      },
      {
        key: "status",
        label: "Status",
        cellTemplate: this.statusTpl,
        width: "110px"
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl,
        width: "210px"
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
    this.loadQuotations();
  }
  loadQuotations() {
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
    if (this.fromDate)
      filter.fromDate = this.fromDate;
    if (this.toDate)
      filter.toDate = this.toDate;
    this.quotationService.getAllQuotations(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalCount.set(res.count ?? res.data?.length ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load quotations.");
      }
    });
  }
  onFiltersChange(state) {
    this.search = state.search;
    this.fromDate = state.fromDate;
    this.toDate = state.toDate;
    this.hospitalFilter = state.selectValues["hospital"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.currentPage.set(1);
    this.loadQuotations();
  }
  onClearFilters() {
    this.search = "";
    this.fromDate = "";
    this.toDate = "";
    this.hospitalFilter = "";
    this.statusFilter = "";
    this.currentPage.set(1);
    this.loadQuotations();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadQuotations();
  }
  openNew() {
    this.router.navigate(["/sales/quotations/new"]);
  }
  openEdit(row) {
    this.router.navigate(["/sales/quotations", row._id, "edit"]);
  }
  openPrint(row) {
    this.router.navigate(["/sales/quotations", row._id, "print"]);
  }
  convertToCase(row) {
    this.router.navigate(["/sales/cases/new"], {
      queryParams: { quotationId: row._id }
    });
  }
  cancelQuotation(row) {
    const dialogRef = this.dialog.open(SalesCaseCancelDialogComponent, {
      data: {
        title: "Cancel quotation",
        itemLabel: row.quotationNo,
        message: "Cancelled quotations cannot be edited or converted to cases.",
        keepLabel: "Keep quotation",
        confirmLabel: "Cancel quotation"
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.quotationService.cancelQuotation(row._id, result.reason).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Quotation cancelled.");
            this.loadQuotations();
          } else {
            this.uiService.error(res.message || "Could not cancel quotation.");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not cancel quotation.");
        }
      });
    });
  }
  getTotalAmount(row) {
    return (row.lines ?? []).reduce((sum, l) => sum + Number(l.quantity || 0) * Number(l.unitPrice || 0), 0);
  }
  getStatusTone(status) {
    switch (status) {
      case "open":
        return "accent";
      case "converted":
        return "positive";
      default:
        return "neutral";
    }
  }
  static {
    this.\u0275fac = function QuotationListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuotationListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuotationListComponent, selectors: [["app-quotation-list"]], viewQuery: function QuotationListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 11, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Quotations", "subtitle", "Price estimates for hospitals that can be converted to sales cases"], ["variant", "primary", 3, "clicked", 4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Quotation no or patient...", 3, "filtersChange", "cleared", "showDateRange", "selects"], ["emptyTitle", "No quotations found", "emptyDescription", "Create a quotation to print for a hospital or convert into a case.", 3, "emptyAction", "columns", "rows", "loading", "emptyActionLabel"], [3, "pageChange", "page", "pageSize", "total"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "row-actions", 3, "click"], ["variant", "secondary", "size", "sm", "title", "Convert to case"], ["variant", "ghost", "size", "sm", "title", "Print quotation", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Edit quotation"], ["variant", "ghost", "size", "sm", "title", "Cancel quotation"], ["variant", "secondary", "size", "sm", "title", "Convert to case", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Edit quotation", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Cancel quotation", 3, "clicked"]], template: function QuotationListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, QuotationListComponent_app_button_2_Template, 4, 2, "app-button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filtersChange", function QuotationListComponent_Template_app_filter_row_filtersChange_3_listener($event) {
          return ctx.onFiltersChange($event);
        })("cleared", function QuotationListComponent_Template_app_filter_row_cleared_3_listener() {
          return ctx.onClearFilters();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "app-data-table", 6);
        \u0275\u0275listener("emptyAction", function QuotationListComponent_Template_app_data_table_emptyAction_4_listener() {
          return ctx.openNew();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function QuotationListComponent_Template_app_pagination_pageChange_5_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, QuotationListComponent_ng_template_6_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(8, QuotationListComponent_ng_template_8_Template, 6, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(10, _c2));
        \u0275\u0275advance();
        \u0275\u0275property("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("emptyActionLabel", ctx.canCreate() ? "New quotation" : "");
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
      BadgeComponent,
      TitleCasePipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=quotation-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuotationListComponent, [{
    type: Component,
    args: [{ selector: "app-quotation-list", standalone: true, imports: [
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
    title="Quotations"
    subtitle="Price estimates for hospitals that can be converted to sales cases"
  >
    <app-button
      *appCan="['cases', 'create']"
      variant="primary"
      (clicked)="openNew()"
    >
      <lucide-icon [img]="PlusIcon" [size]="16" />
      <span>New quotation</span>
    </app-button>
  </app-page-header>

  <app-filter-row
    searchLabel="Search"
    searchPlaceholder="Quotation no or patient..."
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filtersChange)="onFiltersChange($event)"
    (cleared)="onClearFilters()"
  />

  <app-data-table
    [columns]="columns()"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No quotations found"
    emptyDescription="Create a quotation to print for a hospital or convert into a case."
    [emptyActionLabel]="canCreate() ? 'New quotation' : ''"
    (emptyAction)="openNew()"
  />

  <app-pagination
    [page]="currentPage()"
    [pageSize]="pageSize()"
    [total]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</div>

<ng-template #statusTpl let-row>
  <app-badge [tone]="getStatusTone(row.status)">
    {{ row.status | titlecase }}
  </app-badge>
</ng-template>

<ng-template #actionsTpl let-row>
  <div class="row-actions" (click)="$event.stopPropagation()">
    @if (canCreate() && row.status === 'open') {
      <app-button
        variant="secondary"
        size="sm"
        title="Convert to case"
        (clicked)="convertToCase(row)"
      >
        <lucide-icon [img]="ArrowRightCircleIcon" [size]="14" />
        <span>Convert to case</span>
      </app-button>
    }
    <app-button
      variant="ghost"
      size="sm"
      title="Print quotation"
      (clicked)="openPrint(row)"
    >
      <lucide-icon [img]="PrinterIcon" [size]="15" />
    </app-button>
    @if (canEditPerm() && row.status === 'open') {
      <app-button
        variant="ghost"
        size="sm"
        title="Edit quotation"
        (clicked)="openEdit(row)"
      >
        <lucide-icon [img]="PencilIcon" [size]="15" />
      </app-button>
    }
    @if (canCancelPerm() && row.status === 'open') {
      <app-button
        variant="ghost"
        size="sm"
        title="Cancel quotation"
        (clicked)="cancelQuotation(row)"
      >
        <lucide-icon [img]="XCircleIcon" [size]="15" />
      </app-button>
    }
  </div>
</ng-template>
`, styles: ["/* angular:styles/component:scss;690dd307f113fc72348583c24a1e44fb7d77f36f28ca27460d6d715d27c09717;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/quotation/quotation-list/quotation-list.component.ts */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=quotation-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuotationListComponent, { className: "QuotationListComponent", filePath: "src/app/pages/quotation/quotation-list/quotation-list.component.ts", lineNumber: 86 });
})();
export {
  QuotationListComponent
};
//# sourceMappingURL=chunk-6SPGT2SJ.js.map
