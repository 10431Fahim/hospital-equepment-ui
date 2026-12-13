import {
  ExpenseNavComponent
} from "./chunk-6SVG7V24.js";
import {
  ExpenseService
} from "./chunk-YHWGELFD.js";
import {
  getCategoryName,
  getRefId
} from "./chunk-FLNT5QYW.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  BadgeComponent,
  DataTableComponent,
  FilterRowComponent,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  LucideAngularComponent,
  LucideAngularModule,
  PenLine,
  Plus,
  Power
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule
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
  ɵɵclassProp,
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

// src/app/pages/expense/expense-category/expense-category.component.ts
var _c0 = ["nameTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
function ExpenseCategoryComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 11);
    \u0275\u0275listener("clicked", function ExpenseCategoryComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAdd());
    });
    \u0275\u0275element(2, "lucide-icon", 12);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "New category");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function ExpenseCategoryComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 13);
    \u0275\u0275listener("ngSubmit", function ExpenseCategoryComponent_Conditional_4_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCategory());
    });
    \u0275\u0275elementStart(1, "h2", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15);
    \u0275\u0275element(4, "app-input", 16)(5, "app-select", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 18)(7, "app-button", 19);
    \u0275\u0275listener("clicked", function ExpenseCategoryComponent_Conditional_4_Template_app_button_clicked_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeForm());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-button", 20);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Edit category" : "Add category", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("error", ctx_r1.nameError());
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.parentOptions())("allowEmpty", true);
    \u0275\u0275advance(4);
    \u0275\u0275property("loading", ctx_r1.saving())("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Save changes" : "Create category", " ");
  }
}
function ExpenseCategoryComponent_ng_template_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "\u21B3");
    \u0275\u0275elementEnd();
  }
}
function ExpenseCategoryComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275conditionalCreate(1, ExpenseCategoryComponent_ng_template_8_Conditional_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275classProp("cat-name--sub", !!row_r4.parent);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.parent ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r4.name);
  }
}
function ExpenseCategoryComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275property("tone", row_r5.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r5.isActive ? "Active" : "Inactive", " ");
  }
}
function ExpenseCategoryComponent_ng_template_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "app-button", 26);
    \u0275\u0275listener("clicked", function ExpenseCategoryComponent_ng_template_12_Conditional_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r6);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r7));
    });
    \u0275\u0275element(2, "lucide-icon", 12);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-button", 26);
    \u0275\u0275listener("clicked", function ExpenseCategoryComponent_ng_template_12_Conditional_0_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r6);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive(row_r7));
    });
    \u0275\u0275element(6, "lucide-icon", 12);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EditIcon)("size", 14);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.PowerIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.isActive ? "Disable" : "Enable");
  }
}
function ExpenseCategoryComponent_ng_template_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ExpenseCategoryComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExpenseCategoryComponent_ng_template_12_Conditional_0_Template, 9, 5, "div", 24)(1, ExpenseCategoryComponent_ng_template_12_Conditional_1_Template, 2, 0, "span", 25);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.canEdit() ? 0 : 1);
  }
}
var ExpenseCategoryComponent = class _ExpenseCategoryComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.expenseService = inject(ExpenseService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.EditIcon = PenLine;
    this.PowerIcon = Power;
    this.allCategories = signal([], ...ngDevMode ? [{ debugName: "allCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.showForm = signal(false, ...ngDevMode ? [{ debugName: "showForm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = signal("", ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeFilter = signal("", ...ngDevMode ? [{ debugName: "activeFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEdit = computed(() => this.permissionService.can("expenses", "edit"), ...ngDevMode ? [{ debugName: "canEdit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.parentOptions = computed(() => {
      const editing = this.editingId();
      return this.allCategories().filter((c) => !c.parent && c._id !== editing).map((c) => ({ label: c.name, value: c._id }));
    }, ...ngDevMode ? [{ debugName: "parentOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredRows = computed(() => {
      const q = this.search().trim().toLowerCase();
      const status = this.activeFilter();
      return this.allCategories().filter((cat) => {
        if (status === "active" && !cat.isActive)
          return false;
        if (status === "inactive" && cat.isActive)
          return false;
        if (!q)
          return true;
        const parentName = getCategoryName(cat.parent).toLowerCase();
        return cat.name.toLowerCase().includes(q) || parentName.includes(q);
      });
    }, ...ngDevMode ? [{ debugName: "filteredRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => [
      {
        key: "status",
        label: "Status",
        placeholder: "All statuses",
        options: [
          { label: "Active", value: "active" },
          { label: "Inactive", value: "inactive" }
        ],
        value: this.activeFilter()
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      {
        key: "name",
        label: "Category",
        cellTemplate: this.nameTpl
      },
      {
        key: "parent",
        label: "Type",
        formatter: (row) => row.parent ? `Sub-category of ${getCategoryName(row.parent)}` : "Top-level category"
      },
      {
        key: "isActive",
        label: "Status",
        width: "110px",
        cellTemplate: this.statusTpl
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        width: "160px",
        cellTemplate: this.actionsTpl
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required]],
      parent: [""]
    });
  }
  ngOnInit() {
    this.loadCategories();
  }
  openAdd() {
    this.editingId.set(null);
    this.submitted.set(false);
    this.form.reset({ name: "", parent: "" });
    this.showForm.set(true);
  }
  openEdit(row) {
    this.editingId.set(row._id);
    this.submitted.set(false);
    this.form.reset({
      name: row.name,
      parent: getRefId(row.parent)
    });
    this.showForm.set(true);
  }
  closeForm() {
    this.showForm.set(false);
    this.editingId.set(null);
  }
  nameError() {
    const ctrl = this.form.controls.name;
    if (!ctrl.touched && !this.submitted() || !ctrl.errors) {
      return "";
    }
    return "Category name is required.";
  }
  onFiltersChange(state) {
    this.search.set(state.search);
    this.activeFilter.set(state.selectValues["status"] ?? "");
  }
  saveCategory() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) {
      return;
    }
    const v = this.form.getRawValue();
    const payload = {
      name: v.name.trim(),
      parent: v.parent || null
    };
    this.saving.set(true);
    const id = this.editingId();
    const req$ = id ? this.expenseService.updateCategory(id, payload) : this.expenseService.createCategory(payload);
    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not save category.");
          return;
        }
        this.uiService.success(id ? "Category updated." : "Category created.");
        this.closeForm();
        this.loadCategories();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save category.");
      }
    });
  }
  toggleActive(row) {
    this.expenseService.setCategoryActive(row._id, !row.isActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (!res.success) {
          this.uiService.error(res.message || "Could not update category status.");
          return;
        }
        this.uiService.success(row.isActive ? "Category deactivated." : "Category activated.");
        this.loadCategories();
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update category status.");
      }
    });
  }
  loadCategories() {
    this.loading.set(true);
    this.expenseService.getAllCategories({ page: 1, pageSize: 500 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.allCategories.set(res.data ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load expense categories.");
      }
    });
  }
  static {
    this.\u0275fac = function ExpenseCategoryComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseCategoryComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseCategoryComponent, selectors: [["app-expense-category"]], viewQuery: function ExpenseCategoryComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.nameTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 14, vars: 8, consts: [["nameTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "expense-category-page"], ["title", "Expense categories", "subtitle", "Manage top-level categories and sub-categories for expense tracking"], [4, "appCan"], ["active", "categories"], [1, "surface-card", "category-form", 3, "formGroup"], [1, "surface-card"], ["searchPlaceholder", "Search category or parent...", 3, "filtersChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No expense categories", "emptyMessage", "Create a category to organize expenses.", 3, "columns", "rows", "loading"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [1, "surface-card", "category-form", 3, "ngSubmit", "formGroup"], [1, "category-form__title"], [1, "category-form__grid"], ["label", "Category name", "placeholder", "e.g. Office Rent, Courier", "formControlName", "name", 3, "required", "error"], ["label", "Parent category", "placeholder", "None (top-level category)", "formControlName", "parent", 3, "options", "allowEmpty"], [1, "category-form__actions"], ["variant", "secondary", "type", "button", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading", "disabled"], [1, "cat-name"], ["aria-hidden", "true", 1, "cat-name__branch"], [3, "tone"], [1, "action-group"], [1, "muted"], ["variant", "ghost", "size", "sm", 3, "clicked"]], template: function ExpenseCategoryComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "app-page-header", 4);
        \u0275\u0275template(2, ExpenseCategoryComponent_ng_container_2_Template, 5, 2, "ng-container", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275element(3, "app-expense-nav", 6);
        \u0275\u0275conditionalCreate(4, ExpenseCategoryComponent_Conditional_4_Template, 11, 9, "form", 7);
        \u0275\u0275elementStart(5, "section", 8)(6, "app-filter-row", 9);
        \u0275\u0275listener("filtersChange", function ExpenseCategoryComponent_Template_app_filter_row_filtersChange_6_listener($event) {
          return ctx.onFiltersChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(7, "app-data-table", 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, ExpenseCategoryComponent_ng_template_8_Template, 4, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(10, ExpenseCategoryComponent_ng_template_10_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(12, ExpenseCategoryComponent_ng_template_12_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", "expenses:create");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showForm() ? 4 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("showSearch", true)("showDateRange", false)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns())("rows", ctx.filteredRows())("loading", ctx.loading());
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      FilterRowComponent,
      DataTableComponent,
      BadgeComponent,
      ExpenseNavComponent
    ], styles: ["\n.expense-category-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.category-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.category-form__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.category-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-3);\n}\n@media (min-width: 640px) {\n  .category-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.category-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.cat-name[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.cat-name--sub[_ngcontent-%COMP%] {\n  padding-left: var(--space-3);\n  font-weight: 400;\n}\n.cat-name__branch[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.action-group[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=expense-category.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseCategoryComponent, [{
    type: Component,
    args: [{ selector: "app-expense-category", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      FilterRowComponent,
      DataTableComponent,
      BadgeComponent,
      ExpenseNavComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="expense-category-page">
  <app-page-header
    title="Expense categories"
    subtitle="Manage top-level categories and sub-categories for expense tracking"
  >
    <ng-container *appCan="'expenses:create'">
      <app-button variant="primary" (clicked)="openAdd()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        <span>New category</span>
      </app-button>
    </ng-container>
  </app-page-header>

  <app-expense-nav active="categories" />

  @if (showForm()) {
    <form
      class="surface-card category-form"
      [formGroup]="form"
      (ngSubmit)="saveCategory()"
    >
      <h2 class="category-form__title">
        {{ editingId() ? 'Edit category' : 'Add category' }}
      </h2>
      <div class="category-form__grid">
        <app-input
          label="Category name"
          placeholder="e.g. Office Rent, Courier"
          [required]="true"
          [error]="nameError()"
          formControlName="name"
        />
        <app-select
          label="Parent category"
          placeholder="None (top-level category)"
          [options]="parentOptions()"
          [allowEmpty]="true"
          formControlName="parent"
        />
      </div>
      <div class="category-form__actions">
        <app-button variant="secondary" type="button" (clicked)="closeForm()">
          Cancel
        </app-button>
        <app-button
          variant="primary"
          type="submit"
          [loading]="saving()"
          [disabled]="saving()"
        >
          {{ editingId() ? 'Save changes' : 'Create category' }}
        </app-button>
      </div>
    </form>
  }

  <section class="surface-card">
    <app-filter-row
      [showSearch]="true"
      searchPlaceholder="Search category or parent..."
      [showDateRange]="false"
      [selects]="filterSelects()"
      (filtersChange)="onFiltersChange($event)"
    />

    <app-data-table
      [columns]="columns()"
      [rows]="filteredRows()"
      [loading]="loading()"
      emptyTitle="No expense categories"
      emptyMessage="Create a category to organize expenses."
    />
  </section>
</div>

<ng-template #nameTpl let-row>
  <span class="cat-name" [class.cat-name--sub]="!!row.parent">
    @if (row.parent) {
      <span class="cat-name__branch" aria-hidden="true">\u21B3</span>
    }
    <span>{{ row.name }}</span>
  </span>
</ng-template>

<ng-template #statusTpl let-row>
  <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
    {{ row.isActive ? 'Active' : 'Inactive' }}
  </app-badge>
</ng-template>

<ng-template #actionsTpl let-row>
  @if (canEdit()) {
    <div class="action-group">
      <app-button variant="ghost" size="sm" (clicked)="openEdit(row)">
        <lucide-icon [img]="EditIcon" [size]="14" />
        <span>Edit</span>
      </app-button>
      <app-button variant="ghost" size="sm" (clicked)="toggleActive(row)">
        <lucide-icon [img]="PowerIcon" [size]="14" />
        <span>{{ row.isActive ? 'Disable' : 'Enable' }}</span>
      </app-button>
    </div>
  } @else {
    <span class="muted">\u2014</span>
  }
</ng-template>
`, styles: ["/* src/app/pages/expense/expense-category/expense-category.component.scss */\n.expense-category-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.category-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.category-form__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.category-form__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-3);\n}\n@media (min-width: 640px) {\n  .category-form__grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.category-form__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.cat-name {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.cat-name--sub {\n  padding-left: var(--space-3);\n  font-weight: 400;\n}\n.cat-name__branch {\n  color: var(--color-muted);\n}\n.action-group {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.muted {\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=expense-category.component.css.map */\n"] }]
  }], null, { nameTpl: [{
    type: ViewChild,
    args: ["nameTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseCategoryComponent, { className: "ExpenseCategoryComponent", filePath: "src/app/pages/expense/expense-category/expense-category.component.ts", lineNumber: 57 });
})();
export {
  ExpenseCategoryComponent
};
//# sourceMappingURL=chunk-ZVBMHO72.js.map
