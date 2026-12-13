import {
  QuickAddAttributeValueComponent
} from "./chunk-5PNCRX7E.js";
import {
  AttributeService
} from "./chunk-O65AIKVB.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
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
  ArrowDown,
  ArrowUp,
  Check,
  CircleCheck,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus,
  X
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
  forkJoin,
  inject,
  setClassMetadata,
  signal,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/attribute/attribute-type-form/attribute-type-form.component.ts
var AttributeTypeFormComponent = class _AttributeTypeFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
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
    this.isEditMode = Boolean(this.data?.attributeType?._id);
    this.typeOptions = [
      { label: "Number (e.g. 2.5, 26)", value: "number" },
      { label: "List / Text (e.g. Blue, Standard)", value: "list" }
    ];
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(80)]],
      unit: ["", [Validators.maxLength(30)]],
      type: ["number", [Validators.required]],
      sortOrder: [0, [Validators.min(0)]]
    });
  }
  ngOnInit() {
    const item = this.data?.attributeType;
    if (item) {
      this.form.patchValue({
        name: item.name ?? "",
        unit: item.unit ?? "",
        type: item.type ?? "number",
        sortOrder: item.sortOrder ?? 0
      });
    } else if (this.data?.nextSortOrder !== void 0) {
      this.form.patchValue({ sortOrder: this.data.nextSortOrder });
    }
  }
  getError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.invalid || !control.touched && !this.submitted()) {
      return null;
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    if (control.hasError("maxlength")) {
      return "Value is too long.";
    }
    if (control.hasError("min")) {
      return "Cannot be negative.";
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
    const sortOrderNum = Number(raw.sortOrder);
    const payload = {
      name: raw.name.trim(),
      unit: raw.unit.trim(),
      type: raw.type,
      sortOrder: Number.isFinite(sortOrderNum) && sortOrderNum >= 0 ? Math.floor(sortOrderNum) : 0
    };
    this.saving.set(true);
    const request$ = this.isEditMode && this.data?.attributeType?._id ? this.attributeService.updateType(this.data.attributeType._id, payload) : this.attributeService.createType(payload);
    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || "Failed to save attribute type.");
          return;
        }
        this.uiService.success(this.isEditMode ? "Attribute type updated." : "Attribute type created.");
        this.dialogRef.close(res.data);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to save attribute type.");
      }
    });
  }
  onCancel() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function AttributeTypeFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttributeTypeFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AttributeTypeFormComponent, selectors: [["app-attribute-type-form"]], decls: 17, vars: 12, consts: [[1, "attr-type-dialog"], [1, "attr-type-dialog__header"], [1, "attr-type-dialog__title"], [1, "attr-type-dialog__subtitle"], ["novalidate", "", 1, "attr-type-form", 3, "ngSubmit", "formGroup"], ["label", "Attribute name", "placeholder", "e.g. Diameter, Length, French size", "formControlName", "name", 3, "required", "error"], [1, "attr-type-form__grid"], ["label", "Unit", "placeholder", "e.g. mm, Fr, ml", "formControlName", "unit", 3, "error"], ["label", "Value type", "formControlName", "type", 3, "required", "options"], ["label", "Display order", "type", "number", "helperText", "Controls the order in size labels (e.g. Diameter before Length \u2192 2.5*26).", "formControlName", "sortOrder", 3, "min", "step", "error"], [1, "attr-type-form__actions"], ["variant", "ghost", "type", "button", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading"]], template: function AttributeTypeFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, " Define an attribute type such as Diameter (mm), Length (mm), or Color. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function AttributeTypeFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(7, "app-input", 5);
        \u0275\u0275elementStart(8, "div", 6);
        \u0275\u0275element(9, "app-input", 7)(10, "app-select", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275element(11, "app-input", 9);
        \u0275\u0275elementStart(12, "div", 10)(13, "app-button", 11);
        \u0275\u0275listener("clicked", function AttributeTypeFormComponent_Template_app_button_clicked_13_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275text(14, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "app-button", 12);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit attribute type" : "Add attribute type", " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance(2);
        \u0275\u0275property("error", ctx.getError("unit"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.typeOptions);
        \u0275\u0275advance();
        \u0275\u0275property("min", 0)("step", 1)("error", ctx.getError("sortOrder"));
        \u0275\u0275advance(4);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Add type", " ");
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
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], styles: ["\n.attr-type-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n}\n.attr-type-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.attr-type-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.attr-type-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.attr-type-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.attr-type-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.attr-type-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 540px) {\n  .attr-type-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=attribute-type-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttributeTypeFormComponent, [{
    type: Component,
    args: [{ selector: "app-attribute-type-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="attr-type-dialog">
  <div class="attr-type-dialog__header">
    <h2 class="attr-type-dialog__title">
      {{ isEditMode ? 'Edit attribute type' : 'Add attribute type' }}
    </h2>
    <p class="attr-type-dialog__subtitle">
      Define an attribute type such as Diameter (mm), Length (mm), or Color.
    </p>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="attr-type-form" novalidate>
    <app-input
      label="Attribute name"
      placeholder="e.g. Diameter, Length, French size"
      [required]="true"
      [error]="getError('name')"
      formControlName="name"
    />

    <div class="attr-type-form__grid">
      <app-input
        label="Unit"
        placeholder="e.g. mm, Fr, ml"
        [error]="getError('unit')"
        formControlName="unit"
      />

      <app-select
        label="Value type"
        [required]="true"
        [options]="typeOptions"
        formControlName="type"
      />
    </div>

    <app-input
      label="Display order"
      type="number"
      [min]="0"
      [step]="1"
      helperText="Controls the order in size labels (e.g. Diameter before Length \u2192 2.5*26)."
      [error]="getError('sortOrder')"
      formControlName="sortOrder"
    />

    <div class="attr-type-form__actions">
      <app-button variant="ghost" type="button" (clicked)="onCancel()">
        Cancel
      </app-button>
      <app-button variant="primary" type="submit" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Add type' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/attribute/attribute-type-form/attribute-type-form.component.scss */\n.attr-type-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n}\n.attr-type-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.attr-type-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.attr-type-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.attr-type-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.attr-type-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.attr-type-form__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 540px) {\n  .attr-type-form__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=attribute-type-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AttributeTypeFormComponent, { className: "AttributeTypeFormComponent", filePath: "src/app/pages/attribute/attribute-type-form/attribute-type-form.component.ts", lineNumber: 55 });
})();

// src/app/pages/attribute/attribute-list/attribute-list.component.ts
var _c0 = () => ["attributes", "create"];
var _c1 = () => ["attributes", "edit"];
var _forTrack0 = ($index, $item) => $item._id;
function AttributeListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 16);
    \u0275\u0275listener("clicked", function AttributeListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddType());
    });
    \u0275\u0275element(2, "lucide-icon", 17);
    \u0275\u0275text(3, " Add attribute type ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function AttributeListComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "Loading attribute types...");
    \u0275\u0275elementEnd();
  }
}
function AttributeListComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "No attribute types found.");
    \u0275\u0275elementEnd();
  }
}
function AttributeListComponent_Conditional_19_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", item_r4.unit, ")");
  }
}
function AttributeListComponent_Conditional_19_For_2_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "button", 29);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_19_For_2_div_11_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEditType(item_r4, $event));
    });
    \u0275\u0275element(2, "lucide-icon", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 30);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_19_For_2_div_11_Template_button_click_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleTypeActive(item_r4, $event));
    });
    \u0275\u0275element(4, "lucide-icon", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
    \u0275\u0275advance();
    \u0275\u0275classProp("icon-btn--danger", item_r4.isActive);
    \u0275\u0275property("title", item_r4.isActive ? "Deactivate type" : "Activate type");
    \u0275\u0275attribute("aria-label", item_r4.isActive ? "Deactivate type" : "Activate type");
    \u0275\u0275advance();
    \u0275\u0275property("img", item_r4.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 14);
  }
}
function AttributeListComponent_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_19_For_2_Template_div_click_0_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectType(item_r4._id));
    })("keydown.enter", function AttributeListComponent_Conditional_19_For_2_Template_div_keydown_enter_0_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectType(item_r4._id));
    })("keydown.space", function AttributeListComponent_Conditional_19_For_2_Template_div_keydown_space_0_listener($event) {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.selectType(item_r4._id));
    });
    \u0275\u0275elementStart(1, "div", 20)(2, "div", 21)(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, AttributeListComponent_Conditional_19_For_2_Conditional_5_Template, 2, 1, "span", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 24)(7, "app-badge", 25);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-badge", 26);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, AttributeListComponent_Conditional_19_For_2_div_11_Template, 5, 8, "div", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("attr-type-item--selected", ctx_r1.selectedTypeId() === item_r4._id);
    \u0275\u0275attribute("aria-selected", ctx_r1.selectedTypeId() === item_r4._id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r4.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.unit ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.type);
    \u0275\u0275advance();
    \u0275\u0275property("tone", item_r4.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.isActive ? "Active" : "Inactive", " ");
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(9, _c1));
  }
}
function AttributeListComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, AttributeListComponent_Conditional_19_For_2_Template, 12, 10, "div", 18, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredTypes());
  }
}
function AttributeListComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 15);
  }
}
function AttributeListComponent_Conditional_22_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r1.selectedType().unit, ")");
  }
}
function AttributeListComponent_Conditional_22_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "app-quick-add-attribute-value", 36);
    \u0275\u0275listener("valueAdded", function AttributeListComponent_Conditional_22_div_11_Template_app_quick_add_attribute_value_valueAdded_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onValueQuickAdded());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("attributeTypeId", ctx_r1.selectedType()._id)("attributeName", ctx_r1.selectedType().name)("attributeUnit", ctx_r1.selectedType().unit || "")("valueType", ctx_r1.selectedType().type)("nextSortOrder", ctx_r1.nextValueSortOrder());
  }
}
function AttributeListComponent_Conditional_22_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "Loading values...");
    \u0275\u0275elementEnd();
  }
}
function AttributeListComponent_Conditional_22_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 33);
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43)(1, "button", 44);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const \u0275$index_127_r9 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.moveValue(\u0275$index_127_r9, -1));
    });
    \u0275\u0275element(2, "lucide-icon", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 45);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const \u0275$index_127_r9 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.moveValue(\u0275$index_127_r9, 1));
    });
    \u0275\u0275element(4, "lucide-icon", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext();
    const \u0275$index_127_r9 = ctx_r9.$index;
    const \u0275$count_127_r11 = ctx_r9.$count;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", \u0275$index_127_r9 === 0 || ctx_r1.reordering());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.ArrowUpIcon)("size", 14);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", \u0275$index_127_r9 === \u0275$count_127_r11 - 1 || ctx_r1.reordering());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.ArrowDownIcon)("size", 14);
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "input", 46);
    \u0275\u0275listener("ngModelChange", function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.editValueDraft.set($event));
    })("keydown.enter", function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template_input_keydown_enter_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const val_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.saveEditValue(val_r13));
    })("keydown.escape", function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template_input_keydown_escape_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.cancelEditValue());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 47);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r12);
      const val_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveEditValue(val_r13));
    });
    \u0275\u0275element(3, "lucide-icon", 17);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 48);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.cancelEditValue());
    });
    \u0275\u0275element(7, "lucide-icon", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.editValueDraft());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.savingEditValue());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CheckIcon)("size", 14);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.XIcon)("size", 14);
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedType().unit);
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_4_Conditional_2_Template, 2, 1, "span", 50);
  }
  if (rf & 2) {
    const val_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(val_r13.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedType().unit ? 2 : -1);
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_8_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const val_r13 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.startEditValue(val_r13));
    });
    \u0275\u0275element(1, "lucide-icon", 17);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Edit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275conditionalCreate(1, AttributeListComponent_Conditional_22_Conditional_14_For_2_div_8_Conditional_1_Template, 4, 2, "button", 52);
    \u0275\u0275elementStart(2, "button", 30);
    \u0275\u0275listener("click", function AttributeListComponent_Conditional_22_Conditional_14_For_2_div_8_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r14);
      const val_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleValueActive(val_r13));
    });
    \u0275\u0275element(3, "lucide-icon", 17);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const val_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.editingValueId() !== val_r13._id ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("icon-btn--danger", val_r13.isActive);
    \u0275\u0275property("title", val_r13.isActive ? "Deactivate value" : "Activate value");
    \u0275\u0275advance();
    \u0275\u0275property("img", val_r13.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(val_r13.isActive ? "Deactivate" : "Activate");
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275template(1, AttributeListComponent_Conditional_22_Conditional_14_For_2_div_1_Template, 5, 6, "div", 38);
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275conditionalCreate(3, AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_3_Template, 8, 6, "div", 40)(4, AttributeListComponent_Conditional_22_Conditional_14_For_2_Conditional_4_Template, 3, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 41)(6, "app-badge", 26);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AttributeListComponent_Conditional_22_Conditional_14_For_2_div_8_Template, 6, 7, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const val_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(5, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.editingValueId() === val_r13._id ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", val_r13.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", val_r13.isActive ? "Active" : "Inactive", " ");
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(6, _c1));
  }
}
function AttributeListComponent_Conditional_22_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275repeaterCreate(1, AttributeListComponent_Conditional_22_Conditional_14_For_2_Template, 9, 7, "div", 37, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.visibleValues());
  }
}
function AttributeListComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div")(2, "h2", 6);
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, AttributeListComponent_Conditional_22_Conditional_4_Template, 2, 1, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 7);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "label", 8)(8, "input", 9);
    \u0275\u0275listener("ngModelChange", function AttributeListComponent_Conditional_22_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showInactiveValues.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Show inactive");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, AttributeListComponent_Conditional_22_div_11_Template, 2, 5, "div", 32);
    \u0275\u0275conditionalCreate(12, AttributeListComponent_Conditional_22_Conditional_12_Template, 2, 0, "div", 12)(13, AttributeListComponent_Conditional_22_Conditional_13_Template, 1, 0, "app-empty-state", 33)(14, AttributeListComponent_Conditional_22_Conditional_14_Template, 3, 0, "div", 34);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedType().name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedType().unit ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Allowed ", ctx_r1.selectedType().type === "number" ? "numeric" : "list", " values ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.showInactiveValues());
    \u0275\u0275advance(3);
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loadingValues() ? 12 : ctx_r1.visibleValues().length === 0 ? 13 : 14);
  }
}
var AttributeListComponent = class _AttributeListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.attributeService = inject(AttributeService);
    this.uiService = inject(UiService);
    this.dialog = inject(MatDialog);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.CheckCircleIcon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.ArrowUpIcon = ArrowUp;
    this.ArrowDownIcon = ArrowDown;
    this.CheckIcon = Check;
    this.XIcon = X;
    this.types = signal([], ...ngDevMode ? [{ debugName: "types" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingTypes = signal(false, ...ngDevMode ? [{ debugName: "loadingTypes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.typeSearch = signal("", ...ngDevMode ? [{ debugName: "typeSearch" }] : (
      /* istanbul ignore next */
      []
    ));
    this.showInactiveTypes = signal(true, ...ngDevMode ? [{ debugName: "showInactiveTypes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedTypeId = signal(null, ...ngDevMode ? [{ debugName: "selectedTypeId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.values = signal([], ...ngDevMode ? [{ debugName: "values" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingValues = signal(false, ...ngDevMode ? [{ debugName: "loadingValues" }] : (
      /* istanbul ignore next */
      []
    ));
    this.showInactiveValues = signal(true, ...ngDevMode ? [{ debugName: "showInactiveValues" }] : (
      /* istanbul ignore next */
      []
    ));
    this.reordering = signal(false, ...ngDevMode ? [{ debugName: "reordering" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingValueId = signal(null, ...ngDevMode ? [{ debugName: "editingValueId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editValueDraft = signal("", ...ngDevMode ? [{ debugName: "editValueDraft" }] : (
      /* istanbul ignore next */
      []
    ));
    this.savingEditValue = signal(false, ...ngDevMode ? [{ debugName: "savingEditValue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredTypes = computed(() => {
      const search = this.typeSearch().trim().toLowerCase();
      const showInactive = this.showInactiveTypes();
      return this.types().filter((t) => {
        if (!showInactive && !t.isActive)
          return false;
        if (search) {
          const nameMatch = t.name.toLowerCase().includes(search);
          const unitMatch = (t.unit ?? "").toLowerCase().includes(search);
          if (!nameMatch && !unitMatch)
            return false;
        }
        return true;
      });
    }, ...ngDevMode ? [{ debugName: "filteredTypes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedType = computed(() => {
      const id = this.selectedTypeId();
      if (!id)
        return null;
      return this.types().find((t) => t._id === id) ?? null;
    }, ...ngDevMode ? [{ debugName: "selectedType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.visibleValues = computed(() => {
      const showInactive = this.showInactiveValues();
      const list = this.values().filter((v) => showInactive || v.isActive);
      return [...list].sort((a, b) => a.sortOrder - b.sortOrder || a.value.localeCompare(b.value));
    }, ...ngDevMode ? [{ debugName: "visibleValues" }] : (
      /* istanbul ignore next */
      []
    ));
    this.nextValueSortOrder = computed(() => {
      const list = this.values();
      if (list.length === 0)
        return 1;
      const maxOrder = Math.max(...list.map((v) => v.sortOrder ?? 0));
      return maxOrder + 1;
    }, ...ngDevMode ? [{ debugName: "nextValueSortOrder" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadTypes();
  }
  loadTypes(selectId) {
    this.loadingTypes.set(true);
    this.attributeService.getAllTypes({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingTypes.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Failed to load attribute types.");
          return;
        }
        const list = res.data ?? [];
        this.types.set(list);
        const targetId = selectId ?? (this.selectedTypeId() && list.some((t) => t._id === this.selectedTypeId()) ? this.selectedTypeId() : list[0]?._id ?? null);
        if (targetId) {
          this.selectType(targetId);
        } else {
          this.selectedTypeId.set(null);
          this.values.set([]);
        }
      },
      error: (err) => {
        this.loadingTypes.set(false);
        this.uiService.error(err?.error?.message || "Failed to load attribute types.");
      }
    });
  }
  selectType(typeId) {
    this.selectedTypeId.set(typeId);
    this.editingValueId.set(null);
    this.loadValues(typeId);
  }
  loadValues(typeId) {
    this.loadingValues.set(true);
    this.attributeService.getAllValues({ page: 1, pageSize: 500, attributeType: typeId }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingValues.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Failed to load attribute values.");
          return;
        }
        this.values.set(res.data ?? []);
      },
      error: (err) => {
        this.loadingValues.set(false);
        this.uiService.error(err?.error?.message || "Failed to load attribute values.");
      }
    });
  }
  openAddType() {
    const maxOrder = this.types().reduce((max, t) => Math.max(max, t.sortOrder ?? 0), 0);
    const data = {
      nextSortOrder: this.types().length > 0 ? maxOrder + 1 : 0
    };
    const ref = this.dialog.open(AttributeTypeFormComponent, {
      width: "480px",
      maxWidth: "95vw",
      data
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((created) => {
      if (created?._id) {
        this.loadTypes(created._id);
      }
    });
  }
  openEditType(typeItem, event) {
    event.stopPropagation();
    const data = { attributeType: typeItem };
    const ref = this.dialog.open(AttributeTypeFormComponent, {
      width: "480px",
      maxWidth: "95vw",
      data
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((updated) => {
      if (updated?._id) {
        this.loadTypes(updated._id);
      }
    });
  }
  toggleTypeActive(typeItem, event) {
    event.stopPropagation();
    const nextActive = !typeItem.isActive;
    this.attributeService.setTypeActive(typeItem._id, nextActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (!res.success) {
          this.uiService.error(res.message || "Failed to update attribute type status.");
          return;
        }
        this.uiService.success(nextActive ? `${typeItem.name} activated.` : `${typeItem.name} deactivated.`);
        this.loadTypes(typeItem._id);
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Failed to update attribute type status.");
      }
    });
  }
  onValueQuickAdded() {
    const typeId = this.selectedTypeId();
    if (typeId) {
      this.loadValues(typeId);
    }
  }
  startEditValue(item) {
    this.editingValueId.set(item._id);
    this.editValueDraft.set(item.value);
  }
  cancelEditValue() {
    this.editingValueId.set(null);
    this.editValueDraft.set("");
  }
  saveEditValue(item) {
    const trimmed = this.editValueDraft().trim();
    if (!trimmed) {
      this.uiService.error("Value cannot be empty.");
      return;
    }
    const selected = this.selectedType();
    if (selected?.type === "number" && !Number.isFinite(Number(trimmed))) {
      this.uiService.error("Value must be a valid number.");
      return;
    }
    this.savingEditValue.set(true);
    this.attributeService.updateValue(item._id, { value: trimmed }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.savingEditValue.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Failed to update value.");
          return;
        }
        this.editingValueId.set(null);
        this.uiService.success("Value updated.");
        const typeId = this.selectedTypeId();
        if (typeId)
          this.loadValues(typeId);
      },
      error: (err) => {
        this.savingEditValue.set(false);
        this.uiService.error(err?.error?.message || "Failed to update value.");
      }
    });
  }
  toggleValueActive(item) {
    const nextActive = !item.isActive;
    this.attributeService.setValueActive(item._id, nextActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (!res.success) {
          this.uiService.error(res.message || "Failed to update value status.");
          return;
        }
        this.uiService.success(nextActive ? `Value "${item.value}" activated.` : `Value "${item.value}" deactivated.`);
        const typeId = this.selectedTypeId();
        if (typeId)
          this.loadValues(typeId);
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Failed to update value status.");
      }
    });
  }
  moveValue(index, direction) {
    if (this.reordering())
      return;
    const list = [...this.visibleValues()];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length)
      return;
    const current = list[index];
    const target = list[targetIndex];
    const swapped = [...list];
    swapped[index] = target;
    swapped[targetIndex] = current;
    const updates = swapped.map((item, idx) => ({ item, nextOrder: idx })).filter(({ item, nextOrder }) => item.sortOrder !== nextOrder).map(({ item, nextOrder }) => this.attributeService.updateValue(item._id, { sortOrder: nextOrder }));
    if (updates.length === 0)
      return;
    this.reordering.set(true);
    forkJoin(updates).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.reordering.set(false);
        const typeId = this.selectedTypeId();
        if (typeId)
          this.loadValues(typeId);
      },
      error: (err) => {
        this.reordering.set(false);
        this.uiService.error(err?.error?.message || "Failed to reorder values.");
      }
    });
  }
  static {
    this.\u0275fac = function AttributeListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttributeListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AttributeListComponent, selectors: [["app-attribute-list"]], decls: 23, vars: 6, consts: [[1, "page"], ["title", "Attributes & sizes", "subtitle", "Manage product attribute types (e.g. Diameter, Length) and their allowed values"], [4, "appCan"], [1, "attr-split"], [1, "attr-panel", "attr-panel--types"], [1, "attr-panel__header"], [1, "attr-panel__title"], [1, "attr-panel__subtitle"], [1, "attr-toggle"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "attr-panel__search"], ["type", "search", "placeholder", "Filter types...", "aria-label", "Filter attribute types", 1, "attr-search-input", 3, "ngModelChange", "ngModel"], [1, "attr-panel__empty"], ["role", "listbox", "aria-label", "Attribute types", 1, "attr-type-list"], [1, "attr-panel", "attr-panel--values"], ["title", "Select an attribute type", "message", "Choose an attribute type from the left list to view, add, edit, or reorder its allowed values."], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["role", "option", "tabindex", "0", 1, "attr-type-item", 3, "attr-type-item--selected"], ["role", "option", "tabindex", "0", 1, "attr-type-item", 3, "click", "keydown.enter", "keydown.space"], [1, "attr-type-item__main"], [1, "attr-type-item__title-row"], [1, "attr-type-item__name"], [1, "attr-type-item__unit"], [1, "attr-type-item__badges"], ["tone", "neutral"], [3, "tone"], ["class", "attr-type-item__actions", 4, "appCan"], [1, "attr-type-item__actions"], ["type", "button", "title", "Edit attribute type", "aria-label", "Edit attribute type", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"], [1, "attr-panel__unit"], ["class", "attr-quick-add", 4, "appCan"], ["title", "No values yet", "message", "Use the quick-add box above to add allowed values for this attribute."], [1, "attr-values-list"], [1, "attr-quick-add"], [3, "valueAdded", "attributeTypeId", "attributeName", "attributeUnit", "valueType", "nextSortOrder"], [1, "attr-value-row"], ["class", "attr-value-row__reorder", 4, "appCan"], [1, "attr-value-row__value"], [1, "attr-value-edit"], [1, "attr-value-row__status"], ["class", "attr-value-row__actions", 4, "appCan"], [1, "attr-value-row__reorder"], ["type", "button", "title", "Move up", "aria-label", "Move up", 1, "icon-btn", 3, "click", "disabled"], ["type", "button", "title", "Move down", "aria-label", "Move down", 1, "icon-btn", 3, "click", "disabled"], ["type", "text", "aria-label", "Edit attribute value", 1, "attr-value-edit__input", 3, "ngModelChange", "keydown.enter", "keydown.escape", "ngModel"], ["type", "button", "title", "Save", 1, "icon-btn", "icon-btn--primary", 3, "click", "disabled"], ["type", "button", "title", "Cancel", 1, "icon-btn", 3, "click"], [1, "attr-value-row__text"], [1, "attr-value-row__unit"], [1, "attr-value-row__actions"], ["type", "button", "title", "Edit value", 1, "icon-btn"], ["type", "button", "title", "Edit value", 1, "icon-btn", 3, "click"]], template: function AttributeListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1);
        \u0275\u0275template(2, AttributeListComponent_ng_container_2_Template, 4, 2, "ng-container", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 3)(4, "aside", 4)(5, "div", 5)(6, "div")(7, "h2", 6);
        \u0275\u0275text(8, "Attribute types");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 7);
        \u0275\u0275text(10, "Select a type to manage its values");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "label", 8)(12, "input", 9);
        \u0275\u0275listener("ngModelChange", function AttributeListComponent_Template_input_ngModelChange_12_listener($event) {
          return ctx.showInactiveTypes.set($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "span");
        \u0275\u0275text(14, "Show inactive");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(15, "div", 10)(16, "input", 11);
        \u0275\u0275listener("ngModelChange", function AttributeListComponent_Template_input_ngModelChange_16_listener($event) {
          return ctx.typeSearch.set($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(17, AttributeListComponent_Conditional_17_Template, 2, 0, "div", 12)(18, AttributeListComponent_Conditional_18_Template, 2, 0, "div", 12)(19, AttributeListComponent_Conditional_19_Template, 3, 0, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 14);
        \u0275\u0275conditionalCreate(21, AttributeListComponent_Conditional_21_Template, 1, 0, "app-empty-state", 15)(22, AttributeListComponent_Conditional_22_Template, 15, 7);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_4_0;
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(5, _c0));
        \u0275\u0275advance(10);
        \u0275\u0275property("ngModel", ctx.showInactiveTypes());
        \u0275\u0275advance(4);
        \u0275\u0275property("ngModel", ctx.typeSearch());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loadingTypes() ? 17 : ctx.filteredTypes().length === 0 ? 18 : 19);
        \u0275\u0275advance(4);
        \u0275\u0275conditional((tmp_4_0 = !ctx.selectedType()) ? 21 : 22, tmp_4_0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      EmptyStateComponent,
      QuickAddAttributeValueComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.attr-split[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);\n  gap: var(--space-4);\n  align-items: start;\n}\n.attr-panel[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.attr-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.attr-panel__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.attr-panel__unit[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--color-muted);\n}\n.attr-panel__subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.attr-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--color-muted);\n  cursor: pointer;\n  white-space: nowrap;\n}\n.attr-search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 34px;\n  padding: 4px var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n}\n.attr-search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.attr-panel__empty[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n.attr-type-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.attr-type-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.attr-type-item[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.attr-type-item--selected[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.attr-type-item__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.attr-type-item__title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  flex-wrap: wrap;\n}\n.attr-type-item__name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.attr-type-item__unit[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.attr-type-item__badges[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.attr-type-item__actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.attr-quick-add[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  background-color: var(--color-bg);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.attr-values-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.attr-value-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) 90px auto;\n  gap: var(--space-3);\n  align-items: center;\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.attr-value-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.attr-value-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.attr-value-row__reorder[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.attr-value-row__value[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  min-width: 0;\n}\n.attr-value-row__text[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n  word-break: break-word;\n}\n.attr-value-row__unit[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.attr-value-edit[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-1);\n  width: 100%;\n}\n.attr-value-edit__input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 80px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-accent);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n}\n.attr-value-row__actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.icon-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.icon-btn--primary[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  color: var(--color-accent);\n}\n@media (max-width: 900px) {\n  .attr-split[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .attr-value-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: var(--space-2);\n  }\n  .attr-value-row__actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=attribute-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttributeListComponent, [{
    type: Component,
    args: [{ selector: "app-attribute-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      EmptyStateComponent,
      QuickAddAttributeValueComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Attributes & sizes"
    subtitle="Manage product attribute types (e.g. Diameter, Length) and their allowed values"
  >
    <ng-container *appCan="['attributes', 'create']">
      <app-button variant="primary" (clicked)="openAddType()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add attribute type
      </app-button>
    </ng-container>
  </app-page-header>

  <div class="attr-split">
    <aside class="attr-panel attr-panel--types">
      <div class="attr-panel__header">
        <div>
          <h2 class="attr-panel__title">Attribute types</h2>
          <p class="attr-panel__subtitle">Select a type to manage its values</p>
        </div>
        <label class="attr-toggle">
          <input
            type="checkbox"
            [ngModel]="showInactiveTypes()"
            (ngModelChange)="showInactiveTypes.set($event)"
          />
          <span>Show inactive</span>
        </label>
      </div>

      <div class="attr-panel__search">
        <input
          type="search"
          class="attr-search-input"
          placeholder="Filter types..."
          [ngModel]="typeSearch()"
          (ngModelChange)="typeSearch.set($event)"
          aria-label="Filter attribute types"
        />
      </div>

      @if (loadingTypes()) {
        <div class="attr-panel__empty">Loading attribute types...</div>
      } @else if (filteredTypes().length === 0) {
        <div class="attr-panel__empty">No attribute types found.</div>
      } @else {
        <div class="attr-type-list" role="listbox" aria-label="Attribute types">
          @for (item of filteredTypes(); track item._id) {
            <div
              class="attr-type-item"
              [class.attr-type-item--selected]="selectedTypeId() === item._id"
              role="option"
              [attr.aria-selected]="selectedTypeId() === item._id"
              tabindex="0"
              (click)="selectType(item._id)"
              (keydown.enter)="selectType(item._id)"
              (keydown.space)="$event.preventDefault(); selectType(item._id)"
            >
              <div class="attr-type-item__main">
                <div class="attr-type-item__title-row">
                  <span class="attr-type-item__name">{{ item.name }}</span>
                  @if (item.unit) {
                    <span class="attr-type-item__unit">({{ item.unit }})</span>
                  }
                </div>
                <div class="attr-type-item__badges">
                  <app-badge tone="neutral">{{ item.type }}</app-badge>
                  <app-badge [tone]="item.isActive ? 'positive' : 'neutral'">
                    {{ item.isActive ? 'Active' : 'Inactive' }}
                  </app-badge>
                </div>
              </div>

              <div class="attr-type-item__actions" *appCan="['attributes', 'edit']">
                <button
                  type="button"
                  class="icon-btn"
                  title="Edit attribute type"
                  aria-label="Edit attribute type"
                  (click)="openEditType(item, $event)"
                >
                  <lucide-icon [img]="PencilIcon" [size]="14" />
                </button>
                <button
                  type="button"
                  class="icon-btn"
                  [class.icon-btn--danger]="item.isActive"
                  [title]="item.isActive ? 'Deactivate type' : 'Activate type'"
                  [attr.aria-label]="item.isActive ? 'Deactivate type' : 'Activate type'"
                  (click)="toggleTypeActive(item, $event)"
                >
                  <lucide-icon
                    [img]="item.isActive ? XCircleIcon : CheckCircleIcon"
                    [size]="14"
                  />
                </button>
              </div>
            </div>
          }
        </div>
      }
    </aside>

    <div class="attr-panel attr-panel--values">
      @if (!selectedType(); as _) {
        <app-empty-state
          title="Select an attribute type"
          message="Choose an attribute type from the left list to view, add, edit, or reorder its allowed values."
        />
      } @else {
        <div class="attr-panel__header">
          <div>
            <h2 class="attr-panel__title">
              {{ selectedType()!.name }}
              @if (selectedType()!.unit) {
                <span class="attr-panel__unit">({{ selectedType()!.unit }})</span>
              }
            </h2>
            <p class="attr-panel__subtitle">
              Allowed {{ selectedType()!.type === 'number' ? 'numeric' : 'list' }} values
            </p>
          </div>

          <label class="attr-toggle">
            <input
              type="checkbox"
              [ngModel]="showInactiveValues()"
              (ngModelChange)="showInactiveValues.set($event)"
            />
            <span>Show inactive</span>
          </label>
        </div>

        <div class="attr-quick-add" *appCan="['attributes', 'create']">
          <app-quick-add-attribute-value
            [attributeTypeId]="selectedType()!._id"
            [attributeName]="selectedType()!.name"
            [attributeUnit]="selectedType()!.unit || ''"
            [valueType]="selectedType()!.type"
            [nextSortOrder]="nextValueSortOrder()"
            (valueAdded)="onValueQuickAdded()"
          />
        </div>

        @if (loadingValues()) {
          <div class="attr-panel__empty">Loading values...</div>
        } @else if (visibleValues().length === 0) {
          <app-empty-state
            title="No values yet"
            message="Use the quick-add box above to add allowed values for this attribute."
          />
        } @else {
          <div class="attr-values-list">
            @for (val of visibleValues(); track val._id; let idx = $index; let last = $last) {
              <div class="attr-value-row">
                <div class="attr-value-row__reorder" *appCan="['attributes', 'edit']">
                  <button
                    type="button"
                    class="icon-btn"
                    title="Move up"
                    aria-label="Move up"
                    [disabled]="idx === 0 || reordering()"
                    (click)="moveValue(idx, -1)"
                  >
                    <lucide-icon [img]="ArrowUpIcon" [size]="14" />
                  </button>
                  <button
                    type="button"
                    class="icon-btn"
                    title="Move down"
                    aria-label="Move down"
                    [disabled]="last || reordering()"
                    (click)="moveValue(idx, 1)"
                  >
                    <lucide-icon [img]="ArrowDownIcon" [size]="14" />
                  </button>
                </div>

                <div class="attr-value-row__value">
                  @if (editingValueId() === val._id) {
                    <div class="attr-value-edit">
                      <input
                        type="text"
                        class="attr-value-edit__input"
                        [ngModel]="editValueDraft()"
                        (ngModelChange)="editValueDraft.set($event)"
                        (keydown.enter)="$event.preventDefault(); saveEditValue(val)"
                        (keydown.escape)="cancelEditValue()"
                        aria-label="Edit attribute value"
                      />
                      <button
                        type="button"
                        class="icon-btn icon-btn--primary"
                        title="Save"
                        [disabled]="savingEditValue()"
                        (click)="saveEditValue(val)"
                      >
                        <lucide-icon [img]="CheckIcon" [size]="14" />
                        <span>Save</span>
                      </button>
                      <button
                        type="button"
                        class="icon-btn"
                        title="Cancel"
                        (click)="cancelEditValue()"
                      >
                        <lucide-icon [img]="XIcon" [size]="14" />
                      </button>
                    </div>
                  } @else {
                    <span class="attr-value-row__text">{{ val.value }}</span>
                    @if (selectedType()!.unit) {
                      <span class="attr-value-row__unit">{{ selectedType()!.unit }}</span>
                    }
                  }
                </div>

                <div class="attr-value-row__status">
                  <app-badge [tone]="val.isActive ? 'positive' : 'neutral'">
                    {{ val.isActive ? 'Active' : 'Inactive' }}
                  </app-badge>
                </div>

                <div class="attr-value-row__actions" *appCan="['attributes', 'edit']">
                  @if (editingValueId() !== val._id) {
                    <button
                      type="button"
                      class="icon-btn"
                      title="Edit value"
                      (click)="startEditValue(val)"
                    >
                      <lucide-icon [img]="PencilIcon" [size]="14" />
                      <span>Edit</span>
                    </button>
                  }

                  <button
                    type="button"
                    class="icon-btn"
                    [class.icon-btn--danger]="val.isActive"
                    [title]="val.isActive ? 'Deactivate value' : 'Activate value'"
                    (click)="toggleValueActive(val)"
                  >
                    <lucide-icon
                      [img]="val.isActive ? XCircleIcon : CheckCircleIcon"
                      [size]="14"
                    />
                    <span>{{ val.isActive ? 'Deactivate' : 'Activate' }}</span>
                  </button>
                </div>
              </div>
            }
          </div>
        }
      }
    </div>
  </div>
</section>
`, styles: ["/* src/app/pages/attribute/attribute-list/attribute-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.attr-split {\n  display: grid;\n  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);\n  gap: var(--space-4);\n  align-items: start;\n}\n.attr-panel {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.attr-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.attr-panel__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.attr-panel__unit {\n  font-weight: 400;\n  color: var(--color-muted);\n}\n.attr-panel__subtitle {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.attr-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--color-muted);\n  cursor: pointer;\n  white-space: nowrap;\n}\n.attr-search-input {\n  width: 100%;\n  min-height: 34px;\n  padding: 4px var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n}\n.attr-search-input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.attr-panel__empty {\n  padding: var(--space-5);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: var(--font-size-body);\n}\n.attr-type-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.attr-type-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.attr-type-item:hover {\n  background-color: var(--color-row-hover);\n}\n.attr-type-item--selected {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.attr-type-item__main {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.attr-type-item__title-row {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  flex-wrap: wrap;\n}\n.attr-type-item__name {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.attr-type-item__unit {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.attr-type-item__badges {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.attr-type-item__actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.attr-quick-add {\n  padding: var(--space-3);\n  background-color: var(--color-bg);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.attr-values-list {\n  display: flex;\n  flex-direction: column;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.attr-value-row {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) 90px auto;\n  gap: var(--space-3);\n  align-items: center;\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.attr-value-row:last-child {\n  border-bottom: none;\n}\n.attr-value-row:hover {\n  background-color: var(--color-row-hover);\n}\n.attr-value-row__reorder {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.attr-value-row__value {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  min-width: 0;\n}\n.attr-value-row__text {\n  font-weight: 500;\n  color: var(--color-ink);\n  word-break: break-word;\n}\n.attr-value-row__unit {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.attr-value-edit {\n  display: flex;\n  align-items: center;\n  gap: var(--space-1);\n  width: 100%;\n}\n.attr-value-edit__input {\n  flex: 1;\n  min-width: 80px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-accent);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n}\n.attr-value-row__actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover:not(:disabled) {\n  background-color: var(--color-row-hover);\n}\n.icon-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n.icon-btn--primary {\n  border-color: var(--color-accent);\n  color: var(--color-accent);\n}\n@media (max-width: 900px) {\n  .attr-split {\n    grid-template-columns: 1fr;\n  }\n  .attr-value-row {\n    grid-template-columns: 1fr;\n    gap: var(--space-2);\n  }\n  .attr-value-row__actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=attribute-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AttributeListComponent, { className: "AttributeListComponent", filePath: "src/app/pages/attribute/attribute-list/attribute-list.component.ts", lineNumber: 64 });
})();
export {
  AttributeListComponent
};
//# sourceMappingURL=chunk-FYRFHBRU.js.map
