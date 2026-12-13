import {
  AttributeService
} from "./chunk-O65AIKVB.js";
import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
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
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CircleX,
  FolderTree,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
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
  computed,
  inject,
  setClassMetadata,
  signal,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/category/category-form/category-form.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function CategoryFormComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function CategoryFormComponent_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearAttributes());
    });
    \u0275\u0275text(1, " Clear ");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Loading attribute types...");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, " No attribute types found. You can add them under Setup \u2192 Attributes. ");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_Conditional_22_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const attr_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", attr_r4.unit, ")");
  }
}
function CategoryFormComponent_Conditional_22_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 29);
    \u0275\u0275text(1, "Inactive");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 23)(1, "input", 24);
    \u0275\u0275listener("change", function CategoryFormComponent_Conditional_22_For_2_Template_input_change_1_listener() {
      const attr_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleAttribute(attr_r4._id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 25);
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, CategoryFormComponent_Conditional_22_For_2_Conditional_4_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 27)(6, "app-badge", 28);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, CategoryFormComponent_Conditional_22_For_2_Conditional_8_Template, 2, 0, "app-badge", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const attr_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("category-form__attr-item--selected", ctx_r1.isAttributeSelected(attr_r4._id));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isAttributeSelected(attr_r4._id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", attr_r4.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(attr_r4.unit ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(attr_r4.type);
    \u0275\u0275advance();
    \u0275\u0275conditional(!attr_r4.isActive ? 8 : -1);
  }
}
function CategoryFormComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275repeaterCreate(1, CategoryFormComponent_Conditional_22_For_2_Template, 9, 7, "label", 22, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.attributeTypes());
  }
}
var CategoryFormComponent = class _CategoryFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.categoryService = inject(CategoryService);
    this.attributeService = inject(AttributeService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
    this.data = inject(MAT_DIALOG_DATA, {
      optional: true
    });
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingAttributes = signal(false, ...ngDevMode ? [{ debugName: "loadingAttributes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.attributeTypes = signal([], ...ngDevMode ? [{ debugName: "attributeTypes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedAttributeIds = signal([], ...ngDevMode ? [{ debugName: "selectedAttributeIds" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditMode = Boolean(this.data?.category?._id);
    this.hasChildren = Boolean(this.data?.hasChildren);
    this.parentOptions = computed(() => {
      const editingId = this.data?.category?._id;
      const parents = (this.data?.topLevelCategories ?? []).filter((cat) => cat._id !== editingId);
      return [
        { label: "None (Top-level category)", value: "" },
        ...parents.map((cat) => ({
          label: cat.isActive ? cat.name : `${cat.name} (Inactive)`,
          value: cat._id
        }))
      ];
    }, ...ngDevMode ? [{ debugName: "parentOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(120)]],
      parent: [""],
      isActive: [true]
    });
  }
  ngOnInit() {
    const category = this.data?.category;
    if (category) {
      const parentId = typeof category.parent === "object" && category.parent !== null ? category.parent._id : typeof category.parent === "string" ? category.parent : "";
      const attrIds = (category.attributes ?? []).map((attr) => typeof attr === "object" ? attr._id : attr);
      this.form.patchValue({
        name: category.name ?? "",
        parent: parentId,
        isActive: category.isActive ?? true
      });
      this.selectedAttributeIds.set(attrIds);
      if (this.hasChildren) {
        this.form.controls.parent.disable({ emitEvent: false });
      }
    } else if (this.data?.defaultParentId) {
      this.form.patchValue({ parent: this.data.defaultParentId });
    }
    this.loadAttributeTypes();
  }
  loadAttributeTypes() {
    this.loadingAttributes.set(true);
    this.attributeService.getAllTypes({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingAttributes.set(false);
        const all = res.data ?? [];
        const selectedSet = new Set(this.selectedAttributeIds());
        this.attributeTypes.set(all.filter((item) => item.isActive || selectedSet.has(item._id)));
      },
      error: () => {
        this.loadingAttributes.set(false);
      }
    });
  }
  isAttributeSelected(id) {
    return this.selectedAttributeIds().includes(id);
  }
  toggleAttribute(id) {
    const current = this.selectedAttributeIds();
    if (current.includes(id)) {
      this.selectedAttributeIds.set(current.filter((item) => item !== id));
    } else {
      this.selectedAttributeIds.set([...current, id]);
    }
  }
  clearAttributes() {
    this.selectedAttributeIds.set([]);
  }
  getNameError() {
    const control = this.form.controls.name;
    if (!control.invalid || !control.touched && !this.submitted()) {
      return null;
    }
    if (control.hasError("required")) {
      return "Category name is required.";
    }
    if (control.hasError("maxlength")) {
      return "Maximum 120 characters allowed.";
    }
    return "Invalid value.";
  }
  onSubmit() {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload = {
      name: raw.name.trim(),
      parent: raw.parent ? raw.parent : null,
      attributes: this.selectedAttributeIds()
    };
    this.saving.set(true);
    if (this.isEditMode && this.data?.category?._id) {
      const categoryId = this.data.category._id;
      const previousActive = this.data.category.isActive ?? true;
      const nextActive = raw.isActive;
      const request$ = previousActive !== nextActive ? this.categoryService.updateCategory(categoryId, payload).pipe(switchMap(() => this.categoryService.setCategoryActive(categoryId, nextActive))) : this.categoryService.updateCategory(categoryId, payload);
      request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success) {
            this.uiService.error(res.message || "Failed to update category.");
            return;
          }
          this.uiService.success("Category updated successfully.");
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(err?.error?.message || "Failed to update category.");
        }
      });
      return;
    }
    this.categoryService.createCategory(payload).pipe(switchMap((res) => {
      if (res.success && res.data?._id && !raw.isActive) {
        return this.categoryService.setCategoryActive(res.data._id, false);
      }
      return [res];
    }), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Failed to create category.");
          return;
        }
        this.uiService.success("Category created successfully.");
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to create category.");
      }
    });
  }
  onCancel() {
    this.dialogRef.close(false);
  }
  static {
    this.\u0275fac = function CategoryFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryFormComponent, selectors: [["app-category-form"]], decls: 32, vars: 13, consts: [[1, "category-form-dialog"], [1, "category-form-dialog__header"], [1, "category-form-dialog__title"], [1, "category-form-dialog__subtitle"], ["novalidate", "", 1, "category-form", 3, "ngSubmit", "formGroup"], ["label", "Category name", "placeholder", "e.g. Coronary Stent or Drug-eluting stent", "formControlName", "name", 3, "required", "error"], ["label", "Parent category", "formControlName", "parent", 3, "options", "allowEmpty", "helperText"], [1, "category-form__section"], [1, "category-form__attr-header"], [1, "category-form__section-title"], [1, "category-form__section-hint"], [1, "category-form__attr-meta"], ["tone", "info"], ["type", "button", 1, "category-form__clear-btn"], [1, "category-form__attr-empty"], ["role", "group", "aria-label", "Product attributes", 1, "category-form__attr-list"], [1, "category-form__active-row"], ["type", "checkbox", "formControlName", "isActive"], [1, "category-form__actions"], ["variant", "ghost", "type", "button", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading"], ["type", "button", 1, "category-form__clear-btn", 3, "click"], [1, "category-form__attr-item", 3, "category-form__attr-item--selected"], [1, "category-form__attr-item"], ["type", "checkbox", 3, "change", "checked"], [1, "category-form__attr-name"], [1, "category-form__attr-unit"], [1, "category-form__attr-badges"], ["tone", "neutral"], ["tone", "warning"]], template: function CategoryFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function CategoryFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(7, "app-input", 5)(8, "app-select", 6);
        \u0275\u0275elementStart(9, "div", 7)(10, "div", 8)(11, "div")(12, "h3", 9);
        \u0275\u0275text(13, "Product attributes");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "p", 10);
        \u0275\u0275text(15, " Select the attribute types products in this category use (e.g. Diameter, Length). ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 11)(17, "app-badge", 12);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(19, CategoryFormComponent_Conditional_19_Template, 2, 0, "button", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(20, CategoryFormComponent_Conditional_20_Template, 2, 0, "div", 14)(21, CategoryFormComponent_Conditional_21_Template, 2, 0, "div", 14)(22, CategoryFormComponent_Conditional_22_Template, 3, 0, "div", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "label", 16);
        \u0275\u0275element(24, "input", 17);
        \u0275\u0275elementStart(25, "span");
        \u0275\u0275text(26, "Active category (available for products and stock)");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div", 18)(28, "app-button", 19);
        \u0275\u0275listener("clicked", function CategoryFormComponent_Template_app_button_clicked_28_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275text(29, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "app-button", 20);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit category" : "Add category", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Update category details, parent level, and assigned product attributes." : "Create a top-level category or sub-category and choose which size/attribute fields it uses.", " ");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.getNameError());
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.parentOptions())("allowEmpty", true)("helperText", ctx.hasChildren ? "This category has sub-categories, so it must stay top-level (two levels max)." : "Leave empty for a top-level category, or choose a parent for a sub-category.");
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate1(" ", ctx.selectedAttributeIds().length, " selected ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedAttributeIds().length > 0 ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loadingAttributes() ? 20 : ctx.attributeTypes().length === 0 ? 21 : 22);
        \u0275\u0275advance(10);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Add category", " ");
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      BadgeComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], styles: ["\n.category-form-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.category-form-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.category-form-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.category-form-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.category-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.category-form__section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.category-form__attr-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.category-form__section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.category-form__section-hint[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.category-form__attr-meta[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-shrink: 0;\n}\n.category-form__clear-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  color: var(--color-accent);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  padding: 2px 4px;\n}\n.category-form__clear-btn[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.category-form__attr-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-2);\n  max-height: 220px;\n  overflow-y: auto;\n  padding: var(--space-1);\n}\n.category-form__attr-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  cursor: pointer;\n  font-size: 13px;\n  color: var(--color-ink);\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.category-form__attr-item--selected[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.category-form__attr-name[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  font-weight: 500;\n}\n.category-form__attr-unit[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--color-muted);\n}\n.category-form__attr-badges[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.category-form__attr-empty[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  font-size: 13px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.category-form__active-row[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.category-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .category-form__attr-list[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .category-form__attr-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=category-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryFormComponent, [{
    type: Component,
    args: [{ selector: "app-category-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      BadgeComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="category-form-dialog">
  <div class="category-form-dialog__header">
    <h2 class="category-form-dialog__title">
      {{ isEditMode ? 'Edit category' : 'Add category' }}
    </h2>
    <p class="category-form-dialog__subtitle">
      {{
        isEditMode
          ? 'Update category details, parent level, and assigned product attributes.'
          : 'Create a top-level category or sub-category and choose which size/attribute fields it uses.'
      }}
    </p>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="category-form" novalidate>
    <app-input
      label="Category name"
      placeholder="e.g. Coronary Stent or Drug-eluting stent"
      [required]="true"
      [error]="getNameError()"
      formControlName="name"
    />

    <app-select
      label="Parent category"
      [options]="parentOptions()"
      [allowEmpty]="true"
      [helperText]="
        hasChildren
          ? 'This category has sub-categories, so it must stay top-level (two levels max).'
          : 'Leave empty for a top-level category, or choose a parent for a sub-category.'
      "
      formControlName="parent"
    />

    <div class="category-form__section">
      <div class="category-form__attr-header">
        <div>
          <h3 class="category-form__section-title">Product attributes</h3>
          <p class="category-form__section-hint">
            Select the attribute types products in this category use (e.g. Diameter, Length).
          </p>
        </div>
        <div class="category-form__attr-meta">
          <app-badge tone="info">
            {{ selectedAttributeIds().length }} selected
          </app-badge>
          @if (selectedAttributeIds().length > 0) {
            <button
              type="button"
              class="category-form__clear-btn"
              (click)="clearAttributes()"
            >
              Clear
            </button>
          }
        </div>
      </div>

      @if (loadingAttributes()) {
        <div class="category-form__attr-empty">Loading attribute types...</div>
      } @else if (attributeTypes().length === 0) {
        <div class="category-form__attr-empty">
          No attribute types found. You can add them under Setup \u2192 Attributes.
        </div>
      } @else {
        <div class="category-form__attr-list" role="group" aria-label="Product attributes">
          @for (attr of attributeTypes(); track attr._id) {
            <label
              class="category-form__attr-item"
              [class.category-form__attr-item--selected]="isAttributeSelected(attr._id)"
            >
              <input
                type="checkbox"
                [checked]="isAttributeSelected(attr._id)"
                (change)="toggleAttribute(attr._id)"
              />
              <span class="category-form__attr-name">
                {{ attr.name }}
                @if (attr.unit) {
                  <span class="category-form__attr-unit">({{ attr.unit }})</span>
                }
              </span>
              <span class="category-form__attr-badges">
                <app-badge tone="neutral">{{ attr.type }}</app-badge>
                @if (!attr.isActive) {
                  <app-badge tone="warning">Inactive</app-badge>
                }
              </span>
            </label>
          }
        </div>
      }
    </div>

    <label class="category-form__active-row">
      <input type="checkbox" formControlName="isActive" />
      <span>Active category (available for products and stock)</span>
    </label>

    <div class="category-form__actions">
      <app-button variant="ghost" type="button" (clicked)="onCancel()">
        Cancel
      </app-button>
      <app-button variant="primary" type="submit" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Add category' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/category/category-form/category-form.component.scss */\n.category-form-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.category-form-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.category-form-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.category-form-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.category-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.category-form__section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.category-form__attr-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.category-form__section-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.category-form__section-hint {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.category-form__attr-meta {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-shrink: 0;\n}\n.category-form__clear-btn {\n  border: none;\n  background: transparent;\n  color: var(--color-accent);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  padding: 2px 4px;\n}\n.category-form__clear-btn:hover {\n  text-decoration: underline;\n}\n.category-form__attr-list {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-2);\n  max-height: 220px;\n  overflow-y: auto;\n  padding: var(--space-1);\n}\n.category-form__attr-item {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  cursor: pointer;\n  font-size: 13px;\n  color: var(--color-ink);\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.category-form__attr-item--selected {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.category-form__attr-name {\n  flex: 1;\n  min-width: 0;\n  font-weight: 500;\n}\n.category-form__attr-unit {\n  font-weight: 400;\n  color: var(--color-muted);\n}\n.category-form__attr-badges {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.category-form__attr-empty {\n  padding: var(--space-3);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  font-size: 13px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.category-form__active-row {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.category-form__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .category-form__attr-list {\n    grid-template-columns: 1fr;\n  }\n  .category-form__attr-header {\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=category-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryFormComponent, { className: "CategoryFormComponent", filePath: "src/app/pages/category/category-form/category-form.component.ts", lineNumber: 62 });
})();

// src/app/pages/category/category-list/category-list.component.ts
var _c0 = () => ["categories", "create"];
var _c1 = () => ["categories", "edit"];
var _forTrack02 = ($index, $item) => $item.category._id;
var _forTrack1 = ($index, $item) => $item._id;
function CategoryListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 5);
    \u0275\u0275listener("clicked", function CategoryListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddCategory());
    });
    \u0275\u0275element(2, "lucide-icon", 6);
    \u0275\u0275text(3, " Add category ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function CategoryListComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 7);
    \u0275\u0275text(2, "Loading categories...");
    \u0275\u0275elementEnd()();
  }
}
function CategoryListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "app-empty-state", 8);
    \u0275\u0275elementEnd();
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_6_For_12_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const node_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleExpand(node_r4.category._id));
    });
    \u0275\u0275element(1, "lucide-icon", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", ctx_r1.isExpanded(node_r4.category._id) ? "Collapse sub-categories" : "Expand sub-categories");
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.isExpanded(node_r4.category._id) ? ctx_r1.ChevronDownIcon : ctx_r1.ChevronRightIcon)("size", 16);
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 16);
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", node_r4.children.length, ")");
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_10_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const label_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(label_r5);
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CategoryListComponent_Conditional_6_For_12_Conditional_10_For_1_Template, 2, 1, "app-badge", 27, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const node_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.getAttributeLabels(node_r4.category));
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function CategoryListComponent_Conditional_6_For_12_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 28);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_6_For_12_ng_container_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const node_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openAddCategory(node_r4.category._id));
    });
    \u0275\u0275element(2, "lucide-icon", 6);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Sub-category");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 14);
  }
}
function CategoryListComponent_Conditional_6_For_12_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 29);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_6_For_12_ng_container_17_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const node_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEditCategory(node_r4.category));
    });
    \u0275\u0275element(2, "lucide-icon", 6);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_6_For_12_ng_container_17_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const node_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleCategoryActive(node_r4.category));
    });
    \u0275\u0275element(6, "lucide-icon", 6);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const node_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", node_r4.category.isActive);
    \u0275\u0275property("title", node_r4.category.isActive ? "Deactivate category" : "Activate category");
    \u0275\u0275advance();
    \u0275\u0275property("img", node_r4.category.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(node_r4.category.isActive ? "Deactivate" : "Activate");
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Conditional_6_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const label_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(label_r8);
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Conditional_6_For_1_Template, 2, 1, "app-badge", 27, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const child_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275repeater(ctx_r1.getAttributeLabels(child_r9));
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 34);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_ng_container_12_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const child_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openEditCategory(child_r9));
    });
    \u0275\u0275element(2, "lucide-icon", 6);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_ng_container_12_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const child_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleCategoryActive(child_r9));
    });
    \u0275\u0275element(6, "lucide-icon", 6);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const child_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", child_r9.isActive);
    \u0275\u0275property("title", child_r9.isActive ? "Deactivate sub-category" : "Activate sub-category");
    \u0275\u0275advance();
    \u0275\u0275property("img", child_r9.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(child_r9.isActive ? "Deactivate" : "Activate");
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32);
    \u0275\u0275element(2, "span", 33);
    \u0275\u0275elementStart(3, "span", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 20);
    \u0275\u0275conditionalCreate(6, CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Conditional_6_Template, 2, 0)(7, CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Conditional_7_Template, 2, 0, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 22)(9, "app-badge", 23);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 24);
    \u0275\u0275template(12, CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_ng_container_12_Template, 9, 8, "ng-container", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const child_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(child_r9.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getAttributeLabels(child_r9).length > 0 ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", child_r9.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", child_r9.isActive ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(5, _c1));
  }
}
function CategoryListComponent_Conditional_6_For_12_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, CategoryListComponent_Conditional_6_For_12_Conditional_18_For_2_Template, 13, 6, "div", 31, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(node_r4.children);
  }
}
function CategoryListComponent_Conditional_6_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14);
    \u0275\u0275conditionalCreate(3, CategoryListComponent_Conditional_6_For_12_Conditional_3_Template, 2, 3, "button", 15)(4, CategoryListComponent_Conditional_6_For_12_Conditional_4_Template, 1, 0, "span", 16);
    \u0275\u0275element(5, "lucide-icon", 17);
    \u0275\u0275elementStart(6, "span", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, CategoryListComponent_Conditional_6_For_12_Conditional_8_Template, 2, 1, "span", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 20);
    \u0275\u0275conditionalCreate(10, CategoryListComponent_Conditional_6_For_12_Conditional_10_Template, 2, 0)(11, CategoryListComponent_Conditional_6_For_12_Conditional_11_Template, 2, 0, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 22)(13, "app-badge", 23);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 24);
    \u0275\u0275template(16, CategoryListComponent_Conditional_6_For_12_ng_container_16_Template, 5, 2, "ng-container", 2)(17, CategoryListComponent_Conditional_6_For_12_ng_container_17_Template, 9, 8, "ng-container", 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(18, CategoryListComponent_Conditional_6_For_12_Conditional_18_Template, 3, 0, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(node_r4.children.length > 0 ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.FolderTreeIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(node_r4.category.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(node_r4.children.length > 0 ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getAttributeLabels(node_r4.category).length > 0 ? 10 : 11);
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", node_r4.category.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", node_r4.category.isActive ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(11, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(12, _c1));
    \u0275\u0275advance();
    \u0275\u0275conditional(node_r4.children.length > 0 && ctx_r1.isExpanded(node_r4.category._id) ? 18 : -1);
  }
}
function CategoryListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 9)(2, "span");
    \u0275\u0275text(3, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Attributes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 10);
    \u0275\u0275text(9, "Actions");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 11);
    \u0275\u0275repeaterCreate(11, CategoryListComponent_Conditional_6_For_12_Template, 19, 13, "div", 12, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx_r1.treeNodes());
  }
}
var CategoryListComponent = class _CategoryListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.categoryService = inject(CategoryService);
    this.uiService = inject(UiService);
    this.dialog = inject(MatDialog);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.CheckCircleIcon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.ChevronDownIcon = ChevronDown;
    this.ChevronRightIcon = ChevronRight;
    this.FolderTreeIcon = FolderTree;
    this.allCategories = signal([], ...ngDevMode ? [{ debugName: "allCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.searchTerm = signal("", ...ngDevMode ? [{ debugName: "searchTerm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeFilter = signal("", ...ngDevMode ? [{ debugName: "activeFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.collapsedIds = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{ debugName: "collapsedIds" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = [
      {
        key: "active",
        label: "Status",
        placeholder: "All",
        options: [
          { label: "All", value: "" },
          { label: "Active", value: "true" },
          { label: "Inactive", value: "false" }
        ]
      }
    ];
    this.topLevelCategories = computed(() => this.allCategories().filter((cat) => !this.getParentId(cat)).sort((a, b) => a.name.localeCompare(b.name)), ...ngDevMode ? [{ debugName: "topLevelCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.treeNodes = computed(() => {
      const categories = this.allCategories();
      const search = this.searchTerm().trim().toLowerCase();
      const active = this.activeFilter();
      const matchesFilter = (cat) => {
        if (active === "true" && !cat.isActive)
          return false;
        if (active === "false" && cat.isActive)
          return false;
        if (search && !cat.name.toLowerCase().includes(search))
          return false;
        return true;
      };
      const childrenMap = /* @__PURE__ */ new Map();
      const topLevel = [];
      for (const cat of categories) {
        const parentId = this.getParentId(cat);
        if (parentId) {
          const list = childrenMap.get(parentId) ?? [];
          list.push(cat);
          childrenMap.set(parentId, list);
        } else {
          topLevel.push(cat);
        }
      }
      topLevel.sort((a, b) => a.name.localeCompare(b.name));
      const nodes = [];
      for (const parent of topLevel) {
        const children = (childrenMap.get(parent._id) ?? []).sort((a, b) => a.name.localeCompare(b.name));
        const matchingChildren = children.filter(matchesFilter);
        const parentMatches = matchesFilter(parent);
        if (parentMatches || matchingChildren.length > 0) {
          nodes.push({
            category: parent,
            children: search || active ? matchingChildren.length > 0 ? matchingChildren : children.filter((c) => !active || (active === "true" ? c.isActive : !c.isActive)) : children
          });
        }
      }
      return nodes;
    }, ...ngDevMode ? [{ debugName: "treeNodes" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadCategories();
  }
  onFilterChange(state) {
    this.searchTerm.set(state.search ?? "");
    this.activeFilter.set(state.selectValues?.["active"] ?? "");
  }
  loadCategories() {
    this.loading.set(true);
    this.categoryService.getAllCategories({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Failed to load categories.");
          return;
        }
        this.allCategories.set(res.data ?? []);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load categories.");
      }
    });
  }
  toggleExpand(categoryId) {
    const next = new Set(this.collapsedIds());
    if (next.has(categoryId)) {
      next.delete(categoryId);
    } else {
      next.add(categoryId);
    }
    this.collapsedIds.set(next);
  }
  isExpanded(categoryId) {
    return !this.collapsedIds().has(categoryId);
  }
  getAttributeLabels(cat) {
    return (cat.attributes ?? []).map((attr) => {
      if (typeof attr === "string")
        return attr;
      const summary = attr;
      return summary.unit ? `${summary.name} (${summary.unit})` : summary.name;
    });
  }
  hasChildren(categoryId) {
    return this.allCategories().some((cat) => this.getParentId(cat) === categoryId);
  }
  openAddCategory(defaultParentId) {
    const data = {
      defaultParentId,
      topLevelCategories: this.topLevelCategories()
    };
    this.openFormDialog(data);
  }
  openEditCategory(category) {
    const data = {
      category,
      topLevelCategories: this.topLevelCategories(),
      hasChildren: this.hasChildren(category._id)
    };
    this.openFormDialog(data);
  }
  openFormDialog(data) {
    const ref = this.dialog.open(CategoryFormComponent, {
      width: "560px",
      maxWidth: "95vw",
      data
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((saved) => {
      if (saved) {
        this.loadCategories();
      }
    });
  }
  toggleCategoryActive(category) {
    const nextActive = !category.isActive;
    this.categoryService.setCategoryActive(category._id, nextActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (!res.success) {
          this.uiService.error(res.message || "Failed to update category status.");
          return;
        }
        this.uiService.success(nextActive ? `${category.name} activated.` : `${category.name} deactivated.`);
        this.loadCategories();
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Failed to update category status.");
      }
    });
  }
  getParentId(cat) {
    if (!cat.parent)
      return null;
    return typeof cat.parent === "object" ? cat.parent._id : cat.parent;
  }
  static {
    this.\u0275fac = function CategoryListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryListComponent, selectors: [["app-category-list"]], decls: 7, vars: 5, consts: [[1, "page"], ["title", "Categories", "subtitle", "Organize products into two-level categories and assign their size/attribute fields"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search categories or sub-categories", 3, "filterChange", "showSearch", "selects"], [1, "category-tree-card"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [1, "category-tree-loading"], ["title", "No categories found", "message", "No categories match the current filter. Try clearing filters or add a new category."], [1, "category-tree-header"], [1, "category-tree-header__actions"], [1, "category-tree-body"], [1, "category-node"], [1, "category-row", "category-row--parent"], [1, "category-row__name-cell"], ["type", "button", 1, "expand-btn"], ["aria-hidden", "true", 1, "expand-spacer"], [1, "category-row__icon", 3, "img", "size"], [1, "category-row__name"], [1, "category-row__count"], [1, "category-row__attrs"], [1, "category-row__empty-attr"], [1, "category-row__status"], [3, "tone"], [1, "category-row__actions"], [1, "category-children"], ["type", "button", 1, "expand-btn", 3, "click"], ["tone", "info"], ["type", "button", "title", "Add sub-category", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Edit category", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"], [1, "category-row", "category-row--child"], [1, "category-row__name-cell", "category-row__name-cell--child"], ["aria-hidden", "true", 1, "tree-branch"], ["type", "button", "title", "Edit sub-category", 1, "icon-btn", 3, "click"]], template: function CategoryListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1);
        \u0275\u0275template(2, CategoryListComponent_ng_container_2_Template, 4, 2, "ng-container", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 3);
        \u0275\u0275listener("filterChange", function CategoryListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, CategoryListComponent_Conditional_4_Template, 3, 0, "div", 4)(5, CategoryListComponent_Conditional_5_Template, 2, 0, "div", 4)(6, CategoryListComponent_Conditional_6_Template, 13, 0, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(4, _c0));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("selects", ctx.filterSelects);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 4 : ctx.treeNodes().length === 0 ? 5 : 6);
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
      BadgeComponent,
      EmptyStateComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.category-tree-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.category-tree-loading[_ngcontent-%COMP%] {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n.category-tree-header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(220px, 1.4fr) minmax(180px, 1.4fr) 100px 260px;\n  gap: var(--space-3);\n  align-items: center;\n  padding: var(--space-2) var(--space-4);\n  background-color: var(--color-bg);\n  border-bottom: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.category-tree-header__actions[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.category-node[_ngcontent-%COMP%] {\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.category-node[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.category-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(220px, 1.4fr) minmax(180px, 1.4fr) 100px 260px;\n  gap: var(--space-3);\n  align-items: center;\n  padding: var(--space-3) var(--space-4);\n  transition: background-color 0.12s ease;\n}\n.category-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.category-row--parent[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.category-children[_ngcontent-%COMP%] {\n  border-top: var(--border-width) solid var(--color-border);\n  background-color: var(--color-page);\n}\n.category-row--child[_ngcontent-%COMP%] {\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.category-row--child[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.category-row__name-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-width: 0;\n}\n.category-row__name-cell--child[_ngcontent-%COMP%] {\n  padding-left: var(--space-6);\n}\n.expand-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: var(--border-width) solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-muted);\n  cursor: pointer;\n}\n.expand-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-bg);\n  border-color: var(--color-border);\n  color: var(--color-ink);\n}\n.expand-spacer[_ngcontent-%COMP%] {\n  width: 24px;\n  flex-shrink: 0;\n}\n.tree-branch[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-left: 1.5px solid var(--color-border);\n  border-bottom: 1.5px solid var(--color-border);\n  border-bottom-left-radius: 3px;\n  margin-top: -4px;\n  flex-shrink: 0;\n}\n.category-row__icon[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.category-row__name[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n  word-break: break-word;\n}\n.category-row__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 400;\n}\n.category-row__attrs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  align-items: center;\n}\n.category-row__empty-attr[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.category-row__actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 900px) {\n  .category-tree-header[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .category-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: var(--space-2);\n  }\n  .category-row__name-cell--child[_ngcontent-%COMP%] {\n    padding-left: var(--space-4);\n  }\n  .category-row__actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=category-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryListComponent, [{
    type: Component,
    args: [{ selector: "app-category-list", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      BadgeComponent,
      EmptyStateComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Categories"
    subtitle="Organize products into two-level categories and assign their size/attribute fields"
  >
    <ng-container *appCan="['categories', 'create']">
      <app-button variant="primary" (clicked)="openAddCategory()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add category
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search categories or sub-categories"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  @if (loading()) {
    <div class="category-tree-card">
      <div class="category-tree-loading">Loading categories...</div>
    </div>
  } @else if (treeNodes().length === 0) {
    <div class="category-tree-card">
      <app-empty-state
        title="No categories found"
        message="No categories match the current filter. Try clearing filters or add a new category."
      />
    </div>
  } @else {
    <div class="category-tree-card">
      <div class="category-tree-header">
        <span>Category</span>
        <span>Attributes</span>
        <span>Status</span>
        <span class="category-tree-header__actions">Actions</span>
      </div>

      <div class="category-tree-body">
        @for (node of treeNodes(); track node.category._id) {
          <div class="category-node">
            <div class="category-row category-row--parent">
              <div class="category-row__name-cell">
                @if (node.children.length > 0) {
                  <button
                    type="button"
                    class="expand-btn"
                    [attr.aria-label]="isExpanded(node.category._id) ? 'Collapse sub-categories' : 'Expand sub-categories'"
                    (click)="toggleExpand(node.category._id)"
                  >
                    <lucide-icon
                      [img]="isExpanded(node.category._id) ? ChevronDownIcon : ChevronRightIcon"
                      [size]="16"
                    />
                  </button>
                } @else {
                  <span class="expand-spacer" aria-hidden="true"></span>
                }

                <lucide-icon [img]="FolderTreeIcon" [size]="16" class="category-row__icon" />
                <span class="category-row__name">{{ node.category.name }}</span>
                @if (node.children.length > 0) {
                  <span class="category-row__count">({{ node.children.length }})</span>
                }
              </div>

              <div class="category-row__attrs">
                @if (getAttributeLabels(node.category).length > 0) {
                  @for (label of getAttributeLabels(node.category); track label) {
                    <app-badge tone="info">{{ label }}</app-badge>
                  }
                } @else {
                  <span class="category-row__empty-attr">\u2014</span>
                }
              </div>

              <div class="category-row__status">
                <app-badge [tone]="node.category.isActive ? 'positive' : 'neutral'">
                  {{ node.category.isActive ? 'Active' : 'Inactive' }}
                </app-badge>
              </div>

              <div class="category-row__actions">
                <ng-container *appCan="['categories', 'create']">
                  <button
                    type="button"
                    class="icon-btn"
                    title="Add sub-category"
                    (click)="openAddCategory(node.category._id)"
                  >
                    <lucide-icon [img]="PlusIcon" [size]="14" />
                    <span>Sub-category</span>
                  </button>
                </ng-container>

                <ng-container *appCan="['categories', 'edit']">
                  <button
                    type="button"
                    class="icon-btn"
                    title="Edit category"
                    (click)="openEditCategory(node.category)"
                  >
                    <lucide-icon [img]="PencilIcon" [size]="14" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    class="icon-btn"
                    [class.icon-btn--danger]="node.category.isActive"
                    [title]="node.category.isActive ? 'Deactivate category' : 'Activate category'"
                    (click)="toggleCategoryActive(node.category)"
                  >
                    <lucide-icon
                      [img]="node.category.isActive ? XCircleIcon : CheckCircleIcon"
                      [size]="14"
                    />
                    <span>{{ node.category.isActive ? 'Deactivate' : 'Activate' }}</span>
                  </button>
                </ng-container>
              </div>
            </div>

            @if (node.children.length > 0 && isExpanded(node.category._id)) {
              <div class="category-children">
                @for (child of node.children; track child._id) {
                  <div class="category-row category-row--child">
                    <div class="category-row__name-cell category-row__name-cell--child">
                      <span class="tree-branch" aria-hidden="true"></span>
                      <span class="category-row__name">{{ child.name }}</span>
                    </div>

                    <div class="category-row__attrs">
                      @if (getAttributeLabels(child).length > 0) {
                        @for (label of getAttributeLabels(child); track label) {
                          <app-badge tone="info">{{ label }}</app-badge>
                        }
                      } @else {
                        <span class="category-row__empty-attr">\u2014</span>
                      }
                    </div>

                    <div class="category-row__status">
                      <app-badge [tone]="child.isActive ? 'positive' : 'neutral'">
                        {{ child.isActive ? 'Active' : 'Inactive' }}
                      </app-badge>
                    </div>

                    <div class="category-row__actions">
                      <ng-container *appCan="['categories', 'edit']">
                        <button
                          type="button"
                          class="icon-btn"
                          title="Edit sub-category"
                          (click)="openEditCategory(child)"
                        >
                          <lucide-icon [img]="PencilIcon" [size]="14" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          class="icon-btn"
                          [class.icon-btn--danger]="child.isActive"
                          [title]="child.isActive ? 'Deactivate sub-category' : 'Activate sub-category'"
                          (click)="toggleCategoryActive(child)"
                        >
                          <lucide-icon
                            [img]="child.isActive ? XCircleIcon : CheckCircleIcon"
                            [size]="14"
                          />
                          <span>{{ child.isActive ? 'Deactivate' : 'Activate' }}</span>
                        </button>
                      </ng-container>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  }
</section>
`, styles: ["/* src/app/pages/category/category-list/category-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.category-tree-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.category-tree-loading {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n.category-tree-header {\n  display: grid;\n  grid-template-columns: minmax(220px, 1.4fr) minmax(180px, 1.4fr) 100px 260px;\n  gap: var(--space-3);\n  align-items: center;\n  padding: var(--space-2) var(--space-4);\n  background-color: var(--color-bg);\n  border-bottom: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.category-tree-header__actions {\n  text-align: right;\n}\n.category-node {\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.category-node:last-child {\n  border-bottom: none;\n}\n.category-row {\n  display: grid;\n  grid-template-columns: minmax(220px, 1.4fr) minmax(180px, 1.4fr) 100px 260px;\n  gap: var(--space-3);\n  align-items: center;\n  padding: var(--space-3) var(--space-4);\n  transition: background-color 0.12s ease;\n}\n.category-row:hover {\n  background-color: var(--color-row-hover);\n}\n.category-row--parent {\n  font-weight: 500;\n}\n.category-children {\n  border-top: var(--border-width) solid var(--color-border);\n  background-color: var(--color-page);\n}\n.category-row--child {\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.category-row--child:last-child {\n  border-bottom: none;\n}\n.category-row__name-cell {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-width: 0;\n}\n.category-row__name-cell--child {\n  padding-left: var(--space-6);\n}\n.expand-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: var(--border-width) solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-muted);\n  cursor: pointer;\n}\n.expand-btn:hover {\n  background-color: var(--color-bg);\n  border-color: var(--color-border);\n  color: var(--color-ink);\n}\n.expand-spacer {\n  width: 24px;\n  flex-shrink: 0;\n}\n.tree-branch {\n  width: 12px;\n  height: 12px;\n  border-left: 1.5px solid var(--color-border);\n  border-bottom: 1.5px solid var(--color-border);\n  border-bottom-left-radius: 3px;\n  margin-top: -4px;\n  flex-shrink: 0;\n}\n.category-row__icon {\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.category-row__name {\n  color: var(--color-ink);\n  word-break: break-word;\n}\n.category-row__count {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 400;\n}\n.category-row__attrs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  align-items: center;\n}\n.category-row__empty-attr {\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.category-row__actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 900px) {\n  .category-tree-header {\n    display: none;\n  }\n  .category-row {\n    grid-template-columns: 1fr;\n    gap: var(--space-2);\n  }\n  .category-row__name-cell--child {\n    padding-left: var(--space-4);\n  }\n  .category-row__actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=category-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryListComponent, { className: "CategoryListComponent", filePath: "src/app/pages/category/category-list/category-list.component.ts", lineNumber: 63 });
})();
export {
  CategoryListComponent
};
//# sourceMappingURL=chunk-YFR6SRJK.js.map
