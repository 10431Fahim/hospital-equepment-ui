import {
  ExpenseNavComponent
} from "./chunk-6SVG7V24.js";
import {
  ExpenseService
} from "./chunk-YHWGELFD.js";
import {
  currentMonthKey,
  getAccountName,
  getCategoryName,
  getRefId
} from "./chunk-FLNT5QYW.js";
import {
  todayIsoDate
} from "./chunk-JKKEHDHC.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  DateInputComponent,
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
  TabsComponent,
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
  BellRing,
  CircleCheck,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/expense/recurring/recurring.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function RecurringComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function RecurringComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddTemplate());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "New recurring");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function RecurringComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "label", 10);
    \u0275\u0275text(2, "Month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 11);
    \u0275\u0275listener("ngModelChange", function RecurringComponent_Conditional_6_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMonthChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.month());
  }
}
function RecurringComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "Loading reminders...");
    \u0275\u0275elementEnd();
  }
}
function RecurringComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 13);
  }
}
function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", ctx_r1.getCategoryName(item_r4.subCategory));
  }
}
function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 To: ", item_r4.paidTo);
  }
}
function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 26);
    \u0275\u0275listener("clicked", function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_22_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r5);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.startConfirm(item_r4));
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Confirm and create");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CheckCircleIcon)("size", 15);
  }
}
function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 27);
    \u0275\u0275listener("ngSubmit", function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_23_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r6);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.submitConfirm(item_r4));
    });
    \u0275\u0275elementStart(1, "div", 28);
    \u0275\u0275element(2, "app-date-input", 29)(3, "app-input", 30)(4, "app-select", 31)(5, "app-input", 32)(6, "app-input", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 34)(8, "app-button", 35);
    \u0275\u0275listener("clicked", function RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_23_Template_app_button_clicked_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.cancelConfirm());
    });
    \u0275\u0275text(9, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "app-button", 36);
    \u0275\u0275text(11, " Confirm and create expense ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("formGroup", ctx_r1.confirmForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("min", 1)("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.accountOptions())("required", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("loading", ctx_r1.submittingConfirm())("disabled", ctx_r1.submittingConfirm());
  }
}
function RecurringComponent_Conditional_7_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "div", 17)(3, "div", 18)(4, "span", 19);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-badge", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 21)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_11_Template, 2, 1, "span");
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_17_Template, 2, 1, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 22)(19, "span", 23);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_22_Template, 4, 2, "app-button", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(23, RecurringComponent_Conditional_7_Conditional_3_For_2_Conditional_23_Template, 12, 8, "form", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r4.title);
    \u0275\u0275advance();
    \u0275\u0275property("tone", item_r4.isDue ? "warning" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.isDue ? "Due" : "Upcoming", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getCategoryName(item_r4.category));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.subCategory ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 Due ", \u0275\u0275pipeBind1(14, 11, item_r4.dueDate));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\xB7 ", ctx_r1.getAccountName(item_r4.account));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.paidTo ? 17 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 13, item_r4.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canCreate() && ctx_r1.confirmingReminderId() !== item_r4._id ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.confirmingReminderId() === item_r4._id ? 23 : -1);
  }
}
function RecurringComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, RecurringComponent_Conditional_7_Conditional_3_For_2_Template, 24, 15, "div", 15, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.reminders());
  }
}
function RecurringComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7);
    \u0275\u0275conditionalCreate(1, RecurringComponent_Conditional_7_Conditional_1_Template, 2, 0, "div", 12)(2, RecurringComponent_Conditional_7_Conditional_2_Template, 1, 0, "app-empty-state", 13)(3, RecurringComponent_Conditional_7_Conditional_3_Template, 3, 0, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loadingReminders() ? 1 : ctx_r1.reminders().length === 0 ? 2 : 3);
  }
}
function RecurringComponent_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 39);
    \u0275\u0275listener("ngSubmit", function RecurringComponent_Conditional_8_Conditional_0_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveTemplate());
    });
    \u0275\u0275elementStart(1, "h2", 40);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 41);
    \u0275\u0275element(4, "app-input", 42)(5, "app-input", 43)(6, "app-select", 44)(7, "app-select", 45)(8, "app-input", 46)(9, "app-select", 47)(10, "app-input", 32)(11, "app-input", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 49)(13, "app-button", 50);
    \u0275\u0275listener("clicked", function RecurringComponent_Conditional_8_Conditional_0_Template_app_button_clicked_13_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeTemplateForm());
    });
    \u0275\u0275text(14, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-button", 51);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r1.templateForm);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingTemplateId() ? "Edit recurring expense" : "New recurring expense", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("error", ctx_r1.templateError("title"));
    \u0275\u0275advance();
    \u0275\u0275property("min", 1)("max", 31)("required", true)("error", ctx_r1.templateError("dayOfMonth"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.categoryOptions())("required", true)("error", ctx_r1.templateError("category"));
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", ctx_r1.subCategoryOptions().length ? "Optional sub-category" : "No sub-categories")("options", ctx_r1.subCategoryOptions())("allowEmpty", true)("disabled", ctx_r1.subCategoryOptions().length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("min", 1)("required", true)("error", ctx_r1.templateError("amount"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.accountOptions())("required", true)("error", ctx_r1.templateError("account"));
    \u0275\u0275advance(6);
    \u0275\u0275property("loading", ctx_r1.savingTemplate())("disabled", ctx_r1.savingTemplate());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingTemplateId() ? "Save changes" : "Create recurring", " ");
  }
}
function RecurringComponent_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "Loading recurring templates...");
    \u0275\u0275elementEnd();
  }
}
function RecurringComponent_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 38);
  }
}
function RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tpl_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", ctx_r1.getCategoryName(tpl_r8.subCategory));
  }
}
function RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tpl_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 To: ", tpl_r8.paidTo);
  }
}
function RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52)(1, "app-button", 53);
    \u0275\u0275listener("clicked", function RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_21_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r9);
      const tpl_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openEditTemplate(tpl_r8));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-button", 53);
    \u0275\u0275listener("clicked", function RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_21_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r9);
      const tpl_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleTemplateActive(tpl_r8));
    });
    \u0275\u0275element(6, "lucide-icon", 9);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const tpl_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EditIcon)("size", 14);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.PowerIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tpl_r8.isActive ? "Pause" : "Activate");
  }
}
function RecurringComponent_Conditional_8_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "div", 17)(3, "div", 18)(4, "span", 19);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-badge", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 21)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_11_Template, 2, 1, "span");
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(16, RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_16_Template, 2, 1, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 22)(18, "span", 23);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, RecurringComponent_Conditional_8_Conditional_4_For_2_Conditional_21_Template, 9, 5, "div", 52);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const tpl_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(tpl_r8.title);
    \u0275\u0275advance();
    \u0275\u0275property("tone", tpl_r8.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tpl_r8.isActive ? "Active" : "Paused", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getCategoryName(tpl_r8.category));
    \u0275\u0275advance();
    \u0275\u0275conditional(tpl_r8.subCategory ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 Day ", tpl_r8.dayOfMonth, " of month");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", ctx_r1.getAccountName(tpl_r8.account));
    \u0275\u0275advance();
    \u0275\u0275conditional(tpl_r8.paidTo ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 10, tpl_r8.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canEdit() ? 21 : -1);
  }
}
function RecurringComponent_Conditional_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, RecurringComponent_Conditional_8_Conditional_4_For_2_Template, 22, 12, "div", 15, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.templates());
  }
}
function RecurringComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RecurringComponent_Conditional_8_Conditional_0_Template, 17, 24, "form", 37);
    \u0275\u0275elementStart(1, "section", 7);
    \u0275\u0275conditionalCreate(2, RecurringComponent_Conditional_8_Conditional_2_Template, 2, 0, "div", 12)(3, RecurringComponent_Conditional_8_Conditional_3_Template, 1, 0, "app-empty-state", 38)(4, RecurringComponent_Conditional_8_Conditional_4_Template, 3, 0, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.showTemplateForm() ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.loadingTemplates() ? 2 : ctx_r1.templates().length === 0 ? 3 : 4);
  }
}
var RecurringComponent = class _RecurringComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.expenseService = inject(ExpenseService);
    this.accountService = inject(AccountService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.BellRingIcon = BellRing;
    this.CheckCircleIcon = CircleCheck;
    this.EditIcon = PenLine;
    this.PowerIcon = Power;
    this.activeSection = signal("reminders", ...ngDevMode ? [{ debugName: "activeSection" }] : (
      /* istanbul ignore next */
      []
    ));
    this.month = signal(currentMonthKey(), ...ngDevMode ? [{ debugName: "month" }] : (
      /* istanbul ignore next */
      []
    ));
    this.reminders = signal([], ...ngDevMode ? [{ debugName: "reminders" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingReminders = signal(false, ...ngDevMode ? [{ debugName: "loadingReminders" }] : (
      /* istanbul ignore next */
      []
    ));
    this.templates = signal([], ...ngDevMode ? [{ debugName: "templates" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingTemplates = signal(false, ...ngDevMode ? [{ debugName: "loadingTemplates" }] : (
      /* istanbul ignore next */
      []
    ));
    this.allCategories = signal([], ...ngDevMode ? [{ debugName: "allCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategoryId = signal("", ...ngDevMode ? [{ debugName: "selectedCategoryId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.showTemplateForm = signal(false, ...ngDevMode ? [{ debugName: "showTemplateForm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingTemplateId = signal(null, ...ngDevMode ? [{ debugName: "editingTemplateId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.savingTemplate = signal(false, ...ngDevMode ? [{ debugName: "savingTemplate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submittedTemplate = signal(false, ...ngDevMode ? [{ debugName: "submittedTemplate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.confirmingReminderId = signal(null, ...ngDevMode ? [{ debugName: "confirmingReminderId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submittingConfirm = signal(false, ...ngDevMode ? [{ debugName: "submittingConfirm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCreate = computed(() => this.permissionService.can("expenses", "create"), ...ngDevMode ? [{ debugName: "canCreate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEdit = computed(() => this.permissionService.can("expenses", "edit"), ...ngDevMode ? [{ debugName: "canEdit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sectionTabs = computed(() => [
      {
        id: "reminders",
        label: "Monthly reminders",
        count: this.reminders().length
      },
      {
        id: "templates",
        label: "Recurring templates",
        count: this.templates().length
      }
    ], ...ngDevMode ? [{ debugName: "sectionTabs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryOptions = computed(() => this.allCategories().filter((c) => !c.parent && c.isActive).map((c) => ({ label: c.name, value: c._id })), ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.subCategoryOptions = computed(() => {
      const parentId = this.selectedCategoryId();
      if (!parentId)
        return [];
      return this.allCategories().filter((c) => getRefId(c.parent) === parentId && c.isActive).map((c) => ({ label: c.name, value: c._id }));
    }, ...ngDevMode ? [{ debugName: "subCategoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.templateForm = this.fb.nonNullable.group({
      title: ["", [Validators.required]],
      category: ["", [Validators.required]],
      subCategory: [""],
      amount: [null, [Validators.required, Validators.min(1)]],
      account: ["", [Validators.required]],
      dayOfMonth: [1, [Validators.required, Validators.min(1), Validators.max(31)]],
      paidTo: [""],
      note: [""]
    });
    this.confirmForm = this.fb.nonNullable.group({
      date: [todayIsoDate(), [Validators.required]],
      amount: [1, [Validators.required, Validators.min(1)]],
      account: ["", [Validators.required]],
      paidTo: [""],
      note: [""]
    });
    this.getCategoryName = getCategoryName;
    this.getAccountName = getAccountName;
  }
  ngOnInit() {
    this.loadCategories();
    this.loadAccounts();
    this.loadReminders();
    this.loadTemplates();
    this.templateForm.controls.category.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((categoryId) => {
      this.selectedCategoryId.set(categoryId || "");
      this.templateForm.controls.subCategory.setValue("");
    });
  }
  onSectionChange(tabId) {
    this.activeSection.set(tabId === "templates" ? "templates" : "reminders");
  }
  onMonthChange(newMonth) {
    if (!newMonth)
      return;
    this.month.set(newMonth);
    this.confirmingReminderId.set(null);
    this.loadReminders();
  }
  // ---------------------------------------------------------------------------
  // Reminders (Confirm & Create)
  // ---------------------------------------------------------------------------
  startConfirm(reminder) {
    this.confirmingReminderId.set(reminder._id);
    this.confirmForm.reset({
      date: todayIsoDate(),
      amount: reminder.amount,
      account: getRefId(reminder.account),
      paidTo: reminder.paidTo || "",
      note: reminder.note || ""
    });
  }
  cancelConfirm() {
    this.confirmingReminderId.set(null);
  }
  submitConfirm(reminder) {
    this.confirmForm.markAllAsTouched();
    if (this.confirmForm.invalid || this.submittingConfirm()) {
      return;
    }
    const v = this.confirmForm.getRawValue();
    const amount = Math.round(Number(v.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error("Enter a valid amount of at least 1.");
      return;
    }
    const payload = {
      month: this.month(),
      date: v.date,
      amount,
      account: v.account,
      paidTo: v.paidTo.trim() || void 0,
      note: v.note.trim() || void 0
    };
    this.submittingConfirm.set(true);
    this.expenseService.confirmRecurring(reminder._id, payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.submittingConfirm.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not confirm recurring expense.");
          return;
        }
        this.confirmingReminderId.set(null);
        this.uiService.success("Expense created and cash-out recorded.");
        this.loadReminders();
      },
      error: (err) => {
        this.submittingConfirm.set(false);
        this.uiService.error(err?.error?.message || "Could not confirm recurring expense.");
      }
    });
  }
  // ---------------------------------------------------------------------------
  // Templates CRUD
  // ---------------------------------------------------------------------------
  openAddTemplate() {
    this.activeSection.set("templates");
    this.editingTemplateId.set(null);
    this.submittedTemplate.set(false);
    this.selectedCategoryId.set("");
    this.templateForm.reset({
      title: "",
      category: "",
      subCategory: "",
      amount: null,
      account: "",
      dayOfMonth: 1,
      paidTo: "",
      note: ""
    });
    this.showTemplateForm.set(true);
  }
  openEditTemplate(item) {
    this.editingTemplateId.set(item._id);
    this.submittedTemplate.set(false);
    const catId = getRefId(item.category);
    this.selectedCategoryId.set(catId);
    this.templateForm.reset({
      title: item.title,
      category: catId,
      subCategory: getRefId(item.subCategory),
      amount: item.amount,
      account: getRefId(item.account),
      dayOfMonth: item.dayOfMonth,
      paidTo: item.paidTo || "",
      note: item.note || ""
    });
    this.showTemplateForm.set(true);
  }
  closeTemplateForm() {
    this.showTemplateForm.set(false);
    this.editingTemplateId.set(null);
  }
  templateError(field) {
    const ctrl = this.templateForm.controls[field];
    if (!ctrl || !ctrl.touched && !this.submittedTemplate() || !ctrl.errors) {
      return "";
    }
    if (ctrl.errors["required"])
      return "This field is required.";
    if (ctrl.errors["min"])
      return "Value is too low.";
    if (ctrl.errors["max"])
      return "Day of month must be 1 to 31.";
    return "Invalid value.";
  }
  saveTemplate() {
    this.submittedTemplate.set(true);
    this.templateForm.markAllAsTouched();
    if (this.templateForm.invalid || this.savingTemplate()) {
      return;
    }
    const v = this.templateForm.getRawValue();
    const payload = {
      title: v.title.trim(),
      category: v.category,
      subCategory: v.subCategory || null,
      amount: Math.round(Number(v.amount)),
      account: v.account,
      dayOfMonth: Math.round(Number(v.dayOfMonth)),
      paidTo: v.paidTo.trim() || void 0,
      note: v.note.trim() || void 0
    };
    this.savingTemplate.set(true);
    const id = this.editingTemplateId();
    const req$ = id ? this.expenseService.updateRecurring(id, payload) : this.expenseService.createRecurring(payload);
    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.savingTemplate.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not save recurring expense.");
          return;
        }
        this.uiService.success(id ? "Recurring expense updated." : "Recurring expense created.");
        this.closeTemplateForm();
        this.loadTemplates();
        this.loadReminders();
      },
      error: (err) => {
        this.savingTemplate.set(false);
        this.uiService.error(err?.error?.message || "Could not save recurring expense.");
      }
    });
  }
  toggleTemplateActive(item) {
    this.expenseService.setRecurringActive(item._id, !item.isActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (!res.success) {
          this.uiService.error(res.message || "Could not update status.");
          return;
        }
        this.uiService.success(item.isActive ? "Recurring expense paused." : "Recurring expense activated.");
        this.loadTemplates();
        this.loadReminders();
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update status.");
      }
    });
  }
  loadReminders() {
    this.loadingReminders.set(true);
    this.expenseService.getRecurringReminders(this.month()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.reminders.set(res.data ?? []);
        this.loadingReminders.set(false);
      },
      error: () => {
        this.loadingReminders.set(false);
        this.uiService.error("Failed to load recurring reminders.");
      }
    });
  }
  loadTemplates() {
    this.loadingTemplates.set(true);
    this.expenseService.getAllRecurring({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.templates.set(res.data ?? []);
        this.loadingTemplates.set(false);
      },
      error: () => {
        this.loadingTemplates.set(false);
        this.uiService.error("Failed to load recurring templates.");
      }
    });
  }
  loadCategories() {
    this.expenseService.getAllCategories({ page: 1, pageSize: 200, isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.allCategories.set(res.data ?? []);
      }
    });
  }
  loadAccounts() {
    this.accountService.getAllAccounts({ page: 1, pageSize: 100, isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data ?? [];
        this.accountOptions.set(items.map((a) => ({ label: a.name, value: a._id })));
      }
    });
  }
  static {
    this.\u0275fac = function RecurringComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RecurringComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RecurringComponent, selectors: [["app-recurring"]], decls: 9, vars: 5, consts: [[1, "recurring-page"], ["title", "Recurring expenses & reminders", "subtitle", "Monthly reminders for rent, salaries, and fixed bills. Nothing is paid automatically."], [4, "appCan"], ["active", "recurring"], [1, "section-bar"], [3, "tabChange", "tabs", "activeTab"], [1, "month-picker"], [1, "surface-card"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["for", "reminder-month", 1, "month-picker__label"], ["id", "reminder-month", "type", "month", 1, "ui-field__control", "month-picker__input", 3, "ngModelChange", "ngModel"], [1, "loading-state"], ["title", "No pending reminders for this month", "message", "All active recurring expenses for this month have been confirmed, or none are scheduled yet."], [1, "reminder-list"], [1, "reminder-card"], [1, "reminder-card__main"], [1, "reminder-card__info"], [1, "reminder-card__title-row"], [1, "reminder-card__title"], [3, "tone"], [1, "reminder-card__meta"], [1, "reminder-card__right"], [1, "reminder-card__amount", "tabular"], ["variant", "primary", "size", "sm"], [1, "confirm-panel", 3, "formGroup"], ["variant", "primary", "size", "sm", 3, "clicked"], [1, "confirm-panel", 3, "ngSubmit", "formGroup"], [1, "confirm-panel__grid"], ["label", "Payment date", "formControlName", "date", 3, "required"], ["label", "Amount (BDT)", "type", "number", "align", "right", "formControlName", "amount", 3, "min", "required"], ["label", "Paid from account", "formControlName", "account", 3, "options", "required"], ["label", "Paid to", "placeholder", "Optional", "formControlName", "paidTo"], ["label", "Note", "placeholder", "Optional note", "formControlName", "note"], [1, "confirm-panel__actions"], ["variant", "secondary", "size", "sm", "type", "button", 3, "clicked"], ["variant", "primary", "size", "sm", "type", "submit", 3, "loading", "disabled"], [1, "surface-card", "template-form", 3, "formGroup"], ["title", "No recurring expenses yet", "message", "Add monthly rent, salaries, or utility bills to get monthly reminders."], [1, "surface-card", "template-form", 3, "ngSubmit", "formGroup"], [1, "template-form__title"], [1, "template-form__grid"], ["label", "Title", "placeholder", "e.g. Office Rent, Staff Salary", "formControlName", "title", 3, "required", "error"], ["label", "Day of month (1-31)", "type", "number", "align", "right", "formControlName", "dayOfMonth", 3, "min", "max", "required", "error"], ["label", "Category", "placeholder", "Select category", "formControlName", "category", 3, "options", "required", "error"], ["label", "Sub-category", "formControlName", "subCategory", 3, "placeholder", "options", "allowEmpty", "disabled"], ["label", "Default amount (BDT)", "type", "number", "align", "right", "formControlName", "amount", 3, "min", "required", "error"], ["label", "Default account", "placeholder", "Select account", "formControlName", "account", 3, "options", "required", "error"], ["label", "Note", "placeholder", "Optional", "formControlName", "note"], [1, "template-form__actions"], ["variant", "secondary", "type", "button", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading", "disabled"], [1, "action-group"], ["variant", "ghost", "size", "sm", 3, "clicked"]], template: function RecurringComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1);
        \u0275\u0275template(2, RecurringComponent_ng_container_2_Template, 5, 2, "ng-container", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275element(3, "app-expense-nav", 3);
        \u0275\u0275elementStart(4, "div", 4)(5, "app-tabs", 5);
        \u0275\u0275listener("tabChange", function RecurringComponent_Template_app_tabs_tabChange_5_listener($event) {
          return ctx.onSectionChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, RecurringComponent_Conditional_6_Template, 4, 1, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, RecurringComponent_Conditional_7_Template, 4, 1, "section", 7)(8, RecurringComponent_Conditional_8_Template, 5, 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", "expenses:create");
        \u0275\u0275advance(3);
        \u0275\u0275property("tabs", ctx.sectionTabs())("activeTab", ctx.activeSection());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeSection() === "reminders" ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeSection() === "reminders" ? 7 : 8);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      TabsComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      BadgeComponent,
      EmptyStateComponent,
      ExpenseNavComponent,
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.recurring-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.section-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.month-picker[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.month-picker__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-label);\n  font-weight: 500;\n  color: var(--color-muted);\n}\n.month-picker__input[_ngcontent-%COMP%] {\n  width: 160px;\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.loading-state[_ngcontent-%COMP%] {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.reminder-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.reminder-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.reminder-card[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.reminder-card__main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.reminder-card__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.reminder-card__title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.reminder-card__title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.reminder-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n}\n.reminder-card__right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.reminder-card__amount[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.confirm-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-control);\n  background-color: var(--color-surface-muted, rgba(0, 0, 0, 0.02));\n}\n.confirm-panel__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-3);\n}\n@media (min-width: 640px) {\n  .confirm-panel__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n.confirm-panel__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.template-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.template-form__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.template-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-3);\n}\n@media (min-width: 640px) {\n  .template-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.template-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.action-group[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=recurring.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecurringComponent, [{
    type: Component,
    args: [{ selector: "app-recurring", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      TabsComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      BadgeComponent,
      EmptyStateComponent,
      ExpenseNavComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="recurring-page">
  <app-page-header
    title="Recurring expenses & reminders"
    subtitle="Monthly reminders for rent, salaries, and fixed bills. Nothing is paid automatically."
  >
    <ng-container *appCan="'expenses:create'">
      <app-button variant="primary" (clicked)="openAddTemplate()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        <span>New recurring</span>
      </app-button>
    </ng-container>
  </app-page-header>

  <app-expense-nav active="recurring" />

  <div class="section-bar">
    <app-tabs
      [tabs]="sectionTabs()"
      [activeTab]="activeSection()"
      (tabChange)="onSectionChange($event)"
    />

    @if (activeSection() === 'reminders') {
      <div class="month-picker">
        <label class="month-picker__label" for="reminder-month">Month</label>
        <input
          id="reminder-month"
          type="month"
          class="ui-field__control month-picker__input"
          [ngModel]="month()"
          (ngModelChange)="onMonthChange($event)"
        />
      </div>
    }
  </div>

  @if (activeSection() === 'reminders') {
    <section class="surface-card">
      @if (loadingReminders()) {
        <div class="loading-state">Loading reminders...</div>
      } @else if (reminders().length === 0) {
        <app-empty-state
          title="No pending reminders for this month"
          message="All active recurring expenses for this month have been confirmed, or none are scheduled yet."
        />
      } @else {
        <div class="reminder-list">
          @for (item of reminders(); track item._id) {
            <div class="reminder-card">
              <div class="reminder-card__main">
                <div class="reminder-card__info">
                  <div class="reminder-card__title-row">
                    <span class="reminder-card__title">{{ item.title }}</span>
                    <app-badge [tone]="item.isDue ? 'warning' : 'neutral'">
                      {{ item.isDue ? 'Due' : 'Upcoming' }}
                    </app-badge>
                  </div>
                  <div class="reminder-card__meta">
                    <span>{{ getCategoryName(item.category) }}</span>
                    @if (item.subCategory) {
                      <span>\xB7 {{ getCategoryName(item.subCategory) }}</span>
                    }
                    <span>\xB7 Due {{ item.dueDate | dateDmy }}</span>
                    <span>\xB7 {{ getAccountName(item.account) }}</span>
                    @if (item.paidTo) {
                      <span>\xB7 To: {{ item.paidTo }}</span>
                    }
                  </div>
                </div>

                <div class="reminder-card__right">
                  <span class="reminder-card__amount tabular">
                    {{ item.amount | taka }}
                  </span>
                  @if (canCreate() && confirmingReminderId() !== item._id) {
                    <app-button
                      variant="primary"
                      size="sm"
                      (clicked)="startConfirm(item)"
                    >
                      <lucide-icon [img]="CheckCircleIcon" [size]="15" />
                      <span>Confirm and create</span>
                    </app-button>
                  }
                </div>
              </div>

              @if (confirmingReminderId() === item._id) {
                <form
                  class="confirm-panel"
                  [formGroup]="confirmForm"
                  (ngSubmit)="submitConfirm(item)"
                >
                  <div class="confirm-panel__grid">
                    <app-date-input
                      label="Payment date"
                      [required]="true"
                      formControlName="date"
                    />
                    <app-input
                      label="Amount (BDT)"
                      type="number"
                      align="right"
                      [min]="1"
                      [required]="true"
                      formControlName="amount"
                    />
                    <app-select
                      label="Paid from account"
                      [options]="accountOptions()"
                      [required]="true"
                      formControlName="account"
                    />
                    <app-input
                      label="Paid to"
                      placeholder="Optional"
                      formControlName="paidTo"
                    />
                    <app-input
                      label="Note"
                      placeholder="Optional note"
                      formControlName="note"
                    />
                  </div>
                  <div class="confirm-panel__actions">
                    <app-button
                      variant="secondary"
                      size="sm"
                      type="button"
                      (clicked)="cancelConfirm()"
                    >
                      Cancel
                    </app-button>
                    <app-button
                      variant="primary"
                      size="sm"
                      type="submit"
                      [loading]="submittingConfirm()"
                      [disabled]="submittingConfirm()"
                    >
                      Confirm and create expense
                    </app-button>
                  </div>
                </form>
              }
            </div>
          }
        </div>
      }
    </section>
  } @else {
    @if (showTemplateForm()) {
      <form
        class="surface-card template-form"
        [formGroup]="templateForm"
        (ngSubmit)="saveTemplate()"
      >
        <h2 class="template-form__title">
          {{
            editingTemplateId()
              ? 'Edit recurring expense'
              : 'New recurring expense'
          }}
        </h2>
        <div class="template-form__grid">
          <app-input
            label="Title"
            placeholder="e.g. Office Rent, Staff Salary"
            [required]="true"
            [error]="templateError('title')"
            formControlName="title"
          />
          <app-input
            label="Day of month (1-31)"
            type="number"
            align="right"
            [min]="1"
            [max]="31"
            [required]="true"
            [error]="templateError('dayOfMonth')"
            formControlName="dayOfMonth"
          />
          <app-select
            label="Category"
            placeholder="Select category"
            [options]="categoryOptions()"
            [required]="true"
            [error]="templateError('category')"
            formControlName="category"
          />
          <app-select
            label="Sub-category"
            [placeholder]="
              subCategoryOptions().length
                ? 'Optional sub-category'
                : 'No sub-categories'
            "
            [options]="subCategoryOptions()"
            [allowEmpty]="true"
            [disabled]="subCategoryOptions().length === 0"
            formControlName="subCategory"
          />
          <app-input
            label="Default amount (BDT)"
            type="number"
            align="right"
            [min]="1"
            [required]="true"
            [error]="templateError('amount')"
            formControlName="amount"
          />
          <app-select
            label="Default account"
            placeholder="Select account"
            [options]="accountOptions()"
            [required]="true"
            [error]="templateError('account')"
            formControlName="account"
          />
          <app-input
            label="Paid to"
            placeholder="Optional"
            formControlName="paidTo"
          />
          <app-input
            label="Note"
            placeholder="Optional"
            formControlName="note"
          />
        </div>
        <div class="template-form__actions">
          <app-button
            variant="secondary"
            type="button"
            (clicked)="closeTemplateForm()"
          >
            Cancel
          </app-button>
          <app-button
            variant="primary"
            type="submit"
            [loading]="savingTemplate()"
            [disabled]="savingTemplate()"
          >
            {{ editingTemplateId() ? 'Save changes' : 'Create recurring' }}
          </app-button>
        </div>
      </form>
    }

    <section class="surface-card">
      @if (loadingTemplates()) {
        <div class="loading-state">Loading recurring templates...</div>
      } @else if (templates().length === 0) {
        <app-empty-state
          title="No recurring expenses yet"
          message="Add monthly rent, salaries, or utility bills to get monthly reminders."
        />
      } @else {
        <div class="reminder-list">
          @for (tpl of templates(); track tpl._id) {
            <div class="reminder-card">
              <div class="reminder-card__main">
                <div class="reminder-card__info">
                  <div class="reminder-card__title-row">
                    <span class="reminder-card__title">{{ tpl.title }}</span>
                    <app-badge [tone]="tpl.isActive ? 'positive' : 'neutral'">
                      {{ tpl.isActive ? 'Active' : 'Paused' }}
                    </app-badge>
                  </div>
                  <div class="reminder-card__meta">
                    <span>{{ getCategoryName(tpl.category) }}</span>
                    @if (tpl.subCategory) {
                      <span>\xB7 {{ getCategoryName(tpl.subCategory) }}</span>
                    }
                    <span>\xB7 Day {{ tpl.dayOfMonth }} of month</span>
                    <span>\xB7 {{ getAccountName(tpl.account) }}</span>
                    @if (tpl.paidTo) {
                      <span>\xB7 To: {{ tpl.paidTo }}</span>
                    }
                  </div>
                </div>

                <div class="reminder-card__right">
                  <span class="reminder-card__amount tabular">
                    {{ tpl.amount | taka }}
                  </span>
                  @if (canEdit()) {
                    <div class="action-group">
                      <app-button
                        variant="ghost"
                        size="sm"
                        (clicked)="openEditTemplate(tpl)"
                      >
                        <lucide-icon [img]="EditIcon" [size]="14" />
                        <span>Edit</span>
                      </app-button>
                      <app-button
                        variant="ghost"
                        size="sm"
                        (clicked)="toggleTemplateActive(tpl)"
                      >
                        <lucide-icon [img]="PowerIcon" [size]="14" />
                        <span>{{ tpl.isActive ? 'Pause' : 'Activate' }}</span>
                      </app-button>
                    </div>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      }
    </section>
  }
</div>
`, styles: ["/* src/app/pages/expense/recurring/recurring.component.scss */\n.recurring-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.section-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.month-picker {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.month-picker__label {\n  font-size: var(--font-size-label);\n  font-weight: 500;\n  color: var(--color-muted);\n}\n.month-picker__input {\n  width: 160px;\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.loading-state {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.reminder-list {\n  display: flex;\n  flex-direction: column;\n}\n.reminder-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.reminder-card:last-child {\n  border-bottom: none;\n}\n.reminder-card__main {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.reminder-card__info {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.reminder-card__title-row {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.reminder-card__title {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.reminder-card__meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n}\n.reminder-card__right {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.reminder-card__amount {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.confirm-panel {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-control);\n  background-color: var(--color-surface-muted, rgba(0, 0, 0, 0.02));\n}\n.confirm-panel__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-3);\n}\n@media (min-width: 640px) {\n  .confirm-panel__grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n.confirm-panel__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.template-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.template-form__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.template-form__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-3);\n}\n@media (min-width: 640px) {\n  .template-form__grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.template-form__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.action-group {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=recurring.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RecurringComponent, { className: "RecurringComponent", filePath: "src/app/pages/expense/recurring/recurring.component.ts", lineNumber: 86 });
})();
export {
  RecurringComponent
};
//# sourceMappingURL=chunk-64LX2OYN.js.map
