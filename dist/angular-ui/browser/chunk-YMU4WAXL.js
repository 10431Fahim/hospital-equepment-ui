import {
  canCancelSalesCase,
  canEditSalesCase,
  getCaseDoctorName,
  getCaseHospitalName,
  getCaseNo,
  getCasePaymentStatus,
  getCaseWarningLabel
} from "./chunk-KNBVO7HU.js";
import {
  SalesCaseCancelDialogComponent
} from "./chunk-I2Y77BNH.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  TechnicianService
} from "./chunk-VTZFBQY4.js";
import {
  SalesCaseService
} from "./chunk-QEU27IGH.js";
import {
  DoctorService
} from "./chunk-23AERSVM.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
  DataTableComponent,
  FilterRowComponent,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgModel,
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
  Pencil,
  Plus,
  TriangleAlert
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
  forkJoin,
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
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/sales-case/sales-case-list/sales-case-list.component.ts
var _c0 = ["caseNoTpl"];
var _c1 = ["patientTpl"];
var _c2 = ["collectedTpl"];
var _c3 = ["actionsTpl"];
var _c4 = () => ["cases", "create"];
function SalesCaseListComponent_app_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 15);
    \u0275\u0275listener("clicked", function SalesCaseListComponent_app_button_2_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openNew());
    });
    \u0275\u0275element(1, "lucide-icon", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "New case");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.PlusIcon)("size", 16);
  }
}
function SalesCaseListComponent_ng_template_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 19);
    \u0275\u0275text(1, "Cancelled");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseListComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, SalesCaseListComponent_ng_template_13_Conditional_3_Template, 2, 0, "app-badge", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getCaseNo(row_r4));
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.status === "cancelled" ? 3 : -1);
  }
}
function SalesCaseListComponent_ng_template_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", row_r5.patientId, ")");
  }
}
function SalesCaseListComponent_ng_template_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 23);
    \u0275\u0275element(1, "lucide-icon", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.AlertTriangleIcon)("size", 12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getCaseWarningLabel(row_r5));
  }
}
function SalesCaseListComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, SalesCaseListComponent_ng_template_15_Conditional_3_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SalesCaseListComponent_ng_template_15_Conditional_4_Template, 4, 3, "app-badge", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r5.patientName || "Unnamed patient", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r5.patientId ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((row_r5.warnings == null ? null : row_r5.warnings.length) ? 4 : -1);
  }
}
function SalesCaseListComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const pay_r7 = \u0275\u0275nextContext().getCasePaymentStatus(row_r6);
    \u0275\u0275property("tone", pay_r7.tone);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(pay_r7.label);
  }
}
function SalesCaseListComponent_ng_template_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 29);
    \u0275\u0275listener("clicked", function SalesCaseListComponent_ng_template_19_Conditional_3_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r10);
      const row_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openEdit(row_r9));
    });
    \u0275\u0275element(1, "lucide-icon", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.PencilIcon)("size", 15);
  }
}
function SalesCaseListComponent_ng_template_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 30);
    \u0275\u0275listener("clicked", function SalesCaseListComponent_ng_template_19_Conditional_4_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r11);
      const row_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelCase(row_r9));
    });
    \u0275\u0275element(1, "lucide-icon", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.XCircleIcon)("size", 15);
  }
}
function SalesCaseListComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275listener("click", function SalesCaseListComponent_ng_template_19_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "app-button", 26);
    \u0275\u0275listener("clicked", function SalesCaseListComponent_ng_template_19_Template_app_button_clicked_1_listener() {
      const row_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openDetail(row_r9));
    });
    \u0275\u0275element(2, "lucide-icon", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, SalesCaseListComponent_ng_template_19_Conditional_3_Template, 2, 2, "app-button", 27);
    \u0275\u0275conditionalCreate(4, SalesCaseListComponent_ng_template_19_Conditional_4_Template, 2, 2, "app-button", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r2.EyeIcon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canEditPerm() && ctx_r2.canEditSalesCase(row_r9) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canCancelPerm() && ctx_r2.canCancelSalesCase(row_r9) ? 4 : -1);
  }
}
var SalesCaseListComponent = class _SalesCaseListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.salesCaseService = inject(SalesCaseService);
    this.hospitalService = inject(HospitalService);
    this.doctorService = inject(DoctorService);
    this.technicianService = inject(TechnicianService);
    this.productService = inject(ProductService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.EyeIcon = Eye;
    this.PencilIcon = Pencil;
    this.XCircleIcon = CircleX;
    this.AlertTriangleIcon = TriangleAlert;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hospitals = signal([], ...ngDevMode ? [{ debugName: "hospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doctors = signal([], ...ngDevMode ? [{ debugName: "doctors" }] : (
      /* istanbul ignore next */
      []
    ));
    this.technicians = signal([], ...ngDevMode ? [{ debugName: "technicians" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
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
    this.lotNumberFilter = "";
    this.onlyWithWarnings = false;
    this.search = "";
    this.hospitalFilter = "";
    this.doctorFilter = "";
    this.technicianFilter = "";
    this.productFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.datePresets = [
      {
        id: "today",
        label: "Today",
        from: this.toIsoDate(/* @__PURE__ */ new Date()),
        to: this.toIsoDate(/* @__PURE__ */ new Date())
      },
      {
        id: "this-month",
        label: "This month",
        from: this.toIsoDate(new Date((/* @__PURE__ */ new Date()).getFullYear(), (/* @__PURE__ */ new Date()).getMonth(), 1)),
        to: this.toIsoDate(/* @__PURE__ */ new Date())
      }
    ];
    this.filterSelects = computed(() => [
      {
        key: "hospital",
        label: "Hospital",
        placeholder: "All hospitals",
        options: [...this.hospitals()].sort((a, b) => a.name.localeCompare(b.name)).map((h) => ({ value: h._id, label: h.shortName || h.name }))
      },
      {
        key: "doctor",
        label: "Doctor",
        placeholder: "All doctors",
        options: [...this.doctors()].sort((a, b) => a.name.localeCompare(b.name)).map((d) => ({ value: d._id, label: d.name }))
      },
      {
        key: "technician",
        label: "Technician",
        placeholder: "All technicians",
        options: [...this.technicians()].sort((a, b) => a.name.localeCompare(b.name)).map((t) => ({ value: t._id, label: t.name }))
      },
      {
        key: "product",
        label: "Product",
        placeholder: "All products",
        options: [...this.products()].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ value: p._id, label: p.name }))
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
        key: "caseNo",
        label: "Case no",
        cellTemplate: this.caseNoTpl,
        width: "130px"
      },
      {
        key: "date",
        label: "Date",
        accessor: (row) => formatDateDMY(row.date),
        width: "108px"
      },
      {
        key: "hospital",
        label: "Hospital",
        accessor: (row) => getCaseHospitalName(row)
      },
      {
        key: "patient",
        label: "Patient",
        cellTemplate: this.patientTpl
      },
      {
        key: "doctor",
        label: "Doctor",
        accessor: (row) => getCaseDoctorName(row)
      },
      {
        key: "officeAmount",
        label: "Amount",
        align: "right",
        numeric: true,
        accessor: (row) => formatTaka(row.officeAmount ?? 0),
        width: "124px"
      },
      {
        key: "collected",
        label: "Collected",
        cellTemplate: this.collectedTpl,
        width: "115px"
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl,
        width: "136px"
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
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
    this.getCaseNo = getCaseNo;
    this.getCasePaymentStatus = getCasePaymentStatus;
    this.getCaseWarningLabel = getCaseWarningLabel;
    this.canEditSalesCase = canEditSalesCase;
    this.canCancelSalesCase = canCancelSalesCase;
  }
  ngOnInit() {
    this.loadReferenceData();
    this.loadCases();
  }
  loadReferenceData() {
    forkJoin({
      hospitals: this.hospitalService.getAllHospitals({ page: 1, pageSize: 200 }),
      doctors: this.doctorService.getAllDoctors({ page: 1, pageSize: 200 }),
      technicians: this.technicianService.getAllTechnicians({
        page: 1,
        pageSize: 200
      }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ hospitals, doctors, technicians, products }) => {
        this.hospitals.set(hospitals.data ?? []);
        this.doctors.set(doctors.data ?? []);
        this.technicians.set(technicians.data ?? []);
        this.products.set(products.data ?? []);
      },
      error: () => {
      }
    });
  }
  loadCases() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search.trim())
      filter.search = this.search.trim();
    if (this.hospitalFilter)
      filter.hospital = this.hospitalFilter;
    if (this.doctorFilter)
      filter.doctor = this.doctorFilter;
    if (this.technicianFilter)
      filter.technician = this.technicianFilter;
    if (this.productFilter)
      filter.product = this.productFilter;
    if (this.lotNumberFilter.trim()) {
      filter.lotNumber = this.lotNumberFilter.trim();
    }
    if (this.statusFilter)
      filter.status = this.statusFilter;
    if (this.onlyWithWarnings)
      filter.hasWarning = true;
    if (this.startDate)
      filter.startDate = this.startDate;
    if (this.endDate)
      filter.endDate = this.endDate;
    this.salesCaseService.getAllSalesCases(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalCount.set(res.count ?? res.data?.length ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load sales cases.");
      }
    });
  }
  onFiltersChange(state) {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.hospitalFilter = state.selectValues["hospital"] ?? "";
    this.doctorFilter = state.selectValues["doctor"] ?? "";
    this.technicianFilter = state.selectValues["technician"] ?? "";
    this.productFilter = state.selectValues["product"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.currentPage.set(1);
    this.loadCases();
  }
  onExtraFilterChange() {
    this.currentPage.set(1);
    this.loadCases();
  }
  onClearFilters() {
    this.search = "";
    this.startDate = "";
    this.endDate = "";
    this.hospitalFilter = "";
    this.doctorFilter = "";
    this.technicianFilter = "";
    this.productFilter = "";
    this.statusFilter = "";
    this.lotNumberFilter = "";
    this.onlyWithWarnings = false;
    this.currentPage.set(1);
    this.loadCases();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadCases();
  }
  openNew() {
    this.router.navigate(["/sales/cases/new"]);
  }
  openDetail(row) {
    this.router.navigate(["/sales/cases", row._id]);
  }
  openEdit(row) {
    this.router.navigate(["/sales/cases", row._id, "edit"]);
  }
  cancelCase(row) {
    const dialogRef = this.dialog.open(SalesCaseCancelDialogComponent, {
      data: {
        itemLabel: getCaseNo(row),
        subtitle: getCaseHospitalName(row)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason)
        return;
      this.salesCaseService.cancelSalesCase(row._id, result.reason).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success("Sales case cancelled.");
            this.loadCases();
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
  toIsoDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  static {
    this.\u0275fac = function SalesCaseListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesCaseListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesCaseListComponent, selectors: [["app-sales-case-list"]], viewQuery: function SalesCaseListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.caseNoTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.patientTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.collectedTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 21, vars: 16, consts: [["caseNoTpl", ""], ["patientTpl", ""], ["collectedTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Sales cases", "subtitle", "Procedures, lot consumption, collections and returns"], ["variant", "primary", 3, "clicked", 4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Case no, patient name or ID...", 3, "filtersChange", "cleared", "showDateRange", "presets", "selects", "hasExtraActiveFilters"], [1, "sc-extra-filter"], ["label", "Lot number", "placeholder", "e.g. LOT-2026", 3, "valueChange", "value"], [1, "sc-warning-toggle"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "table-wrap"], ["emptyTitle", "No sales cases found", "emptyDescription", "Adjust your filters or create a new sales case.", 3, "rowClick", "emptyAction", "columns", "rows", "loading", "clickableRows", "emptyActionLabel"], [3, "pageChange", "page", "pageSize", "total"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [1, "case-no-cell"], [1, "case-no-cell__code"], ["tone", "neutral", "size", "sm"], [1, "patient-cell"], [1, "patient-cell__name"], [1, "patient-cell__id"], ["tone", "warning", "size", "sm"], [3, "tone"], [1, "row-actions", 3, "click"], ["variant", "ghost", "size", "sm", "title", "View case", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Edit case"], ["variant", "ghost", "size", "sm", "title", "Cancel case"], ["variant", "ghost", "size", "sm", "title", "Edit case", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Cancel case", 3, "clicked"]], template: function SalesCaseListComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 4)(1, "app-page-header", 5);
        \u0275\u0275template(2, SalesCaseListComponent_app_button_2_Template, 4, 2, "app-button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 7);
        \u0275\u0275listener("filtersChange", function SalesCaseListComponent_Template_app_filter_row_filtersChange_3_listener($event) {
          return ctx.onFiltersChange($event);
        })("cleared", function SalesCaseListComponent_Template_app_filter_row_cleared_3_listener() {
          return ctx.onClearFilters();
        });
        \u0275\u0275elementStart(4, "div", 8)(5, "app-input", 9);
        \u0275\u0275listener("valueChange", function SalesCaseListComponent_Template_app_input_valueChange_5_listener($event) {
          \u0275\u0275restoreView(_r1);
          ctx.lotNumberFilter = $event;
          return \u0275\u0275resetView(ctx.onExtraFilterChange());
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "label", 10)(7, "input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function SalesCaseListComponent_Template_input_ngModelChange_7_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.onlyWithWarnings, $event) || (ctx.onlyWithWarnings = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function SalesCaseListComponent_Template_input_ngModelChange_7_listener() {
          return ctx.onExtraFilterChange();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Only with warnings");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 12)(11, "app-data-table", 13);
        \u0275\u0275listener("rowClick", function SalesCaseListComponent_Template_app_data_table_rowClick_11_listener($event) {
          return ctx.openDetail($event);
        })("emptyAction", function SalesCaseListComponent_Template_app_data_table_emptyAction_11_listener() {
          return ctx.openNew();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "app-pagination", 14);
        \u0275\u0275listener("pageChange", function SalesCaseListComponent_Template_app_pagination_pageChange_12_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(13, SalesCaseListComponent_ng_template_13_Template, 4, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(15, SalesCaseListComponent_ng_template_15_Template, 5, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(17, SalesCaseListComponent_ng_template_17_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(19, SalesCaseListComponent_ng_template_19_Template, 5, 4, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(15, _c4));
        \u0275\u0275advance();
        \u0275\u0275property("showDateRange", true)("presets", ctx.datePresets)("selects", ctx.filterSelects())("hasExtraActiveFilters", !!ctx.lotNumberFilter.trim() || ctx.onlyWithWarnings);
        \u0275\u0275advance(2);
        \u0275\u0275property("value", ctx.lotNumberFilter);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.onlyWithWarnings);
        \u0275\u0275advance(4);
        \u0275\u0275property("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("clickableRows", true)("emptyActionLabel", ctx.canCreate() ? "New case" : "");
        \u0275\u0275advance();
        \u0275\u0275property("page", ctx.currentPage())("pageSize", ctx.pageSize())("total", ctx.totalCount());
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      InputComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.sc-extra-filter[_ngcontent-%COMP%] {\n  min-width: 160px;\n}\n.sc-warning-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  height: 36px;\n  padding: 0 var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  align-self: flex-end;\n}\n.sc-warning-toggle[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.case-no-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.case-no-cell__code[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-accent);\n}\n.patient-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.patient-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.patient-cell__id[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 400;\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=sales-case-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesCaseListComponent, [{
    type: Component,
    args: [{ selector: "app-sales-case-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      InputComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <app-page-header
    title="Sales cases"
    subtitle="Procedures, lot consumption, collections and returns"
  >
    <app-button
      *appCan="['cases', 'create']"
      variant="primary"
      (clicked)="openNew()"
    >
      <lucide-icon [img]="PlusIcon" [size]="16" />
      <span>New case</span>
    </app-button>
  </app-page-header>

  <app-filter-row
    searchLabel="Search"
    searchPlaceholder="Case no, patient name or ID..."
    [showDateRange]="true"
    [presets]="datePresets"
    [selects]="filterSelects()"
    [hasExtraActiveFilters]="!!lotNumberFilter.trim() || onlyWithWarnings"
    (filtersChange)="onFiltersChange($event)"
    (cleared)="onClearFilters()"
  >
    <div class="sc-extra-filter">
      <app-input
        label="Lot number"
        placeholder="e.g. LOT-2026"
        [value]="lotNumberFilter"
        (valueChange)="lotNumberFilter = $event; onExtraFilterChange()"
      />
    </div>
    <label class="sc-warning-toggle">
      <input
        type="checkbox"
        [(ngModel)]="onlyWithWarnings"
        (ngModelChange)="onExtraFilterChange()"
      />
      <span>Only with warnings</span>
    </label>
  </app-filter-row>

  <div class="table-wrap">
    <app-data-table
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [clickableRows]="true"
      emptyTitle="No sales cases found"
      emptyDescription="Adjust your filters or create a new sales case."
      [emptyActionLabel]="canCreate() ? 'New case' : ''"
      (rowClick)="openDetail($event)"
      (emptyAction)="openNew()"
    />
  </div>

  <app-pagination
    [page]="currentPage()"
    [pageSize]="pageSize()"
    [total]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</div>

<ng-template #caseNoTpl let-row>
  <div class="case-no-cell">
    <span class="case-no-cell__code">{{ getCaseNo(row) }}</span>
    @if (row.status === 'cancelled') {
      <app-badge tone="neutral" size="sm">Cancelled</app-badge>
    }
  </div>
</ng-template>

<ng-template #patientTpl let-row>
  <div class="patient-cell">
    <div class="patient-cell__name">
      {{ row.patientName || 'Unnamed patient' }}
      @if (row.patientId) {
        <span class="patient-cell__id">({{ row.patientId }})</span>
      }
    </div>
    @if (row.warnings?.length) {
      <app-badge tone="warning" size="sm">
        <lucide-icon [img]="AlertTriangleIcon" [size]="12" />
        <span>{{ getCaseWarningLabel(row) }}</span>
      </app-badge>
    }
  </div>
</ng-template>

<ng-template #collectedTpl let-row>
  @let pay = getCasePaymentStatus(row);
  <app-badge [tone]="pay.tone">{{ pay.label }}</app-badge>
</ng-template>

<ng-template #actionsTpl let-row>
  <div class="row-actions" (click)="$event.stopPropagation()">
    <app-button
      variant="ghost"
      size="sm"
      title="View case"
      (clicked)="openDetail(row)"
    >
      <lucide-icon [img]="EyeIcon" [size]="15" />
    </app-button>
    @if (canEditPerm() && canEditSalesCase(row)) {
      <app-button
        variant="ghost"
        size="sm"
        title="Edit case"
        (clicked)="openEdit(row)"
      >
        <lucide-icon [img]="PencilIcon" [size]="15" />
      </app-button>
    }
    @if (canCancelPerm() && canCancelSalesCase(row)) {
      <app-button
        variant="ghost"
        size="sm"
        title="Cancel case"
        (clicked)="cancelCase(row)"
      >
        <lucide-icon [img]="XCircleIcon" [size]="15" />
      </app-button>
    }
  </div>
</ng-template>
`, styles: ["/* src/app/pages/sales-case/sales-case-list/sales-case-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.sc-extra-filter {\n  min-width: 160px;\n}\n.sc-warning-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  height: 36px;\n  padding: 0 var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  align-self: flex-end;\n}\n.sc-warning-toggle input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.table-wrap {\n  width: 100%;\n}\n.case-no-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.case-no-cell__code {\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-accent);\n}\n.patient-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.patient-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.patient-cell__id {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 400;\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=sales-case-list.component.css.map */\n"] }]
  }], null, { caseNoTpl: [{
    type: ViewChild,
    args: ["caseNoTpl", { static: true }]
  }], patientTpl: [{
    type: ViewChild,
    args: ["patientTpl", { static: true }]
  }], collectedTpl: [{
    type: ViewChild,
    args: ["collectedTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesCaseListComponent, { className: "SalesCaseListComponent", filePath: "src/app/pages/sales-case/sales-case-list/sales-case-list.component.ts", lineNumber: 92 });
})();
export {
  SalesCaseListComponent
};
//# sourceMappingURL=chunk-YMU4WAXL.js.map
