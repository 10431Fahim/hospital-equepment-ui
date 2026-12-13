import {
  StockCountService,
  getStockCountStatusLabel,
  getStockCountStatusTone,
  getStockCountUserName,
  getStockCountWarehouseName
} from "./chunk-CBQ6ORAF.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  BadgeComponent,
  DataTableComponent,
  DefaultValueAccessor,
  FilterRowComponent,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  PaginationComponent,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  Eye,
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  QrCode
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock-count/start-stock-count-dialog/start-stock-count-dialog.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function StartStockCountDialogComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wh_r1 = ctx.$implicit;
    \u0275\u0275property("value", wh_r1._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", wh_r1.name, "", wh_r1.isActive ? "" : " (Inactive)", " ");
  }
}
var StartStockCountDialogComponent = class _StartStockCountDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
    this.warehouseId = this.data.warehouses.find((w) => w.isActive)?._id ?? this.data.warehouses[0]?._id ?? "";
    this.note = "";
  }
  submit() {
    if (!this.warehouseId) {
      return;
    }
    this.dialogRef.close({
      warehouse: this.warehouseId,
      note: this.note.trim() || void 0
    });
  }
  close() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function StartStockCountDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StartStockCountDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StartStockCountDialogComponent, selectors: [["app-start-stock-count-dialog"]], decls: 24, vars: 3, consts: [[1, "start-count-dialog", 3, "ngSubmit"], [1, "start-count-dialog__title"], [1, "start-count-dialog__subtitle"], [1, "start-count-dialog__field"], ["for", "scWarehouse", 1, "start-count-dialog__label"], [1, "start-count-dialog__req"], ["id", "scWarehouse", "name", "warehouse", "required", "", 1, "start-count-dialog__control", 3, "ngModelChange", "ngModel"], ["value", "", "disabled", ""], [3, "value"], ["for", "scNote", 1, "start-count-dialog__label"], ["id", "scNote", "name", "note", "type", "text", "placeholder", "Optional note (e.g. Monthly audit)", "maxlength", "200", 1, "start-count-dialog__control", 3, "ngModelChange", "ngModel"], [1, "start-count-dialog__actions"], ["variant", "secondary", "type", "button", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "disabled"]], template: function StartStockCountDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "form", 0);
        \u0275\u0275listener("ngSubmit", function StartStockCountDialogComponent_Template_form_ngSubmit_0_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(1, "h2", 1);
        \u0275\u0275text(2, "Start physical stock count");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Freezes current lot quantities in the selected warehouse as the system baseline. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3)(6, "label", 4);
        \u0275\u0275text(7, " Warehouse ");
        \u0275\u0275elementStart(8, "span", 5);
        \u0275\u0275text(9, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "select", 6);
        \u0275\u0275twoWayListener("ngModelChange", function StartStockCountDialogComponent_Template_select_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.warehouseId, $event) || (ctx.warehouseId = $event);
          return $event;
        });
        \u0275\u0275elementStart(11, "option", 7);
        \u0275\u0275text(12, "Select warehouse");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(13, StartStockCountDialogComponent_For_14_Template, 2, 3, "option", 8, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 3)(16, "label", 9);
        \u0275\u0275text(17, "Note");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "input", 10);
        \u0275\u0275twoWayListener("ngModelChange", function StartStockCountDialogComponent_Template_input_ngModelChange_18_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.note, $event) || (ctx.note = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 11)(20, "app-button", 12);
        \u0275\u0275listener("clicked", function StartStockCountDialogComponent_Template_app_button_clicked_20_listener() {
          return ctx.close();
        });
        \u0275\u0275text(21, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "app-button", 13);
        \u0275\u0275text(23, " Start count ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275twoWayProperty("ngModel", ctx.warehouseId);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.data.warehouses);
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.note);
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", !ctx.warehouseId);
      }
    }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm, MatDialogModule, ButtonComponent], styles: ["\n.start-count-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 440px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.start-count-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.start-count-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: calc(var(--space-2) * -1) 0 0 0;\n  font-size: var(--font-size-caption);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.start-count-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.start-count-dialog__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-caption);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.start-count-dialog__req[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.start-count-dialog__control[_ngcontent-%COMP%] {\n  height: 38px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n}\n.start-count-dialog__control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.start-count-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-1);\n}\n/*# sourceMappingURL=start-stock-count-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StartStockCountDialogComponent, [{
    type: Component,
    args: [{ selector: "app-start-stock-count-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <form class="start-count-dialog" (ngSubmit)="submit()">
      <h2 class="start-count-dialog__title">Start physical stock count</h2>
      <p class="start-count-dialog__subtitle">
        Freezes current lot quantities in the selected warehouse as the system
        baseline.
      </p>

      <div class="start-count-dialog__field">
        <label class="start-count-dialog__label" for="scWarehouse">
          Warehouse <span class="start-count-dialog__req">*</span>
        </label>
        <select
          id="scWarehouse"
          name="warehouse"
          class="start-count-dialog__control"
          [(ngModel)]="warehouseId"
          required
        >
          <option value="" disabled>Select warehouse</option>
          @for (wh of data.warehouses; track wh._id) {
            <option [value]="wh._id">
              {{ wh.name }}{{ wh.isActive ? '' : ' (Inactive)' }}
            </option>
          }
        </select>
      </div>

      <div class="start-count-dialog__field">
        <label class="start-count-dialog__label" for="scNote">Note</label>
        <input
          id="scNote"
          name="note"
          type="text"
          class="start-count-dialog__control"
          [(ngModel)]="note"
          placeholder="Optional note (e.g. Monthly audit)"
          maxlength="200"
        />
      </div>

      <div class="start-count-dialog__actions">
        <app-button variant="secondary" type="button" (clicked)="close()">
          Cancel
        </app-button>
        <app-button
          variant="primary"
          type="submit"
          [disabled]="!warehouseId"
        >
          Start count
        </app-button>
      </div>
    </form>
  `, styles: ["/* angular:styles/component:scss;3270fcfaa83f202018b78b773b9fbead2c24126f758dbb23d3bba462e5512de7;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/stock-count/start-stock-count-dialog/start-stock-count-dialog.component.ts */\n.start-count-dialog {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 440px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.start-count-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.start-count-dialog__subtitle {\n  margin: calc(var(--space-2) * -1) 0 0 0;\n  font-size: var(--font-size-caption);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.start-count-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.start-count-dialog__label {\n  font-size: var(--font-size-caption);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.start-count-dialog__req {\n  color: var(--color-danger);\n}\n.start-count-dialog__control {\n  height: 38px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n}\n.start-count-dialog__control:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.start-count-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-1);\n}\n/*# sourceMappingURL=start-stock-count-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StartStockCountDialogComponent, { className: "StartStockCountDialogComponent", filePath: "src/app/pages/stock-count/start-stock-count-dialog/start-stock-count-dialog.component.ts", lineNumber: 147 });
})();

// src/app/pages/stock-count/stock-count-list/stock-count-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["stock", "create"];
function StockCountListComponent_app_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 10);
    \u0275\u0275listener("clicked", function StockCountListComponent_app_button_6_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openStartCount());
    });
    \u0275\u0275element(1, "lucide-icon", 5);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Start count");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function StockCountListComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getStatusTone(row_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(row_r3.status), " ");
  }
}
function StockCountListComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 12);
    \u0275\u0275listener("clicked", function StockCountListComponent_ng_template_12_Template_app_button_clicked_0_listener($event) {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openDetail(row_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(1, "lucide-icon", 5);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Open");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
  }
}
var StockCountListComponent = class _StockCountListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.stockCountService = inject(StockCountService);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.EyeIcon = Eye;
    this.QrCodeIcon = QrCode;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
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
    this.warehouseFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.filterSelects = computed(() => {
      const sorted = [...this.warehouses()].sort((a, b) => a.name.localeCompare(b.name));
      return [
        {
          key: "warehouse",
          label: "Warehouse",
          placeholder: "All warehouses",
          options: [
            { label: "All warehouses", value: "" },
            ...sorted.map((w) => ({
              label: w.isActive ? w.name : `${w.name} (Inactive)`,
              value: w._id
            }))
          ]
        },
        {
          key: "status",
          label: "Status",
          placeholder: "All statuses",
          options: [
            { label: "All statuses", value: "" },
            { label: "Draft", value: "draft" },
            { label: "Submitted", value: "submitted" },
            { label: "Approved", value: "approved" },
            { label: "Cancelled", value: "cancelled" }
          ]
        }
      ];
    }, ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    this.loadWarehouses();
    this.loadCounts();
  }
  buildColumns() {
    this.columns = [
      {
        key: "countNo",
        label: "Count no"
      },
      {
        key: "startedAt",
        label: "Started",
        type: "date"
      },
      {
        key: "warehouse",
        label: "Warehouse",
        formatter: (row) => getStockCountWarehouseName(row.warehouse)
      },
      {
        key: "lines",
        label: "Lots",
        align: "right",
        formatter: (row) => String(row.lines?.length ?? 0)
      },
      {
        key: "createdBy",
        label: "Started by",
        hideOnMobile: true,
        formatter: (row) => getStockCountUserName(row.createdBy)
      },
      {
        key: "status",
        label: "Status",
        cellTemplate: this.statusTpl
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl
      }
    ];
  }
  loadCounts() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.warehouseFilter) {
      filter.warehouse = this.warehouseFilter;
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
    this.stockCountService.getAll(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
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
        this.uiService.error("Could not load stock counts");
      }
    });
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.warehouseFilter = state.selectValues["warehouse"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadCounts();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadCounts();
  }
  openStartCount() {
    if (this.warehouses().length === 0) {
      this.uiService.error("No warehouses available. Create a warehouse first.");
      return;
    }
    const dialogRef = this.dialog.open(StartStockCountDialogComponent, {
      data: { warehouses: this.warehouses() }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.warehouse) {
        return;
      }
      this.stockCountService.start({ warehouse: result.warehouse, note: result.note }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success && res.data?._id) {
            this.uiService.success(res.message || "Stock count started");
            void this.router.navigate(["/stock/counts", res.data._id]);
          } else {
            this.uiService.error(res.message || "Could not start stock count");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Failed to start stock count");
        }
      });
    });
  }
  openDetail(row) {
    void this.router.navigate(["/stock/counts", row._id]);
  }
  openLotLabels() {
    void this.router.navigate(["/stock/lot-labels"]);
  }
  getStatusLabel(status) {
    return getStockCountStatusLabel(status);
  }
  getStatusTone(status) {
    return getStockCountStatusTone(status);
  }
  loadWarehouses() {
    this.setupService.getWarehouses({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          this.warehouses.set(res.data);
        }
      },
      error: () => {
      }
    });
  }
  static {
    this.\u0275fac = function StockCountListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockCountListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockCountListComponent, selectors: [["app-stock-count-list"]], viewQuery: function StockCountListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 14, vars: 13, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "stock-count-list-page"], ["title", "Physical stock count", "subtitle", "Count warehouse lots, review differences, and post adjustments"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary", 3, "clicked", 4, "appCan"], ["searchPlaceholder", "Search count no, note...", 3, "filterChange", "showDateRange", "selects"], ["emptyTitle", "No stock counts yet", "emptyMessage", "Start a physical stock count for a warehouse to begin counting lots.", 3, "rowClick", "columns", "rows", "loading", "clickableRows"], [3, "pageChange", "totalCount", "currentPage", "pageSize"], ["variant", "primary", 3, "clicked"], [3, "tone"], ["variant", "ghost", "size", "sm", "title", "Open stock count", 3, "clicked"]], template: function StockCountListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "app-page-header", 3)(2, "app-button", 4);
        \u0275\u0275listener("clicked", function StockCountListComponent_Template_app_button_clicked_2_listener() {
          return ctx.openLotLabels();
        });
        \u0275\u0275element(3, "lucide-icon", 5);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Lot labels");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, StockCountListComponent_app_button_6_Template, 4, 2, "app-button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "app-filter-row", 7);
        \u0275\u0275listener("filterChange", function StockCountListComponent_Template_app_filter_row_filterChange_7_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "app-data-table", 8);
        \u0275\u0275listener("rowClick", function StockCountListComponent_Template_app_data_table_rowClick_8_listener($event) {
          return ctx.openDetail($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "app-pagination", 9);
        \u0275\u0275listener("pageChange", function StockCountListComponent_Template_app_pagination_pageChange_9_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, StockCountListComponent_ng_template_10_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, StockCountListComponent_ng_template_12_Template, 4, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.QrCodeIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(12, _c2));
        \u0275\u0275advance();
        \u0275\u0275property("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading())("clickableRows", true);
        \u0275\u0275advance();
        \u0275\u0275property("totalCount", ctx.totalCount())("currentPage", ctx.currentPage())("pageSize", ctx.pageSize());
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
    ], styles: ["\n.stock-count-list-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n/*# sourceMappingURL=stock-count-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockCountListComponent, [{
    type: Component,
    args: [{ selector: "app-stock-count-list", standalone: true, imports: [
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
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="stock-count-list-page">
  <app-page-header
    title="Physical stock count"
    subtitle="Count warehouse lots, review differences, and post adjustments"
  >
    <app-button variant="secondary" (clicked)="openLotLabels()">
      <lucide-icon [img]="QrCodeIcon" [size]="16"></lucide-icon>
      <span>Lot labels</span>
    </app-button>
    <app-button
      *appCan="['stock', 'create']"
      variant="primary"
      (clicked)="openStartCount()"
    >
      <lucide-icon [img]="PlusIcon" [size]="16"></lucide-icon>
      <span>Start count</span>
    </app-button>
  </app-page-header>

  <app-filter-row
    searchPlaceholder="Search count no, note..."
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filterChange)="onFilterChange($event)"
  ></app-filter-row>

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    [clickableRows]="true"
    emptyTitle="No stock counts yet"
    emptyMessage="Start a physical stock count for a warehouse to begin counting lots."
    (rowClick)="openDetail($event)"
  ></app-data-table>

  <app-pagination
    [totalCount]="totalCount()"
    [currentPage]="currentPage()"
    [pageSize]="pageSize()"
    (pageChange)="onPageChange($event)"
  ></app-pagination>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="getStatusTone(row.status)">
      {{ getStatusLabel(row.status) }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <app-button
      variant="ghost"
      size="sm"
      title="Open stock count"
      (clicked)="openDetail(row); $event.stopPropagation()"
    >
      <lucide-icon [img]="EyeIcon" [size]="15"></lucide-icon>
      <span>Open</span>
    </app-button>
  </ng-template>
</div>
`, styles: ["/* src/app/pages/stock-count/stock-count-list/stock-count-list.component.scss */\n.stock-count-list-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n/*# sourceMappingURL=stock-count-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockCountListComponent, { className: "StockCountListComponent", filePath: "src/app/pages/stock-count/stock-count-list/stock-count-list.component.ts", lineNumber: 68 });
})();
export {
  StockCountListComponent
};
//# sourceMappingURL=chunk-4ZC4OKZN.js.map
