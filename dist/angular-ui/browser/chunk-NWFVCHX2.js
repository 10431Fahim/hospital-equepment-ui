import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
  ReportPageComponent,
  SelectComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/hospital-sales-sheet/hospital-sales-sheet.component.ts
var _forTrack0 = ($index, $item) => $item.productId || $item.productName;
function HospitalSalesSheetComponent_Conditional_3_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 8)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.productName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.quantity);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" pcs \xB7 ", \u0275\u0275pipeBind1(7, 3, item_r1.amount), " ");
  }
}
function HospitalSalesSheetComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 3)(1, "div", 4);
    \u0275\u0275text(2, "Product totals (Excel header)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5);
    \u0275\u0275repeaterCreate(4, HospitalSalesSheetComponent_Conditional_3_For_5_Template, 8, 5, "div", 6, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.productTotals());
  }
}
var HospitalSalesSheetComponent = class _HospitalSalesSheetComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.hospitalService = inject(HospitalService);
    this.uiService = inject(UiService);
    this.hospitalOptions = signal([], ...ngDevMode ? [{ debugName: "hospitalOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedHospital = signal("", ...ngDevMode ? [{ debugName: "selectedHospital" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortBy = signal("date", ...ngDevMode ? [{ debugName: "sortBy" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortOrder = signal("asc", ...ngDevMode ? [{ debugName: "sortOrder" }] : (
      /* istanbul ignore next */
      []
    ));
    this.latestQuery = null;
    this.rows = computed(() => (this.result()?.rows ?? []).map((row, idx) => __spreadProps(__spreadValues({}, row), {
      _rowKey: `${row.caseId}-${idx}`
    })), ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productTotals = computed(() => this.result()?.headerTotals?.productTotals ?? [], ...ngDevMode ? [{ debugName: "productTotals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportFilename = computed(() => {
      const hosp = this.result()?.hospital?.shortName || this.result()?.hospital?.name;
      return hosp ? `hospital-sales-sheet-${hosp}` : "hospital-sales-sheet";
    }, ...ngDevMode ? [{ debugName: "exportFilename" }] : (
      /* istanbul ignore next */
      []
    ));
    this.emptyMessage = computed(() => this.selectedHospital() ? "No posted cases found for this hospital in the selected date range." : "Select a hospital above to view its sales sheet.", ...ngDevMode ? [{ debugName: "emptyMessage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const ht = this.result()?.headerTotals;
      if (!ht) {
        return [];
      }
      const items = [
        { label: "Total stents", value: String(ht.totalStents) },
        { label: "Total office amount", value: formatTaka(ht.totalOfficeAmount), tone: "positive" },
        { label: "Gross sales", value: formatTaka(ht.totalGross) },
        { label: "Discounts", value: formatTaka(ht.totalDiscounts + ht.totalSpecialDiscount) },
        { label: "Hospital charge", value: formatTaka(ht.totalHospitalCharge) },
        { label: "Doctor pay", value: formatTaka(ht.totalDoctorPay) },
        { label: "Technician pay", value: formatTaka(ht.totalTechnicianPay) }
      ];
      if (ht.totalProfit !== void 0) {
        items.push({
          label: "Gross profit",
          value: formatTaka(ht.totalProfit),
          tone: ht.totalProfit < 0 ? "danger" : "positive"
        });
      }
      return items;
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      const cols = [
        { key: "date", label: "Date", type: "date", sortable: true },
        { key: "patientName", label: "Patient", sortable: true },
        { key: "patientId", label: "Patient ID", sortable: true, hideOnMobile: true },
        { key: "doctorName", label: "Doctor", sortable: true },
        { key: "productSize", label: "Product & Size", sortable: true },
        { key: "lotNumber", label: "Lot no.", sortable: true, hideOnMobile: true },
        { key: "quantity", label: "Qty", type: "number", sortable: true },
        { key: "price", label: "Price", type: "money", sortable: true },
        { key: "discounts", label: "Discount", type: "money", sortable: true, hideOnMobile: true },
        { key: "hospitalCharge", label: "Hosp. charge", type: "money", sortable: true, hideOnMobile: true },
        { key: "specialDiscount", label: "Special disc.", type: "money", sortable: true, hideOnMobile: true },
        { key: "doctorPay", label: "Doctor pay", type: "money", sortable: true, hideOnMobile: true },
        { key: "technicianPay", label: "Tech. pay", type: "money", sortable: true, hideOnMobile: true },
        { key: "officeAmount", label: "Office amount", type: "money", sortable: true }
      ];
      if (this.rows().some((r) => r.grossProfit !== void 0)) {
        cols.push({
          key: "grossProfit",
          label: "Gross profit",
          type: "money",
          hideOnMobile: true
        });
      }
      return cols;
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.hospitalService.getAllHospitals({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        this.hospitalOptions.set(list.map((h) => ({
          label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
          value: h._id
        })));
        if (!this.selectedHospital() && list.length > 0) {
          this.selectedHospital.set(list[0]._id);
          this.loadReport();
        }
      },
      error: () => {
        this.uiService.error("Failed to load hospitals");
      }
    });
  }
  onQueryChange(query) {
    this.latestQuery = query;
    this.sortBy.set(query.sortBy || "date");
    this.sortOrder.set(query.sortOrder);
    if (this.selectedHospital()) {
      this.loadReport();
    }
  }
  onHospitalChange(hospitalId) {
    this.selectedHospital.set(hospitalId);
    if (this.latestQuery) {
      this.latestQuery = __spreadProps(__spreadValues({}, this.latestQuery), { page: 1 });
    }
    this.loadReport();
  }
  loadReport() {
    const hospital = this.selectedHospital();
    if (!hospital || !this.latestQuery) {
      this.result.set(null);
      return;
    }
    this.loading.set(true);
    this.reportService.getHospitalSalesSheet({
      hospital,
      from: this.latestQuery.from || void 0,
      to: this.latestQuery.to || void 0,
      search: this.latestQuery.search || void 0,
      sortBy: this.latestQuery.sortBy || void 0,
      sortOrder: this.latestQuery.sortOrder || void 0,
      page: this.latestQuery.page,
      pageSize: this.latestQuery.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.result.set(res.data);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load hospital sales sheet");
      }
    });
  }
  static {
    this.\u0275fac = function HospitalSalesSheetComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HospitalSalesSheetComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HospitalSalesSheetComponent, selectors: [["app-hospital-sales-sheet"]], decls: 4, vars: 13, consts: [["title", "Hospital sales sheet", "subtitle", "Line-by-line sales sheet and product totals for one hospital", "searchPlaceholder", "Search patient, doctor, product, or lot...", "emptyTitle", "No sales rows", "trackByKey", "_rowKey", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename", "emptyMessage"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Hospital", "placeholder", "Select hospital", 3, "valueChange", "options", "value"], ["reportExtra", "", "aria-label", "Product totals", 1, "sheet-product-totals"], [1, "sheet-product-totals__header"], [1, "sheet-product-totals__grid"], [1, "sheet-product-card"], [1, "sheet-product-card__name"], [1, "sheet-product-card__meta"]], template: function HospitalSalesSheetComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 0);
        \u0275\u0275listener("queryChange", function HospitalSalesSheetComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 1)(2, "app-select", 2);
        \u0275\u0275listener("valueChange", function HospitalSalesSheetComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onHospitalChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(3, HospitalSalesSheetComponent_Conditional_3_Template, 6, 0, "section", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_6_0;
        let tmp_7_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ((tmp_6_0 = ctx.result()) == null ? null : tmp_6_0.pagination) ?? null)("exportDescriptor", ((tmp_7_0 = ctx.result()) == null ? null : tmp_7_0.export) ?? null)("exportFilename", ctx.exportFilename())("emptyMessage", ctx.emptyMessage());
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.hospitalOptions())("value", ctx.selectedHospital());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.productTotals().length > 0 ? 3 : -1);
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 220px;\n  flex: 0 0 auto;\n}\n.sheet-product-totals[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.sheet-product-totals__header[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n}\n.sheet-product-totals__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  gap: var(--space-2);\n}\n.sheet-product-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.sheet-product-card__name[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.sheet-product-card__meta[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.sheet-product-card__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%] {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n}\n/*# sourceMappingURL=hospital-sales-sheet.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HospitalSalesSheetComponent, [{
    type: Component,
    args: [{ selector: "app-hospital-sales-sheet", standalone: true, imports: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Hospital sales sheet"
      subtitle="Line-by-line sales sheet and product totals for one hospital"
      searchPlaceholder="Search patient, doctor, product, or lot..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      [exportFilename]="exportFilename()"
      emptyTitle="No sales rows"
      [emptyMessage]="emptyMessage()"
      trackByKey="_rowKey"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Hospital"
          placeholder="Select hospital"
          [options]="hospitalOptions()"
          [value]="selectedHospital()"
          (valueChange)="onHospitalChange($event)"
        />
      </div>

      @if (productTotals().length > 0) {
        <section reportExtra class="sheet-product-totals" aria-label="Product totals">
          <div class="sheet-product-totals__header">Product totals (Excel header)</div>
          <div class="sheet-product-totals__grid">
            @for (item of productTotals(); track item.productId || item.productName) {
              <div class="sheet-product-card">
                <span class="sheet-product-card__name">{{ item.productName }}</span>
                <span class="sheet-product-card__meta">
                  <strong>{{ item.quantity }}</strong> pcs \xB7 {{ item.amount | taka }}
                </span>
              </div>
            }
          </div>
        </section>
      }
    </app-report-page>
  `, styles: ["/* angular:styles/component:scss;f4e26dba1abcfaa89d51908d68ca8a1b7b60bee8790771a441b21e950b3b2296;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/hospital-sales-sheet/hospital-sales-sheet.component.ts */\n.report-filter-slot {\n  width: 220px;\n  flex: 0 0 auto;\n}\n.sheet-product-totals {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.sheet-product-totals__header {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n}\n.sheet-product-totals__grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  gap: var(--space-2);\n}\n.sheet-product-card {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.sheet-product-card__name {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.sheet-product-card__meta {\n  font-size: 13px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.sheet-product-card__meta strong {\n  color: var(--color-ink);\n}\n@media (max-width: 767px) {\n  .report-filter-slot {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n}\n/*# sourceMappingURL=hospital-sales-sheet.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HospitalSalesSheetComponent, { className: "HospitalSalesSheetComponent", filePath: "src/app/pages/reports/hospital-sales-sheet/hospital-sales-sheet.component.ts", lineNumber: 150 });
})();
export {
  HospitalSalesSheetComponent
};
//# sourceMappingURL=chunk-NWFVCHX2.js.map
