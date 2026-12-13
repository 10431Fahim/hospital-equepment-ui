import {
  AttributeService
} from "./chunk-O65AIKVB.js";
import {
  PurchaseOrderService
} from "./chunk-X265Q72D.js";
import {
  ExtraCostEditorComponent
} from "./chunk-G5AOLAEK.js";
import {
  LotFieldSettingService
} from "./chunk-HFYC76VT.js";
import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  PurchaseReceiptService
} from "./chunk-N3BMBAEI.js";
import {
  allocateExtraCostsPreview,
  buildExtraCostsPayload,
  createExtraCostFormGroup
} from "./chunk-B2J5PBM5.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
  DateInputComponent,
  DefaultValueAccessor,
  FileUploadComponent,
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
  ConfirmDialogComponent,
  MatDialog,
  MatDialogModule,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  CopyPlus,
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  Save,
  Trash2,
  X
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  Output,
  __spreadProps,
  __spreadValues,
  computed,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-receipt/lot-line-editor/lot-line-editor.component.ts
var _c0 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item.attributeType._id;
var _forTrack1 = ($index, $item) => $item.key;
function LotLineEditorComponent_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 5);
    \u0275\u0275text(1, "Duplicate in receipt");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 6);
    \u0275\u0275text(1, "Adding to existing lot");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 18);
    \u0275\u0275listener("clicked", function LotLineEditorComponent_For_2_Conditional_7_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r5);
      const \u0275$index_3_r3 = \u0275\u0275nextContext(2).$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.removeLineRequested.emit(\u0275$index_3_r3));
    });
    \u0275\u0275element(1, "lucide-icon", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r3.Trash2Icon)("size", 14);
  }
}
function LotLineEditorComponent_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-button", 18);
    \u0275\u0275listener("clicked", function LotLineEditorComponent_For_2_Conditional_7_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r2);
      const \u0275$index_3_r3 = \u0275\u0275nextContext().$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.duplicateLineRequested.emit(\u0275$index_3_r3));
    });
    \u0275\u0275element(2, "lucide-icon", 19);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Add another lot");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, LotLineEditorComponent_For_2_Conditional_7_Conditional_5_Template, 2, 2, "app-button", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r3.CopyPlusIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.linesArray.length > 1 ? 5 : -1);
  }
}
function LotLineEditorComponent_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function LotLineEditorComponent_For_2_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const \u0275$index_3_r3 = \u0275\u0275nextContext().$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openQuickSize(\u0275$index_3_r3));
    });
    \u0275\u0275text(1, " + Add missing size ");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-input", 22);
    \u0275\u0275listener("valueChange", function LotLineEditorComponent_For_2_Conditional_15_Template_app_input_valueChange_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onValueChange());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("min", 0)("step", 1)("required", true)("disabled", ctx_r3.disabled)("error", ctx_r3.lineError(line_r8, "unitPrice"));
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, "Loading category attributes...");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, " No size attributes are assigned to this category. Create a default variant? ");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "app-select", 33);
    \u0275\u0275twoWayListener("ngModelChange", function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_1_For_2_Template_app_select_ngModelChange_1_listener($event) {
      const attrState_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(attrState_r12.selectedValueId, $event) || (attrState_r12.selectedValueId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-input", 34);
    \u0275\u0275twoWayListener("ngModelChange", function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_1_For_2_Template_app_input_ngModelChange_2_listener($event) {
      const attrState_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(attrState_r12.newValueText, $event) || (attrState_r12.newValueText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const attrState_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("label", attrState_r12.attributeType.name)("options", ctx_r3.getQuickSizeValueOptions(attrState_r12))("allowEmpty", true);
    \u0275\u0275twoWayProperty("ngModel", attrState_r12.selectedValueId);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(8, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("label", "Or new " + attrState_r12.attributeType.name);
    \u0275\u0275twoWayProperty("ngModel", attrState_r12.newValueText);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(9, _c0));
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275repeaterCreate(1, LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_1_For_2_Template, 3, 10, "div", 32, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.quickSizeAttributes());
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.quickSizeError(), " ");
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_0_Template, 2, 0, "p", 26)(1, LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_1_Template, 3, 0, "div", 27);
    \u0275\u0275conditionalCreate(2, LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Conditional_2_Template, 2, 1, "p", 28);
    \u0275\u0275elementStart(3, "div", 29)(4, "app-button", 30);
    \u0275\u0275listener("clicked", function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Template_app_button_clicked_4_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.closeQuickSize());
    });
    \u0275\u0275text(5, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-button", 31);
    \u0275\u0275listener("clicked", function LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Template_app_button_clicked_6_listener() {
      \u0275\u0275restoreView(_r10);
      const \u0275$index_3_r3 = \u0275\u0275nextContext(2).$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.saveQuickSize(\u0275$index_3_r3));
    });
    \u0275\u0275text(7, " Create & select size ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r3.quickSizeAttributes().length === 0 ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.quickSizeError() ? 2 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("loading", ctx_r3.quickSizeSaving());
  }
}
function LotLineEditorComponent_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 23)(2, "span", 24);
    \u0275\u0275text(3, "Add missing size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 25);
    \u0275\u0275listener("click", function LotLineEditorComponent_For_2_Conditional_16_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.closeQuickSize());
    });
    \u0275\u0275element(5, "lucide-icon", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, LotLineEditorComponent_For_2_Conditional_16_Conditional_6_Template, 2, 0, "p", 26)(7, LotLineEditorComponent_For_2_Conditional_16_Conditional_7_Template, 8, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("img", ctx_r3.XIcon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.quickSizeLoading() ? 6 : 7);
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1, "Loading lot fields for category...");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-date-input", 37);
  }
  if (rf & 2) {
    const field_r13 = \u0275\u0275nextContext().$implicit;
    const line_r8 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("label", field_r13.label)("formControlName", field_r13.key)("required", field_r13.required)("disabled", ctx_r3.disabled)("error", ctx_r3.lotFieldError(line_r8, field_r13.key));
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 38);
  }
  if (rf & 2) {
    const field_r13 = \u0275\u0275nextContext().$implicit;
    const line_r8 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("label", field_r13.label)("formControlName", field_r13.key)("required", field_r13.required)("disabled", ctx_r3.disabled)("error", ctx_r3.lotFieldError(line_r8, field_r13.key));
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-select", 39);
  }
  if (rf & 2) {
    const field_r13 = \u0275\u0275nextContext().$implicit;
    const line_r8 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("label", field_r13.label)("options", ctx_r3.getListOptions(field_r13))("allowEmpty", !field_r13.required)("formControlName", field_r13.key)("required", field_r13.required)("disabled", ctx_r3.disabled)("error", ctx_r3.lotFieldError(line_r8, field_r13.key));
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 40);
    \u0275\u0275element(1, "input", 42);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_3_Conditional_4_Template, 2, 0, "span", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", field_r13.key)("disabled", ctx_r3.disabled);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", field_r13.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r13.required ? 4 : -1);
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 41);
  }
  if (rf & 2) {
    const field_r13 = \u0275\u0275nextContext().$implicit;
    const line_r8 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("label", field_r13.label)("formControlName", field_r13.key)("required", field_r13.required)("disabled", ctx_r3.disabled)("error", ctx_r3.lotFieldError(line_r8, field_r13.key));
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_0_Template, 1, 5, "app-date-input", 37)(1, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_1_Template, 1, 5, "app-input", 38)(2, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_2_Template, 1, 7, "app-select", 39)(3, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_3_Template, 5, 4, "label", 40)(4, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Case_4_Template, 1, 5, "app-input", 41);
  }
  if (rf & 2) {
    let tmp_25_0;
    const field_r13 = ctx.$implicit;
    \u0275\u0275conditional((tmp_25_0 = field_r13.type) === "date" ? 0 : tmp_25_0 === "number" ? 1 : tmp_25_0 === "list" ? 2 : tmp_25_0 === "boolean" ? 3 : 4);
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275repeaterCreate(1, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_For_2_Template, 5, 1, null, null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const lotFields_r14 = \u0275\u0275readContextLet(0);
    const line_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r3.getLotFieldsGroup(line_r8));
    \u0275\u0275advance();
    \u0275\u0275repeater(lotFields_r14);
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Conditional_1_Template, 3, 1, "div", 36);
  }
  if (rf & 2) {
    const line_r8 = \u0275\u0275nextContext(2).$implicit;
    const lotFields_r15 = \u0275\u0275storeLet(\u0275\u0275nextContext().getEnabledLotFields(line_r8.controls["product"].value));
    \u0275\u0275advance();
    \u0275\u0275conditional(lotFields_r15.length > 0 ? 1 : -1);
  }
}
function LotLineEditorComponent_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, LotLineEditorComponent_For_2_Conditional_17_Conditional_0_Template, 2, 0, "p", 35)(1, LotLineEditorComponent_For_2_Conditional_17_Conditional_1_Template, 2, 2);
  }
  if (rf & 2) {
    const line_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r3.isLoadingLotSettings(line_r8.controls["product"].value) ? 0 : 1);
  }
}
function LotLineEditorComponent_For_2_Conditional_18_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Extra allocated: ");
    \u0275\u0275elementStart(2, "strong", 44);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 45);
    \u0275\u0275text(8, " Landed unit cost: ");
    \u0275\u0275elementStart(9, "strong", 44);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alloc_r16 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 3, alloc_r16.lineExtraTotal));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" (", \u0275\u0275pipeBind1(6, 5, alloc_r16.extraPerUnit), "/unit) ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 7, alloc_r16.landedUnitCost));
  }
}
function LotLineEditorComponent_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span");
    \u0275\u0275text(2, " Line subtotal: ");
    \u0275\u0275elementStart(3, "strong", 44);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, LotLineEditorComponent_For_2_Conditional_18_Conditional_6_Template, 12, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    const ctx_r16 = \u0275\u0275nextContext();
    const line_r8 = ctx_r16.$implicit;
    const \u0275$index_3_r3 = ctx_r16.$index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, ctx_r3.getLineSubtotal(line_r8)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_13_0 = ctx_r3.allocations[\u0275$index_3_r3]) ? 6 : -1, tmp_13_0);
  }
}
function LotLineEditorComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 3)(2, "div", 4)(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, LotLineEditorComponent_For_2_Conditional_5_Template, 2, 0, "app-badge", 5);
    \u0275\u0275conditionalCreate(6, LotLineEditorComponent_For_2_Conditional_6_Template, 2, 0, "app-badge", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, LotLineEditorComponent_For_2_Conditional_7_Template, 6, 3, "div", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 8)(9, "app-select", 9);
    \u0275\u0275listener("valueChange", function LotLineEditorComponent_For_2_Template_app_select_valueChange_9_listener($event) {
      const \u0275$index_3_r3 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onProductChange(\u0275$index_3_r3, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 10)(11, "app-select", 11);
    \u0275\u0275listener("valueChange", function LotLineEditorComponent_For_2_Template_app_select_valueChange_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onValueChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, LotLineEditorComponent_For_2_Conditional_12_Template, 2, 0, "button", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "app-input", 13);
    \u0275\u0275listener("valueChange", function LotLineEditorComponent_For_2_Template_app_input_valueChange_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onValueChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "app-input", 14);
    \u0275\u0275listener("valueChange", function LotLineEditorComponent_For_2_Template_app_input_valueChange_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onValueChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, LotLineEditorComponent_For_2_Conditional_15_Template, 1, 5, "app-input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(16, LotLineEditorComponent_For_2_Conditional_16_Template, 8, 3, "div", 16);
    \u0275\u0275conditionalCreate(17, LotLineEditorComponent_For_2_Conditional_17_Template, 2, 1);
    \u0275\u0275conditionalCreate(18, LotLineEditorComponent_For_2_Conditional_18_Template, 7, 4, "div", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r8 = ctx.$implicit;
    const \u0275$index_3_r3 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", line_r8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Lot line #", \u0275$index_3_r3 + 1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isDuplicateInReceipt(\u0275$index_3_r3) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(line_r8.controls["confirmAddToExistingLot"].value ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.disabled ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("options", ctx_r3.productOptions())("required", true)("disabled", ctx_r3.disabled)("error", ctx_r3.lineError(line_r8, "product"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r3.isLoadingVariants(line_r8.controls["product"].value) ? "Loading sizes..." : ctx_r3.hasVariants(line_r8.controls["product"].value) ? "Select size" : "Default / no size")("options", ctx_r3.variantOptions(line_r8.controls["product"].value, line_r8.controls["variant"].value))("allowEmpty", true)("disabled", ctx_r3.disabled || !line_r8.controls["product"].value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.disabled && line_r8.controls["product"].value ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("disabled", ctx_r3.disabled)("error", ctx_r3.lineError(line_r8, "lotNumber"));
    \u0275\u0275advance();
    \u0275\u0275property("min", 1)("step", 1)("required", true)("disabled", ctx_r3.disabled)("error", ctx_r3.lineError(line_r8, "quantity"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.canSeeCost ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.quickSizeLineIndex() === \u0275$index_3_r3 ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(line_r8.controls["product"].value ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.canSeeCost ? 18 : -1);
  }
}
function LotLineEditorComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "app-button", 30);
    \u0275\u0275listener("clicked", function LotLineEditorComponent_Conditional_3_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addLineRequested.emit());
    });
    \u0275\u0275element(2, "lucide-icon", 19);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Add lot line");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r3.PlusIcon)("size", 15);
  }
}
var LotLineEditorComponent = class _LotLineEditorComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.productService = inject(ProductService);
    this.categoryService = inject(CategoryService);
    this.attributeService = inject(AttributeService);
    this.lotFieldSettingService = inject(LotFieldSettingService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.Trash2Icon = Trash2;
    this.CopyPlusIcon = CopyPlus;
    this.XIcon = X;
    this.products = [];
    this.canSeeCost = false;
    this.submitted = false;
    this.disabled = false;
    this.allocations = [];
    this.addLineRequested = new EventEmitter();
    this.duplicateLineRequested = new EventEmitter();
    this.removeLineRequested = new EventEmitter();
    this.linesChanged = new EventEmitter();
    this.variantsByProduct = signal({}, ...ngDevMode ? [{ debugName: "variantsByProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingVariantsFor = signal({}, ...ngDevMode ? [{ debugName: "loadingVariantsFor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lotSettingsByCategory = signal({}, ...ngDevMode ? [{ debugName: "lotSettingsByCategory" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingSettingsFor = signal({}, ...ngDevMode ? [{ debugName: "loadingSettingsFor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoriesById = signal({}, ...ngDevMode ? [{ debugName: "categoriesById" }] : (
      /* istanbul ignore next */
      []
    ));
    this.quickSizeLineIndex = signal(null, ...ngDevMode ? [{ debugName: "quickSizeLineIndex" }] : (
      /* istanbul ignore next */
      []
    ));
    this.quickSizeLoading = signal(false, ...ngDevMode ? [{ debugName: "quickSizeLoading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.quickSizeSaving = signal(false, ...ngDevMode ? [{ debugName: "quickSizeSaving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.quickSizeAttributes = signal([], ...ngDevMode ? [{ debugName: "quickSizeAttributes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.quickSizeError = signal("", ...ngDevMode ? [{ debugName: "quickSizeError" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnChanges(changes) {
    if (changes["products"] || changes["linesArray"]) {
      this.syncLookupsForCurrentLines();
    }
  }
  productOptions() {
    const selectedIds = new Set((this.linesArray?.controls ?? []).map((c) => String(c.controls["product"]?.value ?? "")).filter(Boolean));
    return [...this.products].filter((p) => p.isActive || selectedIds.has(p._id)).sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({
      label: p.code ? `${p.name} (${p.code})` : p.name,
      value: p._id
    }));
  }
  variantOptions(productId, selectedVariantId) {
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.filter((v) => v.isActive || v._id === selectedVariantId).map((v) => ({
      label: v.sku ? `${v.sizeLabel} \u2014 ${v.sku}` : v.sizeLabel,
      value: v._id
    }));
  }
  hasVariants(productId) {
    return (this.variantsByProduct()[productId]?.length ?? 0) > 0;
  }
  isLoadingVariants(productId) {
    return Boolean(this.loadingVariantsFor()[productId]);
  }
  getProductCategoryId(productId) {
    const product = this.products.find((p) => p._id === productId);
    if (!product?.category) {
      return "";
    }
    return typeof product.category === "string" ? product.category : product.category._id;
  }
  getProduct(productId) {
    return this.products.find((p) => p._id === productId);
  }
  getEnabledLotFields(productId) {
    const categoryId = this.getProductCategoryId(productId);
    if (!categoryId) {
      return [];
    }
    const setting = this.lotSettingsByCategory()[categoryId];
    if (!setting) {
      return [];
    }
    const product = this.getProduct(productId);
    const serialTracking = product?.serialTracking ?? setting.serialTracking ?? false;
    return (setting.fields || []).filter((f) => f.enabled && f.isActive !== false && f.key !== "lotNumber" && f.key !== "warehouse").map((f) => __spreadProps(__spreadValues({}, f), {
      required: f.required || f.key === "serialNumber" && Boolean(serialTracking)
    }));
  }
  isLoadingLotSettings(productId) {
    const categoryId = this.getProductCategoryId(productId);
    return Boolean(categoryId && this.loadingSettingsFor()[categoryId]);
  }
  getListOptions(field) {
    return (field.options || []).map((opt) => ({
      label: opt,
      value: opt
    }));
  }
  getLotFieldsGroup(line) {
    return line.controls["lotFields"];
  }
  onProductChange(index, productId) {
    const line = this.linesArray.at(index);
    if (!line) {
      return;
    }
    line.controls["variant"].setValue("");
    if (this.quickSizeLineIndex() === index) {
      this.closeQuickSize();
    }
    if (productId) {
      this.ensureVariantsLoaded(productId);
      this.ensureLotSettingsLoaded(productId, line);
    } else {
      this.rebuildLotFieldsGroup(line, []);
    }
    this.linesChanged.emit();
  }
  onValueChange() {
    this.linesChanged.emit();
  }
  isDuplicateInReceipt(index) {
    const line = this.linesArray.at(index);
    if (!line) {
      return false;
    }
    const product = String(line.controls["product"].value ?? "").trim();
    const variant = String(line.controls["variant"].value ?? "").trim();
    const lotNumber = String(line.controls["lotNumber"].value ?? "");
    if (!product || !lotNumber) {
      return false;
    }
    const key = `${product}::${variant}::${lotNumber}`;
    let count = 0;
    for (let i = 0; i < this.linesArray.length; i++) {
      const other = this.linesArray.at(i);
      const otherKey = `${String(other.controls["product"].value ?? "").trim()}::${String(other.controls["variant"].value ?? "").trim()}::${String(other.controls["lotNumber"].value ?? "")}`;
      if (otherKey === key) {
        count++;
      }
    }
    return count > 1;
  }
  lineError(line, controlName) {
    const ctrl = line.controls[controlName];
    if (!ctrl || !ctrl.errors || !ctrl.touched && !this.submitted) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    if (ctrl.errors["min"]) {
      return controlName === "quantity" ? "Min 1" : "Min 0";
    }
    if (ctrl.errors["pattern"]) {
      return "Whole number";
    }
    return "Invalid";
  }
  lotFieldError(line, key) {
    const group = this.getLotFieldsGroup(line);
    const ctrl = group?.controls[key];
    if (!ctrl || !ctrl.errors || !ctrl.touched && !this.submitted) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    return "Invalid";
  }
  getLineSubtotal(line) {
    const qty = Number(line.controls["quantity"].value) || 0;
    const price = Number(line.controls["unitPrice"].value) || 0;
    return qty * price;
  }
  // --- Inline "Add missing size" ---
  openQuickSize(index) {
    const line = this.linesArray.at(index);
    const productId = String(line?.controls["product"].value ?? "").trim();
    if (!productId || this.disabled) {
      return;
    }
    this.quickSizeLineIndex.set(index);
    this.quickSizeError.set("");
    this.quickSizeAttributes.set([]);
    this.quickSizeLoading.set(true);
    const categoryId = this.getProductCategoryId(productId);
    if (!categoryId) {
      this.quickSizeLoading.set(false);
      this.quickSizeError.set("Product has no category configured.");
      return;
    }
    const cachedCat = this.categoriesById()[categoryId];
    const cat$ = cachedCat ? of({ success: true, data: cachedCat }) : this.categoryService.getCategoryById(categoryId);
    cat$.pipe(switchMap((res) => {
      const cat = res.data;
      if (!cat) {
        return of({ cat: null, valuesByType: [] });
      }
      this.categoriesById.update((prev) => __spreadProps(__spreadValues({}, prev), {
        [categoryId]: cat
      }));
      const attrTypes = (cat.attributes || []).filter((a) => typeof a === "object" && a !== null && "_id" in a);
      if (attrTypes.length === 0) {
        return of({ cat, valuesByType: [] });
      }
      return forkJoin(attrTypes.map((attr) => this.attributeService.getAllValues({
        attributeType: attr._id,
        isActive: true,
        pageSize: 200
      }))).pipe(switchMap((results) => of({
        cat,
        valuesByType: attrTypes.map((attr, idx) => ({
          attributeType: attr,
          values: results[idx]?.data ?? [],
          selectedValueId: "",
          newValueText: ""
        }))
      })));
    }), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ cat, valuesByType }) => {
        this.quickSizeLoading.set(false);
        if (!cat) {
          this.quickSizeError.set("Could not load category attributes.");
          return;
        }
        this.quickSizeAttributes.set(valuesByType);
      },
      error: () => {
        this.quickSizeLoading.set(false);
        this.quickSizeError.set("Failed to load size attributes.");
      }
    });
  }
  closeQuickSize() {
    this.quickSizeLineIndex.set(null);
    this.quickSizeAttributes.set([]);
    this.quickSizeError.set("");
  }
  getQuickSizeValueOptions(state) {
    return state.values.map((v) => ({
      label: state.attributeType.unit ? `${v.value} ${state.attributeType.unit}` : v.value,
      value: v._id
    }));
  }
  saveQuickSize(index) {
    const line = this.linesArray.at(index);
    const productId = String(line?.controls["product"].value ?? "").trim();
    if (!productId || this.quickSizeSaving()) {
      return;
    }
    const states = this.quickSizeAttributes();
    for (const s of states) {
      if (!s.selectedValueId && !s.newValueText.trim()) {
        this.quickSizeError.set(`Select or enter a value for ${s.attributeType.name}.`);
        return;
      }
    }
    this.quickSizeError.set("");
    this.quickSizeSaving.set(true);
    const valueCalls = states.map((s) => {
      if (s.newValueText.trim()) {
        return this.attributeService.quickAddValue({
          attributeType: s.attributeType._id,
          value: s.newValueText.trim()
        });
      }
      return of({ data: { _id: s.selectedValueId } });
    });
    const resolve$ = valueCalls.length > 0 ? forkJoin(valueCalls) : of([]);
    resolve$.pipe(switchMap((valResults) => {
      const attributeValues = states.map((s, i) => ({
        attributeType: s.attributeType._id,
        attributeValue: valResults[i]?.data?._id ?? s.selectedValueId
      }));
      return this.productService.getOrCreateVariant({
        product: productId,
        attributeValues
      });
    }), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.quickSizeSaving.set(false);
        if (res.success && res.data) {
          const created = res.data;
          this.variantsByProduct.update((prev) => {
            const existing = prev[productId] ?? [];
            const filtered = existing.filter((v) => v._id !== created._id);
            return __spreadProps(__spreadValues({}, prev), {
              [productId]: [...filtered, created]
            });
          });
          line.controls["variant"].setValue(created._id);
          this.uiService.success(`Size "${created.sizeLabel}" ready`);
          this.closeQuickSize();
          this.linesChanged.emit();
        } else {
          this.quickSizeError.set(res.message || "Could not create size.");
        }
      },
      error: (err) => {
        this.quickSizeSaving.set(false);
        this.quickSizeError.set(err?.error?.message || "Failed to create size.");
      }
    });
  }
  syncLookupsForCurrentLines() {
    if (!this.linesArray) {
      return;
    }
    for (const line of this.linesArray.controls) {
      const productId = String(line.controls["product"]?.value ?? "").trim();
      if (productId) {
        this.ensureVariantsLoaded(productId);
        this.ensureLotSettingsLoaded(productId, line);
      }
    }
  }
  ensureVariantsLoaded(productId) {
    if (this.variantsByProduct()[productId] || this.loadingVariantsFor()[productId]) {
      return;
    }
    this.loadingVariantsFor.update((prev) => __spreadProps(__spreadValues({}, prev), { [productId]: true }));
    this.productService.getVariantsByProduct(productId, { page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingVariantsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: false
        }));
        if (res.success && res.data) {
          this.variantsByProduct.update((prev) => __spreadProps(__spreadValues({}, prev), {
            [productId]: res.data ?? []
          }));
        }
      },
      error: () => {
        this.loadingVariantsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [productId]: false
        }));
      }
    });
  }
  ensureLotSettingsLoaded(productId, line) {
    const categoryId = this.getProductCategoryId(productId);
    if (!categoryId) {
      return;
    }
    const cached = this.lotSettingsByCategory()[categoryId];
    if (cached) {
      this.rebuildLotFieldsGroup(line, this.getEnabledLotFields(productId));
      return;
    }
    if (this.loadingSettingsFor()[categoryId]) {
      return;
    }
    this.loadingSettingsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
      [categoryId]: true
    }));
    this.lotFieldSettingService.getByCategory(categoryId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingSettingsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [categoryId]: false
        }));
        if (res.success && res.data) {
          this.lotSettingsByCategory.update((prev) => __spreadProps(__spreadValues({}, prev), {
            [categoryId]: res.data
          }));
          for (const ctrl of this.linesArray.controls) {
            const pId = String(ctrl.controls["product"]?.value ?? "").trim();
            if (pId && this.getProductCategoryId(pId) === categoryId) {
              this.rebuildLotFieldsGroup(ctrl, this.getEnabledLotFields(pId));
            }
          }
        }
      },
      error: () => {
        this.loadingSettingsFor.update((prev) => __spreadProps(__spreadValues({}, prev), {
          [categoryId]: false
        }));
      }
    });
  }
  rebuildLotFieldsGroup(line, fields) {
    const existingGroup = line.controls["lotFields"];
    const existingRaw = existingGroup?.getRawValue() ?? {};
    const controls = {};
    for (const field of fields) {
      const currentVal = existingRaw[field.key];
      const defaultValue = field.type === "boolean" ? Boolean(currentVal) : currentVal !== void 0 && currentVal !== null ? currentVal : "";
      const validators = field.required ? [Validators.required] : [];
      controls[field.key] = this.fb.control(defaultValue, validators);
    }
    line.setControl("lotFields", this.fb.group(controls));
  }
  static {
    this.\u0275fac = function LotLineEditorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LotLineEditorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LotLineEditorComponent, selectors: [["app-lot-line-editor"]], inputs: { linesArray: "linesArray", products: "products", canSeeCost: "canSeeCost", submitted: "submitted", disabled: "disabled", allocations: "allocations" }, outputs: { addLineRequested: "addLineRequested", duplicateLineRequested: "duplicateLineRequested", removeLineRequested: "removeLineRequested", linesChanged: "linesChanged" }, features: [\u0275\u0275NgOnChangesFeature], decls: 4, vars: 1, consts: [[1, "lot-lines"], [1, "lot-line-card", 3, "formGroup"], [1, "lot-lines__footer"], [1, "lot-line-card__header"], [1, "lot-line-card__title"], ["tone", "warning"], ["tone", "accent"], [1, "lot-line-card__actions"], [1, "lot-line-card__grid"], ["label", "Product", "placeholder", "Select product", "formControlName", "product", 3, "valueChange", "options", "required", "disabled", "error"], [1, "lot-line-card__size-wrap"], ["label", "Size / variant", "formControlName", "variant", 3, "valueChange", "placeholder", "options", "allowEmpty", "disabled"], ["type", "button", 1, "lot-line-card__add-size-btn"], ["label", "Lot number", "type", "text", "placeholder", "e.g. 0013220542", "formControlName", "lotNumber", 3, "valueChange", "required", "disabled", "error"], ["label", "Quantity", "type", "number", "align", "right", "formControlName", "quantity", 3, "valueChange", "min", "step", "required", "disabled", "error"], ["label", "Unit price (BDT)", "type", "number", "align", "right", "formControlName", "unitPrice", 3, "min", "step", "required", "disabled", "error"], [1, "quick-size-panel"], [1, "lot-line-card__cost-preview"], ["variant", "ghost", "size", "sm", 3, "clicked"], [3, "img", "size"], ["variant", "ghost", "size", "sm"], ["type", "button", 1, "lot-line-card__add-size-btn", 3, "click"], ["label", "Unit price (BDT)", "type", "number", "align", "right", "formControlName", "unitPrice", 3, "valueChange", "min", "step", "required", "disabled", "error"], [1, "quick-size-panel__header"], [1, "quick-size-panel__title"], ["type", "button", "aria-label", "Close", 1, "quick-size-panel__close", 3, "click"], [1, "quick-size-panel__hint"], [1, "quick-size-panel__fields"], ["role", "alert", 1, "quick-size-panel__error"], [1, "quick-size-panel__actions"], ["variant", "secondary", "size", "sm", 3, "clicked"], ["variant", "primary", "size", "sm", 3, "clicked", "loading"], [1, "quick-size-panel__attr"], ["placeholder", "Choose existing", 3, "ngModelChange", "label", "options", "allowEmpty", "ngModel", "ngModelOptions"], ["type", "text", "placeholder", "Type new value", 3, "ngModelChange", "label", "ngModel", "ngModelOptions"], [1, "lot-line-card__hint"], [1, "lot-line-card__dynamic", 3, "formGroup"], [3, "label", "formControlName", "required", "disabled", "error"], ["type", "number", "align", "right", 3, "label", "formControlName", "required", "disabled", "error"], ["placeholder", "Select", 3, "label", "options", "allowEmpty", "formControlName", "required", "disabled", "error"], [1, "lot-line-card__checkbox"], ["type", "text", 3, "label", "formControlName", "required", "disabled", "error"], ["type", "checkbox", 3, "formControlName", "disabled"], [1, "lot-line-card__req"], [1, "num"], [1, "lot-line-card__landed"]], template: function LotLineEditorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275repeaterCreate(1, LotLineEditorComponent_For_2_Template, 19, 26, "div", 1, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275conditionalCreate(3, LotLineEditorComponent_Conditional_3_Template, 5, 2, "div", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.linesArray.controls);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.disabled ? 3 : -1);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      BadgeComponent,
      TakaPipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.lot-lines[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.lot-line-card[_ngcontent-%COMP%] {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.lot-line-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.lot-line-card__title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.lot-line-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.lot-line-card__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: var(--space-3);\n  align-items: start;\n}\n.lot-line-card__size-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.lot-line-card__add-size-btn[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  background: none;\n  border: none;\n  padding: 0;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-accent);\n  cursor: pointer;\n}\n.lot-line-card__add-size-btn[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.lot-line-card__dynamic[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) dashed var(--color-border);\n  align-items: end;\n}\n.lot-line-card__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.lot-line-card__req[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.lot-line-card__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.lot-line-card__cost-preview[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-4);\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-bg);\n  border-radius: var(--radius);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.lot-line-card__landed[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.quick-size-panel[_ngcontent-%COMP%] {\n  border: var(--border-width) solid var(--color-accent);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.quick-size-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.quick-size-panel__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.quick-size-panel__close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--color-muted);\n  cursor: pointer;\n  padding: 2px;\n}\n.quick-size-panel__fields[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.quick-size-panel__attr[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.quick-size-panel__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.quick-size-panel__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.quick-size-panel__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.lot-lines__footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n}\n@media (max-width: 1024px) {\n  .lot-line-card__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .lot-line-card__dynamic[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 640px) {\n  .lot-line-card__grid[_ngcontent-%COMP%], \n   .lot-line-card__dynamic[_ngcontent-%COMP%], \n   .quick-size-panel__attr[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=lot-line-editor.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LotLineEditorComponent, [{
    type: Component,
    args: [{ selector: "app-lot-line-editor", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      LucideAngularModule,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="lot-lines">
  @for (line of linesArray.controls; track $index; let i = $index) {
    <div class="lot-line-card" [formGroup]="line">
      <div class="lot-line-card__header">
        <div class="lot-line-card__title">
          <span>Lot line #{{ i + 1 }}</span>
          @if (isDuplicateInReceipt(i)) {
            <app-badge tone="warning">Duplicate in receipt</app-badge>
          }
          @if (line.controls['confirmAddToExistingLot'].value) {
            <app-badge tone="accent">Adding to existing lot</app-badge>
          }
        </div>
        @if (!disabled) {
          <div class="lot-line-card__actions">
            <app-button
              variant="ghost"
              size="sm"
              (clicked)="duplicateLineRequested.emit(i)"
            >
              <lucide-icon [img]="CopyPlusIcon" [size]="14"></lucide-icon>
              <span>Add another lot</span>
            </app-button>
            @if (linesArray.length > 1) {
              <app-button
                variant="ghost"
                size="sm"
                (clicked)="removeLineRequested.emit(i)"
              >
                <lucide-icon [img]="Trash2Icon" [size]="14"></lucide-icon>
              </app-button>
            }
          </div>
        }
      </div>

      <div class="lot-line-card__grid">
        <app-select
          label="Product"
          placeholder="Select product"
          formControlName="product"
          [options]="productOptions()"
          [required]="true"
          [disabled]="disabled"
          [error]="lineError(line, 'product')"
          (valueChange)="onProductChange(i, $event)"
        ></app-select>

        <div class="lot-line-card__size-wrap">
          <app-select
            label="Size / variant"
            [placeholder]="
              isLoadingVariants(line.controls['product'].value)
                ? 'Loading sizes...'
                : hasVariants(line.controls['product'].value)
                  ? 'Select size'
                  : 'Default / no size'
            "
            formControlName="variant"
            [options]="
              variantOptions(
                line.controls['product'].value,
                line.controls['variant'].value
              )
            "
            [allowEmpty]="true"
            [disabled]="disabled || !line.controls['product'].value"
            (valueChange)="onValueChange()"
          ></app-select>
          @if (!disabled && line.controls['product'].value) {
            <button
              type="button"
              class="lot-line-card__add-size-btn"
              (click)="openQuickSize(i)"
            >
              + Add missing size
            </button>
          }
        </div>

        <app-input
          label="Lot number"
          type="text"
          placeholder="e.g. 0013220542"
          formControlName="lotNumber"
          [required]="true"
          [disabled]="disabled"
          [error]="lineError(line, 'lotNumber')"
          (valueChange)="onValueChange()"
        ></app-input>

        <app-input
          label="Quantity"
          type="number"
          align="right"
          [min]="1"
          [step]="1"
          formControlName="quantity"
          [required]="true"
          [disabled]="disabled"
          [error]="lineError(line, 'quantity')"
          (valueChange)="onValueChange()"
        ></app-input>

        @if (canSeeCost) {
          <app-input
            label="Unit price (BDT)"
            type="number"
            align="right"
            [min]="0"
            [step]="1"
            formControlName="unitPrice"
            [required]="true"
            [disabled]="disabled"
            [error]="lineError(line, 'unitPrice')"
            (valueChange)="onValueChange()"
          ></app-input>
        }
      </div>

      @if (quickSizeLineIndex() === i) {
        <div class="quick-size-panel">
          <div class="quick-size-panel__header">
            <span class="quick-size-panel__title">Add missing size</span>
            <button
              type="button"
              class="quick-size-panel__close"
              aria-label="Close"
              (click)="closeQuickSize()"
            >
              <lucide-icon [img]="XIcon" [size]="15"></lucide-icon>
            </button>
          </div>

          @if (quickSizeLoading()) {
            <p class="quick-size-panel__hint">Loading category attributes...</p>
          } @else {
            @if (quickSizeAttributes().length === 0) {
              <p class="quick-size-panel__hint">
                No size attributes are assigned to this category. Create a default
                variant?
              </p>
            } @else {
              <div class="quick-size-panel__fields">
                @for (attrState of quickSizeAttributes(); track attrState.attributeType._id) {
                  <div class="quick-size-panel__attr">
                    <app-select
                      [label]="attrState.attributeType.name"
                      placeholder="Choose existing"
                      [options]="getQuickSizeValueOptions(attrState)"
                      [allowEmpty]="true"
                      [(ngModel)]="attrState.selectedValueId"
                      [ngModelOptions]="{ standalone: true }"
                    ></app-select>
                    <app-input
                      [label]="'Or new ' + attrState.attributeType.name"
                      type="text"
                      placeholder="Type new value"
                      [(ngModel)]="attrState.newValueText"
                      [ngModelOptions]="{ standalone: true }"
                    ></app-input>
                  </div>
                }
              </div>
            }

            @if (quickSizeError()) {
              <p class="quick-size-panel__error" role="alert">
                {{ quickSizeError() }}
              </p>
            }

            <div class="quick-size-panel__actions">
              <app-button variant="secondary" size="sm" (clicked)="closeQuickSize()">
                Cancel
              </app-button>
              <app-button
                variant="primary"
                size="sm"
                [loading]="quickSizeSaving()"
                (clicked)="saveQuickSize(i)"
              >
                Create &amp; select size
              </app-button>
            </div>
          }
        </div>
      }

      @if (line.controls['product'].value) {
        @if (isLoadingLotSettings(line.controls['product'].value)) {
          <p class="lot-line-card__hint">Loading lot fields for category...</p>
        } @else {
          @let lotFields = getEnabledLotFields(line.controls['product'].value);
          @if (lotFields.length > 0) {
            <div class="lot-line-card__dynamic" [formGroup]="getLotFieldsGroup(line)">
              @for (field of lotFields; track field.key) {
                @switch (field.type) {
                  @case ('date') {
                    <app-date-input
                      [label]="field.label"
                      [formControlName]="field.key"
                      [required]="field.required"
                      [disabled]="disabled"
                      [error]="lotFieldError(line, field.key)"
                    ></app-date-input>
                  }
                  @case ('number') {
                    <app-input
                      [label]="field.label"
                      type="number"
                      align="right"
                      [formControlName]="field.key"
                      [required]="field.required"
                      [disabled]="disabled"
                      [error]="lotFieldError(line, field.key)"
                    ></app-input>
                  }
                  @case ('list') {
                    <app-select
                      [label]="field.label"
                      placeholder="Select"
                      [options]="getListOptions(field)"
                      [allowEmpty]="!field.required"
                      [formControlName]="field.key"
                      [required]="field.required"
                      [disabled]="disabled"
                      [error]="lotFieldError(line, field.key)"
                    ></app-select>
                  }
                  @case ('boolean') {
                    <label class="lot-line-card__checkbox">
                      <input
                        type="checkbox"
                        [formControlName]="field.key"
                        [disabled]="disabled"
                      />
                      <span>
                        {{ field.label }}
                        @if (field.required) {
                          <span class="lot-line-card__req">*</span>
                        }
                      </span>
                    </label>
                  }
                  @default {
                    <app-input
                      [label]="field.label"
                      type="text"
                      [formControlName]="field.key"
                      [required]="field.required"
                      [disabled]="disabled"
                      [error]="lotFieldError(line, field.key)"
                    ></app-input>
                  }
                }
              }
            </div>
          }
        }
      }

      @if (canSeeCost) {
        <div class="lot-line-card__cost-preview">
          <span>
            Line subtotal:
            <strong class="num">{{ getLineSubtotal(line) | taka }}</strong>
          </span>
          @if (allocations[i]; as alloc) {
            <span>
              Extra allocated:
              <strong class="num">{{ alloc.lineExtraTotal | taka }}</strong>
              ({{ alloc.extraPerUnit | taka }}/unit)
            </span>
            <span class="lot-line-card__landed">
              Landed unit cost:
              <strong class="num">{{ alloc.landedUnitCost | taka }}</strong>
            </span>
          }
        </div>
      }
    </div>
  }

  @if (!disabled) {
    <div class="lot-lines__footer">
      <app-button variant="secondary" size="sm" (clicked)="addLineRequested.emit()">
        <lucide-icon [img]="PlusIcon" [size]="15"></lucide-icon>
        <span>Add lot line</span>
      </app-button>
    </div>
  }
</div>
`, styles: ["/* src/app/pages/purchase-receipt/lot-line-editor/lot-line-editor.component.scss */\n:host {\n  display: block;\n}\n.lot-lines {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.lot-line-card {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.lot-line-card__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.lot-line-card__title {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.lot-line-card__actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.lot-line-card__grid {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: var(--space-3);\n  align-items: start;\n}\n.lot-line-card__size-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.lot-line-card__add-size-btn {\n  align-self: flex-start;\n  background: none;\n  border: none;\n  padding: 0;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-accent);\n  cursor: pointer;\n}\n.lot-line-card__add-size-btn:hover {\n  text-decoration: underline;\n}\n.lot-line-card__dynamic {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) dashed var(--color-border);\n  align-items: end;\n}\n.lot-line-card__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.lot-line-card__req {\n  color: var(--color-danger);\n}\n.lot-line-card__hint {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.lot-line-card__cost-preview {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-4);\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-bg);\n  border-radius: var(--radius);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.lot-line-card__landed {\n  color: var(--color-ink);\n}\n.quick-size-panel {\n  border: var(--border-width) solid var(--color-accent);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.quick-size-panel__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.quick-size-panel__title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.quick-size-panel__close {\n  background: none;\n  border: none;\n  color: var(--color-muted);\n  cursor: pointer;\n  padding: 2px;\n}\n.quick-size-panel__fields {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.quick-size-panel__attr {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.quick-size-panel__hint {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.quick-size-panel__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.quick-size-panel__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.lot-lines__footer {\n  display: flex;\n  justify-content: flex-start;\n}\n@media (max-width: 1024px) {\n  .lot-line-card__grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .lot-line-card__dynamic {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 640px) {\n  .lot-line-card__grid,\n  .lot-line-card__dynamic,\n  .quick-size-panel__attr {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=lot-line-editor.component.css.map */\n"] }]
  }], null, { linesArray: [{
    type: Input,
    args: [{ required: true }]
  }], products: [{
    type: Input
  }], canSeeCost: [{
    type: Input
  }], submitted: [{
    type: Input
  }], disabled: [{
    type: Input
  }], allocations: [{
    type: Input
  }], addLineRequested: [{
    type: Output
  }], duplicateLineRequested: [{
    type: Output
  }], removeLineRequested: [{
    type: Output
  }], linesChanged: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LotLineEditorComponent, { className: "LotLineEditorComponent", filePath: "src/app/pages/purchase-receipt/lot-line-editor/lot-line-editor.component.ts", lineNumber: 83 });
})();

// src/app/pages/purchase-receipt/purchase-receipt-form/purchase-receipt-form.component.ts
function PurchaseReceiptFormComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "p", 6);
    \u0275\u0275text(2, "Loading purchase receipt form...");
    \u0275\u0275elementEnd()();
  }
}
function PurchaseReceiptFormComponent_Conditional_7_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Invoice total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 27);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 25)(7, "span", 26);
    \u0275\u0275text(8, "Extra costs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 27);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "span", 26);
    \u0275\u0275text(14, "Payable to supplier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 27);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, ctx_r1.invoiceTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 5, ctx_r1.extraCostTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 7, ctx_r1.payableToSupplier()));
  }
}
function PurchaseReceiptFormComponent_Conditional_7_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-button", 29);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isEditMode() ? "Save changes" : "Save purchase receipt");
  }
}
function PurchaseReceiptFormComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 7);
    \u0275\u0275listener("ngSubmit", function PurchaseReceiptFormComponent_Conditional_7_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(1, "section", 4)(2, "h2", 8);
    \u0275\u0275text(3, "Receipt & invoice details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "app-select", 10);
    \u0275\u0275listener("valueChange", function PurchaseReceiptFormComponent_Conditional_7_Template_app_select_valueChange_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSupplierChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "app-input", 11)(7, "app-date-input", 12)(8, "app-select", 13);
    \u0275\u0275elementStart(9, "app-select", 14);
    \u0275\u0275listener("valueChange", function PurchaseReceiptFormComponent_Conditional_7_Template_app_select_valueChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPurchaseOrderChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 15)(11, "label", 16);
    \u0275\u0275text(12, "Note");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 18)(15, "app-file-upload", 19);
    \u0275\u0275listener("attachmentsChange", function PurchaseReceiptFormComponent_Conditional_7_Template_app_file_upload_attachmentsChange_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAttachmentsChange($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "section", 4)(17, "div", 20)(18, "div")(19, "h2", 8);
    \u0275\u0275text(20, "Lots & items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 21);
    \u0275\u0275text(22, " Add one line per lot. Leading zeros in lot numbers are preserved. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "app-lot-line-editor", 22);
    \u0275\u0275listener("addLineRequested", function PurchaseReceiptFormComponent_Conditional_7_Template_app_lot_line_editor_addLineRequested_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addLine());
    })("duplicateLineRequested", function PurchaseReceiptFormComponent_Conditional_7_Template_app_lot_line_editor_duplicateLineRequested_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.duplicateLine($event));
    })("removeLineRequested", function PurchaseReceiptFormComponent_Conditional_7_Template_app_lot_line_editor_removeLineRequested_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removeLine($event));
    })("linesChanged", function PurchaseReceiptFormComponent_Conditional_7_Template_app_lot_line_editor_linesChanged_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.bumpSummary());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "app-extra-cost-editor", 23);
    \u0275\u0275listener("changed", function PurchaseReceiptFormComponent_Conditional_7_Template_app_extra_cost_editor_changed_24_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.bumpSummary());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "section", 24)(26, "div", 25)(27, "span", 26);
    \u0275\u0275text(28, "Lot lines");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 27);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 25)(32, "span", 26);
    \u0275\u0275text(33, "Total quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 27);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(36, PurchaseReceiptFormComponent_Conditional_7_Conditional_36_Template, 18, 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 28)(38, "app-button", 2);
    \u0275\u0275listener("clicked", function PurchaseReceiptFormComponent_Conditional_7_Template_app_button_clicked_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(39, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(40, PurchaseReceiptFormComponent_Conditional_7_Conditional_40_Template, 4, 4, "app-button", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(5);
    \u0275\u0275property("options", ctx_r1.supplierOptions())("required", true)("disabled", ctx_r1.isEditMode())("error", ctx_r1.headerError("supplier"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.headerError("supplierInvoiceNo"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.headerError("date"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.warehouseOptions())("required", true)("disabled", ctx_r1.isEditMode())("error", ctx_r1.headerError("warehouse"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.purchaseOrderOptions())("allowEmpty", true)("disabled", ctx_r1.isEditMode());
    \u0275\u0275advance(6);
    \u0275\u0275property("multiple", true)("linkedId", ctx_r1.receiptId() || void 0)("existingAttachments", ctx_r1.uploadedAttachments());
    \u0275\u0275advance(8);
    \u0275\u0275property("linesArray", ctx_r1.linesArray)("products", ctx_r1.products())("canSeeCost", ctx_r1.canSeeCost())("submitted", ctx_r1.submitted())("disabled", ctx_r1.isEditMode())("allocations", ctx_r1.lineAllocations());
    \u0275\u0275advance();
    \u0275\u0275property("parentForm", ctx_r1.form)("submitted", ctx_r1.submitted());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.linesArray.length);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.totalQuantity());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 36 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.canSave() ? 40 : -1);
  }
}
var PurchaseReceiptFormComponent = class _PurchaseReceiptFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.purchaseReceiptService = inject(PurchaseReceiptService);
    this.purchaseOrderService = inject(PurchaseOrderService);
    this.supplierService = inject(SupplierService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.SaveIcon = Save;
    this.Trash2Icon = Trash2;
    this.receiptId = signal("", ...ngDevMode ? [{ debugName: "receiptId" }] : (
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
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.existingReceipt = signal(null, ...ngDevMode ? [{ debugName: "existingReceipt" }] : (
      /* istanbul ignore next */
      []
    ));
    this.suppliers = signal([], ...ngDevMode ? [{ debugName: "suppliers" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.purchaseOrders = signal([], ...ngDevMode ? [{ debugName: "purchaseOrders" }] : (
      /* istanbul ignore next */
      []
    ));
    this.uploadedAttachments = signal([], ...ngDevMode ? [{ debugName: "uploadedAttachments" }] : (
      /* istanbul ignore next */
      []
    ));
    this.summaryTick = signal(0, ...ngDevMode ? [{ debugName: "summaryTick" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditMode = computed(() => Boolean(this.receiptId()), ...ngDevMode ? [{ debugName: "isEditMode" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSave = computed(() => this.isEditMode() ? this.permissionService.can("purchaseReceipts", "edit") : this.permissionService.can("purchaseReceipts", "create"), ...ngDevMode ? [{ debugName: "canSave" }] : (
      /* istanbul ignore next */
      []
    ));
    this.extraCostTypeOptions = [
      { label: "Freight", value: "freight" },
      { label: "Customs / duty", value: "customs" },
      { label: "Clearing", value: "clearing" },
      { label: "Bank charge", value: "bank-charge" },
      { label: "Other", value: "other" }
    ];
    this.paidToOptions = [
      { label: "Other party", value: "other" },
      { label: "Supplier", value: "supplier" }
    ];
    this.allocationMethodOptions = [
      { label: "Share by value (line amount)", value: "value" },
      { label: "Share by quantity", value: "quantity" }
    ];
    this.supplierOptions = computed(() => {
      const selectedId = this.form.controls.supplier.value;
      return this.suppliers().filter((s) => s.isActive || s._id === selectedId).sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({
        label: s.isActive ? s.name : `${s.name} (Inactive)`,
        value: s._id
      }));
    }, ...ngDevMode ? [{ debugName: "supplierOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseOptions = computed(() => {
      const selectedId = this.form.controls.warehouse.value;
      return this.warehouses().filter((w) => w.isActive || w._id === selectedId).sort((a, b) => a.name.localeCompare(b.name)).map((w) => ({
        label: w.isDefault ? `${w.name} (Default)` : w.name,
        value: w._id
      }));
    }, ...ngDevMode ? [{ debugName: "warehouseOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.purchaseOrderOptions = computed(() => {
      this.summaryTick();
      const supplierId = this.form.controls.supplier.value;
      const selectedPoId = this.form.controls.purchaseOrder.value;
      return this.purchaseOrders().filter((po) => {
        if (po._id === selectedPoId) {
          return true;
        }
        if (po.status !== "open" && po.status !== "partly-received") {
          return false;
        }
        if (supplierId) {
          const poSupplierId = typeof po.supplier === "object" && po.supplier !== null ? po.supplier._id : po.supplier;
          return poSupplierId === supplierId;
        }
        return true;
      }).map((po) => {
        const supName = typeof po.supplier === "object" && po.supplier !== null ? po.supplier.name : "";
        return {
          label: supName ? `${po.orderNo} \u2014 ${supName}` : po.orderNo,
          value: po._id
        };
      });
    }, ...ngDevMode ? [{ debugName: "purchaseOrderOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.group({
      supplier: ["", [Validators.required]],
      supplierInvoiceNo: ["", [Validators.required]],
      date: [this.todayIso(), [Validators.required]],
      warehouse: ["", [Validators.required]],
      purchaseOrder: [""],
      allocationMethod: ["value"],
      note: [""],
      lines: this.fb.array([this.createLineGroup()]),
      extraCosts: this.fb.array([])
    });
    this.lineAllocations = computed(() => {
      this.summaryTick();
      const lineInputs = this.linesArray.controls.map((line) => ({
        quantity: Number(line.controls["quantity"].value) || 0,
        unitPrice: Number(line.controls["unitPrice"].value) || 0
      }));
      const method = this.form.controls.allocationMethod.value || "value";
      return allocateExtraCostsPreview(lineInputs, this.extraCostTotal(), method);
    }, ...ngDevMode ? [{ debugName: "lineAllocations" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalQuantity = computed(() => {
      this.summaryTick();
      return this.linesArray.controls.reduce((sum, line) => sum + (Number(line.controls["quantity"].value) || 0), 0);
    }, ...ngDevMode ? [{ debugName: "totalQuantity" }] : (
      /* istanbul ignore next */
      []
    ));
    this.invoiceTotal = computed(() => {
      this.summaryTick();
      return this.linesArray.controls.reduce((sum, line) => sum + (Number(line.controls["quantity"].value) || 0) * (Number(line.controls["unitPrice"].value) || 0), 0);
    }, ...ngDevMode ? [{ debugName: "invoiceTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.extraCostTotal = computed(() => {
      this.summaryTick();
      return this.extraCostsArray.controls.reduce((sum, row) => sum + (Number(row.controls["amount"].value) || 0), 0);
    }, ...ngDevMode ? [{ debugName: "extraCostTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.supplierExtraCostTotal = computed(() => {
      this.summaryTick();
      return this.extraCostsArray.controls.reduce((sum, row) => {
        if (row.controls["extraCostPaidTo"].value === "supplier") {
          return sum + (Number(row.controls["amount"].value) || 0);
        }
        return sum;
      }, 0);
    }, ...ngDevMode ? [{ debugName: "supplierExtraCostTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.payableToSupplier = computed(() => this.invoiceTotal() + this.supplierExtraCostTotal(), ...ngDevMode ? [{ debugName: "payableToSupplier" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  get linesArray() {
    return this.form.controls.lines;
  }
  get extraCostsArray() {
    return this.form.controls.extraCosts;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.receiptId.set(id);
    this.loadLookups(id);
  }
  createLineGroup(initial) {
    const lotFieldsGroup = this.fb.group({});
    if (initial?.lotFields) {
      for (const [key, val] of Object.entries(initial.lotFields)) {
        lotFieldsGroup.addControl(key, this.fb.control(val ?? ""));
      }
    }
    return this.fb.group({
      product: [initial?.product ?? "", [Validators.required]],
      variant: [initial?.variant ?? ""],
      lotNumber: [initial?.lotNumber ?? "", [Validators.required]],
      lotFields: lotFieldsGroup,
      quantity: [
        initial?.quantity ?? 1,
        [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]
      ],
      unitPrice: [
        initial?.unitPrice ?? 0,
        [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]
      ],
      confirmAddToExistingLot: [Boolean(initial?.confirmAddToExistingLot)]
    });
  }
  createExtraCostGroup(initial) {
    return createExtraCostFormGroup(this.fb, initial);
  }
  addLine() {
    this.linesArray.push(this.createLineGroup());
    this.bumpSummary();
  }
  duplicateLine(index) {
    const source = this.linesArray.at(index);
    if (!source) {
      return;
    }
    const raw = source.getRawValue();
    this.linesArray.insert(index + 1, this.createLineGroup({
      product: raw.product,
      variant: raw.variant,
      lotNumber: "",
      lotFields: raw.lotFields,
      quantity: 1,
      unitPrice: raw.unitPrice
    }));
    this.bumpSummary();
  }
  removeLine(index) {
    if (this.linesArray.length <= 1) {
      return;
    }
    this.linesArray.removeAt(index);
    this.bumpSummary();
  }
  addExtraCost() {
    this.extraCostsArray.push(this.createExtraCostGroup());
    this.bumpSummary();
  }
  removeExtraCost(index) {
    this.extraCostsArray.removeAt(index);
    this.bumpSummary();
  }
  onSupplierChange() {
    this.bumpSummary();
  }
  onPurchaseOrderChange(poId) {
    if (!poId) {
      this.bumpSummary();
      return;
    }
    const po = this.purchaseOrders().find((p) => p._id === poId);
    if (!po) {
      return;
    }
    const poSupplierId = typeof po.supplier === "object" && po.supplier !== null ? po.supplier._id : String(po.supplier ?? "");
    if (poSupplierId && !this.form.controls.supplier.value) {
      this.form.controls.supplier.setValue(poSupplierId);
    }
    if (po.lines && po.lines.length > 0) {
      this.linesArray.clear();
      for (const line of po.lines) {
        const productId = typeof line.product === "object" && line.product !== null ? line.product._id : String(line.product ?? "");
        const variantId = typeof line.variant === "object" && line.variant !== null ? line.variant._id : String(line.variant ?? "");
        const remainingQty = Math.max(1, (line.quantity || 1) - (line.receivedQuantity || 0));
        this.linesArray.push(this.createLineGroup({
          product: productId,
          variant: variantId,
          quantity: remainingQty,
          unitPrice: line.expectedUnitPrice ?? 0
        }));
      }
    }
    this.bumpSummary();
  }
  onAttachmentsChange(items) {
    this.uploadedAttachments.set(items);
  }
  bumpSummary() {
    this.summaryTick.update((v) => v + 1);
  }
  headerError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    return "Invalid";
  }
  extraCostError(row, controlName) {
    const ctrl = row.controls[controlName];
    if (!ctrl || !ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    if (ctrl.errors["min"]) {
      return "Min 0";
    }
    if (ctrl.errors["pattern"]) {
      return "Whole number";
    }
    return "Invalid";
  }
  goBack() {
    if (this.isEditMode()) {
      void this.router.navigate(["/purchase/receipts", this.receiptId()]);
    } else {
      void this.router.navigate(["/purchase/receipts"]);
    }
  }
  save() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.uiService.error("Please fix the highlighted fields");
      return;
    }
    if (!this.isEditMode()) {
      const inReceiptDuplicates = this.findInReceiptDuplicateLots();
      if (inReceiptDuplicates.length > 0) {
        this.confirmDuplicateLots(inReceiptDuplicates, `Lot number(s) ${inReceiptDuplicates.join(", ")} appear on multiple lines for the same product and size. Add them together into the same lot?`, () => this.submitCreate());
        return;
      }
      this.submitCreate();
    } else {
      this.submitUpdate();
    }
  }
  submitCreate() {
    const raw = this.form.getRawValue();
    const lines = this.linesArray.controls.map((ctrl) => {
      const val = ctrl.getRawValue();
      const cleanedLotFields = this.cleanLotFields(val.lotFields || {});
      return __spreadValues(__spreadProps(__spreadValues({
        product: val.product,
        variant: val.variant || null,
        lotNumber: String(val.lotNumber ?? "")
      }, Object.keys(cleanedLotFields).length > 0 ? { lotFields: cleanedLotFields } : {}), {
        quantity: Number(val.quantity),
        unitPrice: Number(val.unitPrice)
      }), val.confirmAddToExistingLot ? { confirmAddToExistingLot: true } : {});
    });
    const payload = {
      supplier: raw.supplier || "",
      supplierInvoiceNo: (raw.supplierInvoiceNo || "").trim(),
      date: raw.date || void 0,
      warehouse: raw.warehouse || "",
      purchaseOrder: raw.purchaseOrder || null,
      invoiceAttachments: this.uploadedAttachments().map((a) => a._id).filter((id) => Boolean(id)),
      lines,
      extraCosts: this.buildExtraCostsPayload(),
      allocationMethod: raw.allocationMethod || "value",
      note: (raw.note || "").trim()
    };
    this.saving.set(true);
    this.purchaseReceiptService.createPurchaseReceipt(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data?._id) {
          this.uiService.success(res.message || "Purchase receipt saved");
          void this.router.navigate(["/purchase/receipts", res.data._id]);
        } else {
          this.uiService.error(res.message || "Could not save purchase receipt");
        }
      },
      error: (err) => {
        this.saving.set(false);
        const msg = err?.error?.message || "Failed to save purchase receipt. Please try again.";
        const dupLots = this.parseDuplicateLotMessage(msg);
        if (dupLots.length > 0) {
          this.confirmDuplicateLots(dupLots, `Existing lot(s) found for lot number(s): ${dupLots.join(", ")}. Do you want to add this stock to the existing lot(s)?`, () => this.submitCreate());
          return;
        }
        this.uiService.error(msg);
      }
    });
  }
  submitUpdate() {
    const raw = this.form.getRawValue();
    const payload = {
      date: raw.date || void 0,
      supplierInvoiceNo: (raw.supplierInvoiceNo || "").trim(),
      invoiceAttachments: this.uploadedAttachments().map((a) => a._id).filter((id) => Boolean(id)),
      extraCosts: this.buildExtraCostsPayload(),
      allocationMethod: raw.allocationMethod || "value",
      note: (raw.note || "").trim()
    };
    this.saving.set(true);
    this.purchaseReceiptService.updatePurchaseReceipt(this.receiptId(), payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data?._id) {
          this.uiService.success(res.message || "Purchase receipt updated");
          void this.router.navigate(["/purchase/receipts", res.data._id]);
        } else {
          this.uiService.error(res.message || "Could not update purchase receipt");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to update purchase receipt. Please try again.");
      }
    });
  }
  buildExtraCostsPayload() {
    return buildExtraCostsPayload(this.extraCostsArray);
  }
  cleanLotFields(raw) {
    const cleaned = {};
    for (const [key, val] of Object.entries(raw)) {
      if (val !== void 0 && val !== null && val !== "") {
        cleaned[key] = val;
      }
    }
    return cleaned;
  }
  findInReceiptDuplicateLots() {
    const seen = /* @__PURE__ */ new Map();
    const dups = [];
    for (let i = 0; i < this.linesArray.length; i++) {
      const line = this.linesArray.at(i);
      const product = String(line.controls["product"].value ?? "").trim();
      const variant = String(line.controls["variant"].value ?? "").trim();
      const lotNumber = String(line.controls["lotNumber"].value ?? "");
      const confirmed = Boolean(line.controls["confirmAddToExistingLot"].value);
      if (!product || !lotNumber) {
        continue;
      }
      const key = `${product}::${variant}::${lotNumber}`;
      if (seen.has(key) && !confirmed && !dups.includes(lotNumber)) {
        dups.push(lotNumber);
      }
      seen.set(key, i);
    }
    return dups;
  }
  parseDuplicateLotMessage(message) {
    const match = message.match(/Duplicate lot number\(s\) already exist:\s*([^.]+)\./i);
    if (!match?.[1]) {
      return [];
    }
    return match[1].split(",").map((s) => s.trim()).filter(Boolean);
  }
  confirmDuplicateLots(lotNumbers, message, onConfirm) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: "Duplicate lot number",
        message,
        confirmLabel: "Yes, add to existing lot",
        cancelLabel: "Review lines"
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      for (const line of this.linesArray.controls) {
        const lotNumber = String(line.controls["lotNumber"].value ?? "");
        if (lotNumbers.includes(lotNumber)) {
          line.controls["confirmAddToExistingLot"].setValue(true);
        }
      }
      onConfirm();
    });
  }
  loadLookups(receiptId) {
    this.loading.set(true);
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({
        page: 1,
        pageSize: 200
      }),
      warehouses: this.setupService.getWarehouses({ page: 1, pageSize: 100 }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 }),
      purchaseOrders: this.purchaseOrderService.getAllPurchaseOrders({
        page: 1,
        pageSize: 200
      })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ suppliers, warehouses, products, purchaseOrders }) => {
        this.suppliers.set(suppliers.data ?? []);
        const whList = warehouses.data ?? [];
        this.warehouses.set(whList);
        this.products.set(products.data ?? []);
        this.purchaseOrders.set(purchaseOrders.data ?? []);
        if (!receiptId) {
          const defaultWh = whList.find((w) => w.isActive && w.isDefault) ?? whList.find((w) => w.isActive);
          if (defaultWh && !this.form.controls.warehouse.value) {
            this.form.controls.warehouse.setValue(defaultWh._id);
          }
          this.loading.set(false);
          return;
        }
        this.loadExistingReceipt(receiptId);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load suppliers, warehouses, or products");
      }
    });
  }
  loadExistingReceipt(id) {
    this.purchaseReceiptService.getPurchaseReceiptById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        const pr = res.data;
        if (!res.success || !pr) {
          this.uiService.error(res.message || "Purchase receipt not found");
          void this.router.navigate(["/purchase/receipts"]);
          return;
        }
        if (pr.status === "cancelled") {
          this.uiService.info("Cancelled purchase receipts cannot be edited");
          void this.router.navigate(["/purchase/receipts", pr._id]);
          return;
        }
        this.existingReceipt.set(pr);
        this.patchForm(pr);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load purchase receipt");
        void this.router.navigate(["/purchase/receipts"]);
      }
    });
  }
  patchForm(pr) {
    const supplierId = typeof pr.supplier === "object" && pr.supplier !== null ? pr.supplier._id : String(pr.supplier ?? "");
    const warehouseId = typeof pr.warehouse === "object" && pr.warehouse !== null ? pr.warehouse._id : String(pr.warehouse ?? "");
    const poId = typeof pr.purchaseOrder === "object" && pr.purchaseOrder !== null ? pr.purchaseOrder._id : String(pr.purchaseOrder ?? "");
    this.form.patchValue({
      supplier: supplierId,
      supplierInvoiceNo: pr.supplierInvoiceNo || "",
      date: this.toIsoDate(pr.date),
      warehouse: warehouseId,
      purchaseOrder: poId,
      allocationMethod: pr.allocationMethod || "value",
      note: pr.note || ""
    });
    const attachments = (pr.invoiceAttachments || []).filter((a) => typeof a === "object" && a !== null);
    this.uploadedAttachments.set(attachments);
    this.linesArray.clear();
    for (const line of pr.lines || []) {
      const productId = typeof line.product === "object" && line.product !== null ? line.product._id : String(line.product ?? "");
      const variantId = typeof line.variant === "object" && line.variant !== null ? line.variant._id : String(line.variant ?? "");
      this.linesArray.push(this.createLineGroup({
        product: productId,
        variant: variantId,
        lotNumber: line.lotNumber,
        lotFields: this.normalizeLotFieldsForForm(line.lotFields),
        quantity: line.quantity,
        unitPrice: line.unitPrice ?? 0,
        confirmAddToExistingLot: line.confirmAddToExistingLot
      }));
    }
    if (this.linesArray.length === 0) {
      this.linesArray.push(this.createLineGroup());
    }
    this.extraCostsArray.clear();
    for (const ec of pr.extraCosts || []) {
      this.extraCostsArray.push(this.createExtraCostGroup({
        type: ec.type,
        label: ec.label || "",
        amount: ec.amount,
        extraCostPaidTo: ec.extraCostPaidTo
      }));
    }
    this.bumpSummary();
  }
  normalizeLotFieldsForForm(lotFields) {
    if (!lotFields) {
      return {};
    }
    const normalized = __spreadValues({}, lotFields);
    for (const dateKey of ["expiryDate", "manufacturingDate"]) {
      if (typeof normalized[dateKey] === "string" && normalized[dateKey]) {
        normalized[dateKey] = String(normalized[dateKey]).slice(0, 10);
      }
    }
    return normalized;
  }
  todayIso() {
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
  toIsoDate(value) {
    if (!value) {
      return this.todayIso();
    }
    return String(value).slice(0, 10);
  }
  static {
    this.\u0275fac = function PurchaseReceiptFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReceiptFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReceiptFormComponent, selectors: [["app-purchase-receipt-form"]], decls: 8, vars: 5, consts: [[1, "pr-form-page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "pr-card"], [1, "pr-form", 3, "formGroup"], [1, "pr-loading"], [1, "pr-form", 3, "ngSubmit", "formGroup"], [1, "pr-card__title"], [1, "pr-header-grid"], ["label", "Supplier", "placeholder", "Select supplier", "formControlName", "supplier", 3, "valueChange", "options", "required", "disabled", "error"], ["label", "Supplier invoice no.", "type", "text", "placeholder", "e.g. INV-2026-041", "formControlName", "supplierInvoiceNo", 3, "required", "error"], ["label", "Receipt date", "formControlName", "date", 3, "required", "error"], ["label", "Warehouse", "placeholder", "Select warehouse", "formControlName", "warehouse", 3, "options", "required", "disabled", "error"], ["label", "Purchase order (optional)", "placeholder", "None \u2014 direct receipt", "formControlName", "purchaseOrder", 3, "valueChange", "options", "allowEmpty", "disabled"], [1, "pr-field"], ["for", "pr-note", 1, "pr-field__label"], ["id", "pr-note", "type", "text", "placeholder", "Optional delivery or batch note", "formControlName", "note", 1, "pr-field__input"], [1, "pr-attachments"], ["label", "Supplier invoice photo / PDF", "hint", "Upload invoice scan, PDF, or take a photo on mobile", "linkedModule", "purchase-receipt", 3, "attachmentsChange", "multiple", "linkedId", "existingAttachments"], [1, "pr-card__header"], [1, "pr-card__subtitle"], [3, "addLineRequested", "duplicateLineRequested", "removeLineRequested", "linesChanged", "linesArray", "products", "canSeeCost", "submitted", "disabled", "allocations"], [3, "changed", "parentForm", "submitted"], [1, "pr-summary"], [1, "pr-summary__item"], [1, "pr-summary__label"], [1, "pr-summary__value", "num"], [1, "pr-actions"], ["type", "submit", "variant", "primary", 3, "loading"]], template: function PurchaseReceiptFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function PurchaseReceiptFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(6, PurchaseReceiptFormComponent_Conditional_6_Template, 3, 0, "div", 4)(7, PurchaseReceiptFormComponent_Conditional_7_Template, 41, 31, "form", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.isEditMode() ? "Edit " + (((tmp_0_0 = ctx.existingReceipt()) == null ? null : tmp_0_0.receiptNo) || "purchase receipt") : "New purchase receipt")("subtitle", ctx.isEditMode() ? "Update invoice details, attachments, or extra costs" : "Record received stock by lot, extra costs, and supplier invoice");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 6 : 7);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      FileUploadComponent,
      ExtraCostEditorComponent,
      LotLineEditorComponent,
      TakaPipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.pr-form-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.pr-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-card__subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-header-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.pr-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.pr-field__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.pr-field__input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n}\n.pr-field__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.pr-attachments[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.pr-extra-allocation[_ngcontent-%COMP%] {\n  max-width: 320px;\n}\n.pr-extra-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.pr-extra-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.4fr 1fr 1fr auto;\n  gap: var(--space-3);\n  align-items: end;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.pr-extra-row__remove[_ngcontent-%COMP%] {\n  padding-bottom: 2px;\n}\n.pr-empty-hint[_ngcontent-%COMP%], \n.pr-loading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n.pr-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.pr-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.pr-summary__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-summary__value[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 960px) {\n  .pr-header-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .pr-extra-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 640px) {\n  .pr-header-grid[_ngcontent-%COMP%], \n   .pr-extra-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-receipt-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReceiptFormComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-receipt-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      FileUploadComponent,
      ExtraCostEditorComponent,
      LotLineEditorComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="pr-form-page">
  <app-page-header
    [title]="
      isEditMode()
        ? 'Edit ' + (existingReceipt()?.receiptNo || 'purchase receipt')
        : 'New purchase receipt'
    "
    [subtitle]="
      isEditMode()
        ? 'Update invoice details, attachments, or extra costs'
        : 'Record received stock by lot, extra costs, and supplier invoice'
    "
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
      <span>Back</span>
    </app-button>
  </app-page-header>

  @if (loading()) {
    <div class="pr-card">
      <p class="pr-loading">Loading purchase receipt form...</p>
    </div>
  } @else {
    <form class="pr-form" [formGroup]="form" (ngSubmit)="save()">
      <section class="pr-card">
        <h2 class="pr-card__title">Receipt &amp; invoice details</h2>
        <div class="pr-header-grid">
          <app-select
            label="Supplier"
            placeholder="Select supplier"
            formControlName="supplier"
            [options]="supplierOptions()"
            [required]="true"
            [disabled]="isEditMode()"
            [error]="headerError('supplier')"
            (valueChange)="onSupplierChange()"
          ></app-select>

          <app-input
            label="Supplier invoice no."
            type="text"
            placeholder="e.g. INV-2026-041"
            formControlName="supplierInvoiceNo"
            [required]="true"
            [error]="headerError('supplierInvoiceNo')"
          ></app-input>

          <app-date-input
            label="Receipt date"
            formControlName="date"
            [required]="true"
            [error]="headerError('date')"
          ></app-date-input>

          <app-select
            label="Warehouse"
            placeholder="Select warehouse"
            formControlName="warehouse"
            [options]="warehouseOptions()"
            [required]="true"
            [disabled]="isEditMode()"
            [error]="headerError('warehouse')"
          ></app-select>

          <app-select
            label="Purchase order (optional)"
            placeholder="None \u2014 direct receipt"
            formControlName="purchaseOrder"
            [options]="purchaseOrderOptions()"
            [allowEmpty]="true"
            [disabled]="isEditMode()"
            (valueChange)="onPurchaseOrderChange($event)"
          ></app-select>

          <div class="pr-field">
            <label class="pr-field__label" for="pr-note">Note</label>
            <input
              id="pr-note"
              type="text"
              class="pr-field__input"
              placeholder="Optional delivery or batch note"
              formControlName="note"
            />
          </div>
        </div>

        <div class="pr-attachments">
          <app-file-upload
            label="Supplier invoice photo / PDF"
            hint="Upload invoice scan, PDF, or take a photo on mobile"
            [multiple]="true"
            linkedModule="purchase-receipt"
            [linkedId]="receiptId() || undefined"
            [existingAttachments]="uploadedAttachments()"
            (attachmentsChange)="onAttachmentsChange($event)"
          ></app-file-upload>
        </div>
      </section>

      <section class="pr-card">
        <div class="pr-card__header">
          <div>
            <h2 class="pr-card__title">Lots &amp; items</h2>
            <p class="pr-card__subtitle">
              Add one line per lot. Leading zeros in lot numbers are preserved.
            </p>
          </div>
        </div>

        <app-lot-line-editor
          [linesArray]="linesArray"
          [products]="products()"
          [canSeeCost]="canSeeCost()"
          [submitted]="submitted()"
          [disabled]="isEditMode()"
          [allocations]="lineAllocations()"
          (addLineRequested)="addLine()"
          (duplicateLineRequested)="duplicateLine($event)"
          (removeLineRequested)="removeLine($event)"
          (linesChanged)="bumpSummary()"
        ></app-lot-line-editor>
      </section>

      <app-extra-cost-editor
        [parentForm]="form"
        [submitted]="submitted()"
        (changed)="bumpSummary()"
      ></app-extra-cost-editor>

      <section class="pr-summary">
        <div class="pr-summary__item">
          <span class="pr-summary__label">Lot lines</span>
          <span class="pr-summary__value num">{{ linesArray.length }}</span>
        </div>
        <div class="pr-summary__item">
          <span class="pr-summary__label">Total quantity</span>
          <span class="pr-summary__value num">{{ totalQuantity() }}</span>
        </div>
        @if (canSeeCost()) {
          <div class="pr-summary__item">
            <span class="pr-summary__label">Invoice total</span>
            <span class="pr-summary__value num">{{ invoiceTotal() | taka }}</span>
          </div>
          <div class="pr-summary__item">
            <span class="pr-summary__label">Extra costs</span>
            <span class="pr-summary__value num">{{ extraCostTotal() | taka }}</span>
          </div>
          <div class="pr-summary__item">
            <span class="pr-summary__label">Payable to supplier</span>
            <span class="pr-summary__value num">{{
              payableToSupplier() | taka
            }}</span>
          </div>
        }
      </section>

      <div class="pr-actions">
        <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>
        @if (canSave()) {
          <app-button type="submit" variant="primary" [loading]="saving()">
            <lucide-icon [img]="SaveIcon" [size]="16"></lucide-icon>
            <span>{{
              isEditMode() ? 'Save changes' : 'Save purchase receipt'
            }}</span>
          </app-button>
        }
      </div>
    </form>
  }
</div>
`, styles: ["/* src/app/pages/purchase-receipt/purchase-receipt-form/purchase-receipt-form.component.scss */\n:host {\n  display: block;\n}\n.pr-form-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.pr-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-card__subtitle {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-header-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.pr-field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.pr-field__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.pr-field__input {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n}\n.pr-field__input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.pr-attachments {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.pr-extra-allocation {\n  max-width: 320px;\n}\n.pr-extra-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.pr-extra-row {\n  display: grid;\n  grid-template-columns: 1fr 1.4fr 1fr 1fr auto;\n  gap: var(--space-3);\n  align-items: end;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.pr-extra-row__remove {\n  padding-bottom: 2px;\n}\n.pr-empty-hint,\n.pr-loading {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n.pr-summary {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.pr-summary__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.pr-summary__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-summary__value {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 960px) {\n  .pr-header-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .pr-extra-row {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 640px) {\n  .pr-header-grid,\n  .pr-extra-row {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=purchase-receipt-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReceiptFormComponent, { className: "PurchaseReceiptFormComponent", filePath: "src/app/pages/purchase-receipt/purchase-receipt-form/purchase-receipt-form.component.ts", lineNumber: 93 });
})();
export {
  PurchaseReceiptFormComponent
};
//# sourceMappingURL=chunk-NGIFVDQC.js.map
