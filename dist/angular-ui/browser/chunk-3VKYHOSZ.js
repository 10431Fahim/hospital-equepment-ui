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
  buildExtraCostsPayload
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
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  SelectControlValueAccessor,
  Validators,
  ɵNgSelectMultipleOption
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  FileSpreadsheet,
  LucideAngularComponent,
  LucideAngularModule,
  Trash2,
  Upload
} from "./chunk-YPDKENCC.js";
import {
  PermissionService,
  environment
} from "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  HttpClient,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injectable,
  __spreadProps,
  __spreadValues,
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
  ɵɵdefineInjectable,
  ɵɵelement,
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
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/services/common/bulk-lot-upload.service.ts
var BulkLotUploadService = class _BulkLotUploadService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/bulk-lot-upload`;
  }
  downloadTemplate(categoryId) {
    return this.http.get(`${this.apiBase}/template/${categoryId}`, {
      observe: "response",
      responseType: "blob"
    });
  }
  previewUpload(file, categoryId, warehouseId) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("categoryId", categoryId);
    if (warehouseId) {
      formData.append("warehouse", warehouseId);
    }
    return this.http.post(`${this.apiBase}/preview`, formData);
  }
  confirmUpload(payload) {
    return this.http.post(`${this.apiBase}/confirm`, payload);
  }
  static {
    this.\u0275fac = function BulkLotUploadService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BulkLotUploadService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BulkLotUploadService, factory: _BulkLotUploadService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BulkLotUploadService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/purchase-receipt/bulk-upload/bulk-upload.component.ts
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.localId;
var _forTrack2 = ($index, $item) => $item.value;
function BulkUploadComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 8)(1, "p", 9);
    \u0275\u0275text(2, "Loading suppliers, warehouses, and categories...");
    \u0275\u0275elementEnd()();
  }
}
function BulkUploadComponent_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 10)(1, "div", 11)(2, "div")(3, "h2", 12);
    \u0275\u0275text(4, "Receipt details & Excel template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6, " Choose the supplier, invoice number, warehouse, and product category, then download the template. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-button", 14);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_0_Template_app_button_clicked_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadTemplate());
    });
    \u0275\u0275element(8, "lucide-icon", 3);
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Download template");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 15);
    \u0275\u0275element(12, "app-date-input", 16)(13, "app-select", 17)(14, "app-input", 18)(15, "app-select", 19);
    \u0275\u0275elementStart(16, "app-select", 20);
    \u0275\u0275listener("valueChange", function BulkUploadComponent_Conditional_23_Conditional_0_Template_app_select_valueChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCategoryChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "app-input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 22)(19, "app-file-upload", 23);
    \u0275\u0275listener("attachmentsChange", function BulkUploadComponent_Conditional_23_Conditional_0_Template_app_file_upload_attachmentsChange_19_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onAttachmentsChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 24)(21, "app-button", 2);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_0_Template_app_button_clicked_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "app-button", 25);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_0_Template_app_button_clicked_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(2));
    });
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "Next: Upload file");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r1.setupForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("loading", ctx_r1.downloadingTemplate());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.DownloadIcon)("size", 16);
    \u0275\u0275advance(4);
    \u0275\u0275property("required", true)("error", ctx_r1.setupFieldError("date"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.supplierOptions())("required", true)("error", ctx_r1.setupFieldError("supplier"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.setupFieldError("supplierInvoiceNo"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.warehouseOptions())("required", true)("error", ctx_r1.setupFieldError("warehouse"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.categoryOptions())("required", true)("error", ctx_r1.setupFieldError("categoryId"));
    \u0275\u0275advance(3);
    \u0275\u0275property("multiple", true)("existingAttachments", ctx_r1.uploadedAttachments());
    \u0275\u0275advance(7);
    \u0275\u0275property("img", ctx_r1.ArrowRightIcon)("size", 16);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 33);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_13_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearUpload());
    });
    \u0275\u0275text(1, " Clear ");
    \u0275\u0275elementEnd();
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.FileSpreadsheetIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedFileName());
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1, "Reading Excel rows and checking lots...");
    \u0275\u0275elementEnd();
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 31);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_42_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_42_Conditional_2_Template, 2, 0, "span", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r5.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r5.required ? 2 : -1);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_12_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r9 = ctx.$implicit;
    \u0275\u0275property("value", opt_r9.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r9.label);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 59);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_12_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onVariantChange(row_r7.localId, $event));
    });
    \u0275\u0275elementStart(1, "option", 60);
    \u0275\u0275text(2, "Select size");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_12_For_4_Template, 2, 2, "option", 61, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", row_r7.variantId || "");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.getVariantOptions(row_r7.productId));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r7.sizeLabel || "\u2014");
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 67);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_1_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const field_r11 = \u0275\u0275nextContext().$implicit;
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r7.localId, field_r11.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r11 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r7, field_r11.key));
    \u0275\u0275attribute("aria-label", field_r11.label);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 68);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_2_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const field_r11 = \u0275\u0275nextContext().$implicit;
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r7.localId, field_r11.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r11 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r7, field_r11.key));
    \u0275\u0275attribute("aria-label", field_r11.label);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 69);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_3_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const field_r11 = \u0275\u0275nextContext().$implicit;
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r7.localId, field_r11.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r11 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldBoolValue(row_r7, field_r11.key));
    \u0275\u0275attribute("aria-label", field_r11.label);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_4_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r15 = ctx.$implicit;
    \u0275\u0275property("value", opt_r15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r15);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 70);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_4_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const field_r11 = \u0275\u0275nextContext().$implicit;
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r7.localId, field_r11.key, $event));
    });
    \u0275\u0275elementStart(1, "option", 60);
    \u0275\u0275text(2, "Select");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_4_For_4_Template, 2, 2, "option", 61, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r11 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r7, field_r11.key));
    \u0275\u0275attribute("aria-label", field_r11.label);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(field_r11.options);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 71);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_5_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const field_r11 = \u0275\u0275nextContext().$implicit;
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r7.localId, field_r11.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r11 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r7, field_r11.key));
    \u0275\u0275attribute("aria-label", field_r11.label);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275conditionalCreate(1, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_1_Template, 1, 2, "input", 62)(2, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_2_Template, 1, 2, "input", 63)(3, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_3_Template, 1, 2, "input", 64)(4, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_4_Template, 5, 2, "select", 65)(5, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Conditional_5_Template, 1, 2, "input", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r11.type === "date" ? 1 : field_r11.type === "number" ? 2 : field_r11.type === "boolean" ? 3 : field_r11.type === "list" ? 4 : 5);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1, "OK");
    \u0275\u0275elementEnd();
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r17 = ctx.$implicit;
    const row_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("bu-msg--err", row_r7.status === "error")("bu-msg--warn", row_r7.status === "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", msg_r17, " ");
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 56);
    \u0275\u0275repeaterCreate(1, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_24_For_2_Template, 2, 5, "li", 72, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r7.messages);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 57)(1, "input", 69);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_25_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r18);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onConfirmExistingChange(row_r7.localId, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Add to existing lot");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.Boolean(row_r7.confirmAddToExistingLot));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "app-badge", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "input", 49);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template_input_ngModelChange_7_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onProductCodeChange(row_r7.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "span", 50);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275conditionalCreate(12, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_12_Template, 5, 1, "select", 51)(13, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_13_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "input", 52);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template_input_ngModelChange_15_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotNumberChange(row_r7.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "input", 53);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template_input_ngModelChange_17_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onQuantityChange(row_r7.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "input", 54);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template_input_ngModelChange_19_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onUnitPriceChange(row_r7.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(20, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_For_21_Template, 6, 1, "td", null, _forTrack0);
    \u0275\u0275elementStart(22, "td", 55);
    \u0275\u0275conditionalCreate(23, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_23_Template, 2, 0, "span", 9)(24, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_24_Template, 3, 0, "ul", 56);
    \u0275\u0275conditionalCreate(25, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Conditional_25_Template, 4, 1, "label", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "td")(27, "app-button", 58);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template_app_button_clicked_27_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeRow(row_r7.localId));
    });
    \u0275\u0275element(28, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const \u0275$index_220_r19 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("bu-row--error", row_r7.status === "error");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.rowNumber || \u0275$index_220_r19 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", ctx_r1.getRowStatusTone(row_r7.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRowStatusLabel(row_r7.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", row_r7.productCode);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", row_r7.productName || "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getVariantOptions(row_r7.productId).length > 0 ? 12 : 13);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", row_r7.lotNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", row_r7.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", row_r7.unitPrice);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enabledLotFields());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r7.messages.length === 0 ? 23 : 24);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(row_r7.hasExistingLotWarning ? 25 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r1.Trash2Icon)("size", 15);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r22 = ctx.$implicit;
    const row_r21 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("bu-msg--err", row_r21.status === "error")("bu-msg--warn", row_r21.status === "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", msg_r22, " ");
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 56);
    \u0275\u0275repeaterCreate(1, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_9_For_2_Template, 2, 5, "li", 72, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r21.messages);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 67);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_3_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      const field_r24 = \u0275\u0275nextContext().$implicit;
      const row_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r21.localId, field_r24.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r24 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r21, field_r24.key));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 68);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_4_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const field_r24 = \u0275\u0275nextContext().$implicit;
      const row_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r21.localId, field_r24.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r24 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r21, field_r24.key));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 69);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_5_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r26);
      const field_r24 = \u0275\u0275nextContext().$implicit;
      const row_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r21.localId, field_r24.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r24 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldBoolValue(row_r21, field_r24.key));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_6_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r28 = ctx.$implicit;
    \u0275\u0275property("value", opt_r28);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r28);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 70);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_6_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r27);
      const field_r24 = \u0275\u0275nextContext().$implicit;
      const row_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r21.localId, field_r24.key, $event));
    });
    \u0275\u0275elementStart(1, "option", 60);
    \u0275\u0275text(2, "Select");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_6_For_4_Template, 2, 2, "option", 61, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r24 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r21, field_r24.key));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(field_r24.options);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 71);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_7_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r29);
      const field_r24 = \u0275\u0275nextContext().$implicit;
      const row_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotFieldChange(row_r21.localId, field_r24.key, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r24 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.getLotFieldValue(row_r21, field_r24.key));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 77)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_3_Template, 1, 1, "input", 62)(4, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_4_Template, 1, 1, "input", 63)(5, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_5_Template, 1, 1, "input", 64)(6, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_6_Template, 5, 1, "select", 65)(7, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Conditional_7_Template, 1, 1, "input", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r24 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r24.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r24.type === "date" ? 3 : field_r24.type === "number" ? 4 : field_r24.type === "boolean" ? 5 : field_r24.type === "list" ? 6 : 7);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 57)(1, "input", 69);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_34_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r30);
      const row_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onConfirmExistingChange(row_r21.localId, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Add to existing lot");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.Boolean(row_r21.confirmAddToExistingLot));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73)(1, "div", 74)(2, "div", 75)(3, "span", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-badge", 48);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-button", 33);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template_app_button_clicked_7_listener() {
      const row_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeRow(row_r21.localId));
    });
    \u0275\u0275element(8, "lucide-icon", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_9_Template, 3, 0, "ul", 56);
    \u0275\u0275elementStart(10, "div", 76)(11, "label", 77)(12, "span");
    \u0275\u0275text(13, "Product code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 71);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template_input_ngModelChange_14_listener($event) {
      const row_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onProductCodeChange(row_r21.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 77)(16, "span");
    \u0275\u0275text(17, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 50);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "label", 77)(21, "span");
    \u0275\u0275text(22, "Lot number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 71);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template_input_ngModelChange_23_listener($event) {
      const row_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onLotNumberChange(row_r21.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "label", 77)(25, "span");
    \u0275\u0275text(26, "Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "input", 78);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template_input_ngModelChange_27_listener($event) {
      const row_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onQuantityChange(row_r21.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "label", 77)(29, "span");
    \u0275\u0275text(30, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "input", 79);
    \u0275\u0275listener("ngModelChange", function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template_input_ngModelChange_31_listener($event) {
      const row_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onUnitPriceChange(row_r21.localId, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(32, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_For_33_Template, 8, 2, "label", 77, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(34, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Conditional_34_Template, 4, 1, "label", 57);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r21 = ctx.$implicit;
    const \u0275$index_322_r31 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("bu-mobile-card--error", row_r21.status === "error");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Row ", row_r21.rowNumber || \u0275$index_322_r31 + 1);
    \u0275\u0275advance();
    \u0275\u0275property("tone", ctx_r1.getRowStatusTone(row_r21.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRowStatusLabel(row_r21.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.Trash2Icon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r21.messages.length > 0 ? 9 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", row_r21.productCode);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(row_r21.productName || "\u2014");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", row_r21.lotNumber);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", row_r21.quantity);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", row_r21.unitPrice);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enabledLotFields());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(row_r21.hasExistingLotWarning ? 34 : -1);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 35)(2, "span", 36);
    \u0275\u0275text(3, "Total rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 35)(7, "span", 36);
    \u0275\u0275text(8, "Ready");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 38);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 35)(12, "span", 36);
    \u0275\u0275text(13, "Warnings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 39);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 35)(17, "span", 36);
    \u0275\u0275text(18, "Errors");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 40);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 41)(22, "table", 42)(23, "thead")(24, "tr")(25, "th", 43);
    \u0275\u0275text(26, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th");
    \u0275\u0275text(28, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "th");
    \u0275\u0275text(30, "Product code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "th");
    \u0275\u0275text(32, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "th");
    \u0275\u0275text(34, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "th");
    \u0275\u0275text(36, "Lot no.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "th", 43);
    \u0275\u0275text(38, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "th", 43);
    \u0275\u0275text(40, "Unit price");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(41, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_42_Template, 3, 2, "th", null, _forTrack0);
    \u0275\u0275elementStart(43, "th");
    \u0275\u0275text(44, "Messages");
    \u0275\u0275elementEnd();
    \u0275\u0275element(45, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "tbody");
    \u0275\u0275repeaterCreate(47, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_48_Template, 29, 15, "tr", 44, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 45);
    \u0275\u0275repeaterCreate(50, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_For_51_Template, 35, 14, "div", 46, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.rowCounts().total);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.rowCounts().ok, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.rowCounts().warning, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.rowCounts().error, " ");
    \u0275\u0275advance(21);
    \u0275\u0275repeater(ctx_r1.enabledLotFields());
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.rows());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.rows());
  }
}
function BulkUploadComponent_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 8)(1, "div", 11)(2, "div")(3, "h2", 12);
    \u0275\u0275text(4, "Upload filled Excel file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6, " Upload your filled .xlsx file. Edit any cell below to fix errors or duplicate lot numbers. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 26)(8, "label", 27)(9, "input", 28);
    \u0275\u0275listener("change", function BulkUploadComponent_Conditional_23_Conditional_1_Template_input_change_9_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "lucide-icon", 3);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_13_Template, 2, 0, "app-button", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(14, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_14_Template, 4, 3, "div", 30);
    \u0275\u0275conditionalCreate(15, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_15_Template, 2, 0, "p", 9)(16, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_16_Template, 1, 0, "app-empty-state", 31)(17, BulkUploadComponent_Conditional_23_Conditional_1_Conditional_17_Template, 52, 4);
    \u0275\u0275elementStart(18, "div", 24)(19, "app-button", 2);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_1_Template_app_button_clicked_19_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(1));
    });
    \u0275\u0275element(20, "lucide-icon", 3);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "Back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "app-button", 32);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_1_Template_app_button_clicked_23_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(3));
    });
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "Next: Extra costs");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "lucide-icon", 3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275property("img", ctx_r1.UploadIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.rows().length > 0 ? "Upload another file" : "Choose Excel file");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.rows().length > 0 ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedFileName() ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.uploadingPreview() ? 15 : ctx_r1.rows().length === 0 ? 16 : 17);
    \u0275\u0275advance(5);
    \u0275\u0275property("img", ctx_r1.ArrowLeftIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.rows().length === 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r1.ArrowRightIcon)("size", 16);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 10);
    \u0275\u0275element(1, "app-input", 87);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroup", ctx_r1.receiptForm);
  }
}
function BulkUploadComponent_Conditional_23_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "span", 83);
    \u0275\u0275text(2, "Invoice total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 84);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 82)(7, "span", 83);
    \u0275\u0275text(8, "Extra costs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 84);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 82)(13, "span", 83);
    \u0275\u0275text(14, "Payable to supplier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 84);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, ctx_r1.invoiceTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 5, ctx_r1.extraCostTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 7, ctx_r1.payableToSupplier()));
  }
}
function BulkUploadComponent_Conditional_23_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.rowCounts().error, " row(s) still have errors. Go back to Step 2 and fix them before confirming. ");
  }
}
function BulkUploadComponent_Conditional_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-extra-cost-editor", 80);
    \u0275\u0275listener("changed", function BulkUploadComponent_Conditional_23_Conditional_2_Template_app_extra_cost_editor_changed_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.bumpSummary());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(1, BulkUploadComponent_Conditional_23_Conditional_2_Conditional_1_Template, 2, 1, "section", 10);
    \u0275\u0275elementStart(2, "section", 81)(3, "div", 82)(4, "span", 83);
    \u0275\u0275text(5, "Lot lines");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 84);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 82)(9, "span", 83);
    \u0275\u0275text(10, "Total quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 84);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, BulkUploadComponent_Conditional_23_Conditional_2_Conditional_13_Template, 18, 9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, BulkUploadComponent_Conditional_23_Conditional_2_Conditional_14_Template, 2, 1, "p", 85);
    \u0275\u0275elementStart(15, "div", 24)(16, "app-button", 2);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_2_Template_app_button_clicked_16_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(2));
    });
    \u0275\u0275element(17, "lucide-icon", 3);
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19, "Back to rows");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "app-button", 86);
    \u0275\u0275listener("clicked", function BulkUploadComponent_Conditional_23_Conditional_2_Template_app_button_clicked_20_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmReceipt());
    });
    \u0275\u0275element(21, "lucide-icon", 3);
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23, "Confirm receipt");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("parentForm", ctx_r1.receiptForm)("submitted", ctx_r1.step3Submitted());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasExpiredWarnings() ? 1 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.rows().length);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.totalQuantity());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasErrors() ? 14 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r1.ArrowLeftIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.canConfirm())("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CheckIcon)("size", 16);
  }
}
function BulkUploadComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BulkUploadComponent_Conditional_23_Conditional_0_Template, 27, 21, "section", 10);
    \u0275\u0275conditionalCreate(1, BulkUploadComponent_Conditional_23_Conditional_1_Template, 27, 11, "section", 8);
    \u0275\u0275conditionalCreate(2, BulkUploadComponent_Conditional_23_Conditional_2_Template, 24, 13);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.currentStep() === 1 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.currentStep() === 2 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.currentStep() === 3 ? 2 : -1);
  }
}
var BulkUploadComponent = class _BulkUploadComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.bulkLotUploadService = inject(BulkLotUploadService);
    this.supplierService = inject(SupplierService);
    this.setupService = inject(SetupService);
    this.categoryService = inject(CategoryService);
    this.lotFieldSettingService = inject(LotFieldSettingService);
    this.productService = inject(ProductService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.ArrowRightIcon = ArrowRight;
    this.CheckIcon = Check;
    this.DownloadIcon = Download;
    this.FileSpreadsheetIcon = FileSpreadsheet;
    this.Trash2Icon = Trash2;
    this.UploadIcon = Upload;
    this.currentStep = signal(1, ...ngDevMode ? [{ debugName: "currentStep" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingMaster = signal(false, ...ngDevMode ? [{ debugName: "loadingMaster" }] : (
      /* istanbul ignore next */
      []
    ));
    this.downloadingTemplate = signal(false, ...ngDevMode ? [{ debugName: "downloadingTemplate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.uploadingPreview = signal(false, ...ngDevMode ? [{ debugName: "uploadingPreview" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.step1Submitted = signal(false, ...ngDevMode ? [{ debugName: "step1Submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.step3Submitted = signal(false, ...ngDevMode ? [{ debugName: "step3Submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.summaryTick = signal(0, ...ngDevMode ? [{ debugName: "summaryTick" }] : (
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
    this.categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.variantsByProduct = signal({}, ...ngDevMode ? [{ debugName: "variantsByProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lotFields = signal([], ...ngDevMode ? [{ debugName: "lotFields" }] : (
      /* istanbul ignore next */
      []
    ));
    this.uploadedAttachments = signal([], ...ngDevMode ? [{ debugName: "uploadedAttachments" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedFileName = signal("", ...ngDevMode ? [{ debugName: "selectedFileName" }] : (
      /* istanbul ignore next */
      []
    ));
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.nextLocalId = 1;
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.setupForm = this.fb.group({
      date: [this.todayIso(), [Validators.required]],
      supplier: ["", [Validators.required]],
      supplierInvoiceNo: ["", [Validators.required]],
      warehouse: ["", [Validators.required]],
      categoryId: ["", [Validators.required]],
      note: [""]
    });
    this.receiptForm = this.fb.group({
      allocationMethod: ["value"],
      extraCosts: this.fb.array([]),
      expiredLotOverrideReason: [""]
    });
    this.supplierOptions = computed(() => this.suppliers().filter((s) => s.isActive).sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({ label: s.name, value: s._id })), ...ngDevMode ? [{ debugName: "supplierOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseOptions = computed(() => this.warehouses().filter((w) => w.isActive).sort((a, b) => a.name.localeCompare(b.name)).map((w) => ({
      label: w.isDefault ? `${w.name} (Default)` : w.name,
      value: w._id
    })), ...ngDevMode ? [{ debugName: "warehouseOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryOptions = computed(() => this.categories().filter((c) => c.isActive).sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({ label: c.name, value: c._id })), ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.enabledLotFields = computed(() => this.lotFields().filter((f) => f.enabled && f.isActive !== false), ...ngDevMode ? [{ debugName: "enabledLotFields" }] : (
      /* istanbul ignore next */
      []
    ));
    this.rowCounts = computed(() => {
      const list = this.rows();
      let ok = 0;
      let warning = 0;
      let error = 0;
      for (const row of list) {
        if (row.status === "error") {
          error++;
        } else if (row.status === "warning") {
          warning++;
        } else {
          ok++;
        }
      }
      return {
        total: list.length,
        ok,
        warning,
        error
      };
    }, ...ngDevMode ? [{ debugName: "rowCounts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasErrors = computed(() => this.rowCounts().error > 0, ...ngDevMode ? [{ debugName: "hasErrors" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasExpiredWarnings = computed(() => this.rows().some((r) => r.hasExpiredWarning), ...ngDevMode ? [{ debugName: "hasExpiredWarnings" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalQuantity = computed(() => this.rows().reduce((sum, r) => sum + Math.max(0, Number(r.quantity) || 0), 0), ...ngDevMode ? [{ debugName: "totalQuantity" }] : (
      /* istanbul ignore next */
      []
    ));
    this.invoiceTotal = computed(() => this.rows().reduce((sum, r) => {
      const qty = Math.max(0, Number(r.quantity) || 0);
      const price = Math.max(0, Number(r.unitPrice) || 0);
      return sum + qty * price;
    }, 0), ...ngDevMode ? [{ debugName: "invoiceTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.extraCostTotal = computed(() => {
      this.summaryTick();
      const arr = this.receiptForm.controls.extraCosts;
      return arr.controls.reduce((sum, row) => sum + Math.max(0, Number(row.controls["amount"].value) || 0), 0);
    }, ...ngDevMode ? [{ debugName: "extraCostTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.supplierExtraCostTotal = computed(() => {
      this.summaryTick();
      const arr = this.receiptForm.controls.extraCosts;
      return arr.controls.reduce((sum, row) => {
        if (row.controls["extraCostPaidTo"].value === "supplier") {
          return sum + Math.max(0, Number(row.controls["amount"].value) || 0);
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
    this.canConfirm = computed(() => this.rows().length > 0 && !this.hasErrors() && this.setupForm.valid && !this.saving(), ...ngDevMode ? [{ debugName: "canConfirm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.stepProgressLabel = computed(() => {
      switch (this.currentStep()) {
        case 1:
          return "Step 1 of 3: Receipt setup and template";
        case 2:
          return "Step 2 of 3: Upload Excel and fix row errors";
        case 3:
          return "Step 3 of 3: Extra costs and confirm receipt";
      }
    }, ...ngDevMode ? [{ debugName: "stepProgressLabel" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadMasterData();
  }
  loadMasterData() {
    this.loadingMaster.set(true);
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({ pageSize: 500 }),
      warehouses: this.setupService.getWarehouses({ pageSize: 200 }),
      categories: this.categoryService.getAllCategories({ pageSize: 500 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.suppliers.set(res.suppliers.data || []);
        const warehouses = res.warehouses.data || [];
        this.warehouses.set(warehouses);
        this.categories.set(res.categories.data || []);
        const defaultWh = warehouses.find((w) => w.isDefault && w.isActive);
        if (defaultWh && !this.setupForm.controls.warehouse.value) {
          this.setupForm.controls.warehouse.setValue(defaultWh._id);
        }
        this.loadingMaster.set(false);
      },
      error: () => {
        this.loadingMaster.set(false);
        this.uiService.error("Could not load suppliers, warehouses, or categories");
      }
    });
  }
  onCategoryChange(categoryId) {
    this.rows.set([]);
    this.selectedFileName.set("");
    this.lotFields.set([]);
    this.products.set([]);
    if (!categoryId) {
      return;
    }
    forkJoin({
      settings: this.lotFieldSettingService.getByCategory(categoryId),
      products: this.productService.getAllProducts({
        category: categoryId,
        isActive: true,
        pageSize: 500
      })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.lotFields.set(res.settings.data?.fields || []);
        this.products.set(res.products.data || []);
      },
      error: () => {
        this.uiService.error("Could not load lot fields for this category");
      }
    });
  }
  downloadTemplate() {
    const categoryId = this.setupForm.controls.categoryId.value;
    if (!categoryId) {
      this.step1Submitted.set(true);
      this.uiService.error("Choose a category first to download its template");
      return;
    }
    this.downloadingTemplate.set(true);
    this.bulkLotUploadService.downloadTemplate(categoryId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.downloadingTemplate.set(false);
        const blob = response.body;
        if (!blob) {
          this.uiService.error("Empty template file received");
          return;
        }
        const disposition = response.headers.get("Content-Disposition") || "";
        const match = /filename="?([^"]+)"?/i.exec(disposition);
        const filename = match?.[1] || `lot-template-${categoryId}.xlsx`;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.downloadingTemplate.set(false);
        this.uiService.error(err?.error?.message || "Could not download Excel template");
      }
    });
  }
  goToStep(step) {
    if (step > 1) {
      this.step1Submitted.set(true);
      this.setupForm.markAllAsTouched();
      if (this.setupForm.invalid) {
        this.uiService.error("Please select supplier, invoice number, warehouse, and category first");
        return;
      }
    }
    if (step === 3 && this.rows().length === 0) {
      this.uiService.error("Upload an Excel file in Step 2 before continuing");
      return;
    }
    this.currentStep.set(step);
  }
  onFileSelected(event) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = "";
    if (!file) {
      return;
    }
    const categoryId = this.setupForm.controls.categoryId.value;
    const warehouseId = this.setupForm.controls.warehouse.value || void 0;
    if (!categoryId) {
      this.uiService.error("Select a category in Step 1 first");
      return;
    }
    this.selectedFileName.set(file.name);
    this.uploadingPreview.set(true);
    this.bulkLotUploadService.previewUpload(file, categoryId, warehouseId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.uploadingPreview.set(false);
        const previewRows = res.data?.rows || [];
        const editableRows = previewRows.map((r) => this.toEditableRow(r));
        this.rows.set(this.validateAllRows(editableRows));
        const uniqueProductIds = Array.from(new Set(editableRows.map((r) => r.productId).filter((id) => Boolean(id))));
        for (const pid of uniqueProductIds) {
          this.ensureVariantsLoaded(pid);
        }
        if (previewRows.length === 0) {
          this.uiService.error("The uploaded Excel file has no data rows");
        }
      },
      error: (err) => {
        this.uploadingPreview.set(false);
        this.uiService.error(err?.error?.message || "Could not read the uploaded Excel file");
      }
    });
  }
  toEditableRow(r) {
    const messages = r.messages || [];
    const hasExpiredWarning = messages.some((m) => m.toLowerCase().includes("expiry date"));
    const hasExistingLotWarning = Boolean(r.confirmAddToExistingLot) || messages.some((m) => m.toLowerCase().includes("already exists"));
    const backendWarnings = messages.filter((m) => m.toLowerCase().includes("expiry date") || m.toLowerCase().includes("already exists"));
    return __spreadProps(__spreadValues({}, r), {
      lotFields: __spreadValues({}, r.lotFields || {}),
      sizeValues: __spreadValues({}, r.sizeValues || {}),
      localId: this.nextLocalId++,
      backendWarnings,
      originalLotNumber: r.lotNumber || "",
      hasExpiredWarning,
      hasExistingLotWarning,
      allowExpired: hasExpiredWarning ? true : void 0
    });
  }
  ensureVariantsLoaded(productId) {
    const current = this.variantsByProduct();
    if (current[productId]) {
      return;
    }
    this.productService.getVariantsByProduct(productId, { pageSize: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.variantsByProduct.update((map) => __spreadProps(__spreadValues({}, map), {
          [productId]: res.data || []
        }));
      }
    });
  }
  onProductCodeChange(localId, value) {
    const trimmed = value.trim();
    const matched = this.products().find((p) => p.code?.toLowerCase() === trimmed.toLowerCase());
    this.updateRow(localId, (row) => {
      const next = __spreadProps(__spreadValues({}, row), {
        productCode: value
      });
      if (matched) {
        next.productId = matched._id;
        next.productName = matched.name;
        this.ensureVariantsLoaded(matched._id);
      } else if (trimmed !== row.productCode.trim()) {
        next.productId = null;
        next.productName = "";
        next.variantId = null;
      }
      return next;
    });
  }
  onVariantChange(localId, variantId) {
    this.updateRow(localId, (row) => {
      const variants = row.productId ? this.variantsByProduct()[row.productId] || [] : [];
      const found = variants.find((v) => v._id === variantId);
      return __spreadProps(__spreadValues({}, row), {
        variantId: variantId || null,
        sizeLabel: found ? found.sizeLabel : row.sizeLabel
      });
    });
  }
  onLotNumberChange(localId, value) {
    this.updateRow(localId, (row) => __spreadProps(__spreadValues({}, row), {
      lotNumber: value
    }));
  }
  onQuantityChange(localId, value) {
    const num = value === "" || value === null ? null : Number(value);
    this.updateRow(localId, (row) => __spreadProps(__spreadValues({}, row), {
      quantity: num
    }));
  }
  onUnitPriceChange(localId, value) {
    const num = value === "" || value === null ? null : Number(value);
    this.updateRow(localId, (row) => __spreadProps(__spreadValues({}, row), {
      unitPrice: num
    }));
  }
  onLotFieldChange(localId, key, value) {
    this.updateRow(localId, (row) => __spreadProps(__spreadValues({}, row), {
      lotFields: __spreadProps(__spreadValues({}, row.lotFields), {
        [key]: value
      })
    }));
  }
  onConfirmExistingChange(localId, checked) {
    this.updateRow(localId, (row) => __spreadProps(__spreadValues({}, row), {
      confirmAddToExistingLot: checked
    }));
  }
  removeRow(localId) {
    const filtered = this.rows().filter((r) => r.localId !== localId);
    this.rows.set(this.validateAllRows(filtered));
  }
  clearUpload() {
    this.rows.set([]);
    this.selectedFileName.set("");
  }
  updateRow(localId, updater) {
    const updated = this.rows().map((r) => r.localId === localId ? updater(r) : r);
    this.rows.set(this.validateAllRows(updated));
  }
  validateAllRows(list) {
    const seenLots = /* @__PURE__ */ new Map();
    const activeLotFields = this.enabledLotFields();
    const today = this.todayIso();
    return list.map((row, idx) => {
      const errors = [];
      const warnings = [];
      const rowNum = row.rowNumber || idx + 1;
      if (!row.productId) {
        errors.push(row.productCode.trim() ? `Product "${row.productCode.trim()}" not found in this category` : "Product code is required");
      }
      const lotKey = row.lotNumber.trim();
      if (!lotKey) {
        errors.push("Lot number is required");
      } else {
        const compositeKey = `${row.productId || ""}::${row.variantId || ""}::${lotKey}`;
        const firstSeen = seenLots.get(compositeKey);
        if (firstSeen !== void 0) {
          errors.push(`Duplicate lot number "${lotKey}" in file (first seen at row ${firstSeen})`);
        } else {
          seenLots.set(compositeKey, rowNum);
        }
      }
      const qty = Number(row.quantity);
      if (row.quantity === null || row.quantity === void 0 || !Number.isInteger(qty) || qty < 1) {
        errors.push("Quantity must be a whole number of 1 or more");
      }
      const price = Number(row.unitPrice);
      if (row.unitPrice === null || row.unitPrice === void 0 || !Number.isInteger(price) || price < 0) {
        errors.push("Unit price must be a whole number of 0 or more");
      }
      for (const field of activeLotFields) {
        const val = row.lotFields?.[field.key];
        const isEmpty = val === void 0 || val === null || String(val).trim() === "";
        if (field.required && isEmpty) {
          errors.push(`${field.label} is required`);
        }
        if (field.key === "expiryDate" && !isEmpty && String(val) < today) {
          warnings.push(`Expiry date ${String(val)} is in the past (Owner override required on confirm)`);
        }
      }
      if (row.hasExistingLotWarning && lotKey === row.originalLotNumber.trim()) {
        const existingMsg = row.backendWarnings.find((m) => m.toLowerCase().includes("already exists"));
        if (existingMsg && !warnings.includes(existingMsg)) {
          warnings.push(existingMsg);
        }
      }
      const hasExpiredWarning = warnings.some((m) => m.toLowerCase().includes("expiry date"));
      let status = "ok";
      if (errors.length > 0) {
        status = "error";
      } else if (warnings.length > 0) {
        status = "warning";
      }
      return __spreadProps(__spreadValues({}, row), {
        hasExpiredWarning,
        allowExpired: hasExpiredWarning ? true : void 0,
        status,
        messages: [...errors, ...warnings]
      });
    });
  }
  getRowStatusTone(status) {
    switch (status) {
      case "ok":
        return "positive";
      case "warning":
        return "warning";
      case "error":
        return "danger";
    }
  }
  getRowStatusLabel(status) {
    switch (status) {
      case "ok":
        return "Ready";
      case "warning":
        return "Warning";
      case "error":
        return "Error";
    }
  }
  getVariantOptions(productId) {
    if (!productId) {
      return [];
    }
    const list = this.variantsByProduct()[productId] || [];
    return list.map((v) => ({ label: v.sizeLabel, value: v._id }));
  }
  getLotFieldValue(row, key) {
    const val = row.lotFields?.[key];
    if (val === void 0 || val === null) {
      return "";
    }
    return String(val);
  }
  getLotFieldBoolValue(row, key) {
    return Boolean(row.lotFields?.[key]);
  }
  onAttachmentsChange(items) {
    this.uploadedAttachments.set(items);
  }
  bumpSummary() {
    this.summaryTick.update((v) => v + 1);
  }
  setupFieldError(name) {
    const ctrl = this.setupForm.controls[name];
    if (!ctrl || !ctrl.errors || !ctrl.touched && !this.step1Submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    return "Invalid value";
  }
  confirmReceipt() {
    this.step1Submitted.set(true);
    this.step3Submitted.set(true);
    this.setupForm.markAllAsTouched();
    this.receiptForm.markAllAsTouched();
    if (this.setupForm.invalid || this.receiptForm.invalid) {
      this.uiService.error("Please fix the highlighted fields");
      return;
    }
    if (this.rows().length === 0) {
      this.uiService.error("Upload at least one lot row before confirming");
      return;
    }
    if (this.hasErrors()) {
      this.uiService.error("Fix all row errors in Step 2 before confirming");
      return;
    }
    const setupRaw = this.setupForm.getRawValue();
    const receiptRaw = this.receiptForm.getRawValue();
    const extraCostsArray = this.receiptForm.controls.extraCosts;
    const confirmRows = this.rows().map((r) => ({
      rowNumber: r.rowNumber,
      status: r.status,
      product: r.productId,
      variant: r.variantId || null,
      lotNumber: r.lotNumber.trim(),
      lotFields: this.cleanLotFields(r.lotFields || {}),
      quantity: Math.round(Number(r.quantity) || 0),
      unitPrice: Math.round(Number(r.unitPrice) || 0),
      confirmAddToExistingLot: r.confirmAddToExistingLot || void 0,
      allowExpired: r.hasExpiredWarning ? true : void 0,
      expiredOverrideReason: r.hasExpiredWarning ? String(receiptRaw.expiredLotOverrideReason || "").trim() || void 0 : void 0
    }));
    const payload = {
      date: setupRaw.date || void 0,
      supplier: setupRaw.supplier,
      supplierInvoiceNo: String(setupRaw.supplierInvoiceNo || "").trim(),
      invoiceAttachments: this.uploadedAttachments().map((a) => a._id),
      warehouse: setupRaw.warehouse,
      rows: confirmRows,
      extraCosts: buildExtraCostsPayload(extraCostsArray),
      allocationMethod: receiptRaw.allocationMethod || "value",
      note: String(setupRaw.note || "").trim() || void 0,
      allowExpiredLots: this.hasExpiredWarnings() ? true : void 0,
      expiredLotOverrideReason: this.hasExpiredWarnings() ? String(receiptRaw.expiredLotOverrideReason || "").trim() || void 0 : void 0
    };
    this.saving.set(true);
    this.bulkLotUploadService.confirmUpload(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || "Purchase receipt created from bulk upload");
          const id = res.data?._id;
          if (id) {
            void this.router.navigate(["/purchase/receipts", id]);
          } else {
            void this.router.navigate(["/purchase/receipts"]);
          }
        } else {
          this.uiService.error(res.message || "Could not confirm bulk lot upload");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to create purchase receipt. Please check your rows and try again.");
      }
    });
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
  goBack() {
    void this.router.navigate(["/purchase/receipts"]);
  }
  todayIso() {
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
  static {
    this.\u0275fac = function BulkUploadComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BulkUploadComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BulkUploadComponent, selectors: [["app-bulk-upload"]], decls: 24, vars: 14, consts: [[1, "bu-page"], ["title", "Bulk lot upload", 3, "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["aria-label", "Bulk upload progress", 1, "bu-stepper"], ["type", "button", 1, "bu-step", 3, "click"], [1, "bu-step__num"], [1, "bu-step__label"], [1, "bu-card"], [1, "bu-muted"], [1, "bu-card", 3, "formGroup"], [1, "bu-card__header"], [1, "bu-card__title"], [1, "bu-card__subtitle"], ["variant", "secondary", 3, "clicked", "loading"], [1, "bu-grid"], ["label", "Receipt date", "formControlName", "date", 3, "required", "error"], ["label", "Supplier", "placeholder", "Select supplier", "formControlName", "supplier", 3, "options", "required", "error"], ["label", "Supplier invoice no.", "type", "text", "placeholder", "e.g. INV-2026-041", "formControlName", "supplierInvoiceNo", 3, "required", "error"], ["label", "Warehouse", "placeholder", "Select warehouse", "formControlName", "warehouse", 3, "options", "required", "error"], ["label", "Category (for template columns)", "placeholder", "Select category", "formControlName", "categoryId", 3, "valueChange", "options", "required", "error"], ["label", "Note", "type", "text", "placeholder", "Optional note", "formControlName", "note"], [1, "bu-attachments"], ["label", "Supplier invoice photo or PDF (optional)", "hint", "Attach scanned supplier invoice if available", "linkedModule", "purchaseReceipts", 3, "attachmentsChange", "multiple", "existingAttachments"], [1, "bu-actions"], ["variant", "primary", 3, "clicked"], [1, "bu-upload-controls"], [1, "bu-file-btn"], ["type", "file", "accept", ".xlsx,.xls", 3, "change"], ["variant", "ghost", "size", "sm"], [1, "bu-file-info"], ["title", "No file uploaded yet", "description", "Download the template in Step 1, fill in your lots, and choose the .xlsx file above."], ["variant", "primary", 3, "clicked", "disabled"], ["variant", "ghost", "size", "sm", 3, "clicked"], [1, "bu-status-strip"], [1, "bu-status-strip__item"], [1, "bu-status-strip__label"], [1, "bu-status-strip__value", "num"], [1, "bu-status-strip__value", "bu-status-strip__value--ok", "num"], [1, "bu-status-strip__value", "bu-status-strip__value--warn", "num"], [1, "bu-status-strip__value", "bu-status-strip__value--err", "num"], [1, "bu-table-wrap"], [1, "bu-table"], [1, "num"], [3, "bu-row--error"], [1, "bu-mobile-list"], [1, "bu-mobile-card", 3, "bu-mobile-card--error"], [1, "bu-req"], [3, "tone"], ["type", "text", "aria-label", "Product code", 1, "bu-cell-input", "bu-cell-input--sm", 3, "ngModelChange", "ngModel"], [1, "bu-product-name"], ["aria-label", "Size", 1, "bu-cell-input", "bu-cell-input--sm", 3, "ngModel"], ["type", "text", "aria-label", "Lot number", 1, "bu-cell-input", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", "step", "1", "aria-label", "Quantity", 1, "bu-cell-input", "bu-cell-input--num", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "1", "aria-label", "Unit price", 1, "bu-cell-input", "bu-cell-input--num", 3, "ngModelChange", "ngModel"], [1, "bu-msg-cell"], [1, "bu-msg-list"], [1, "bu-inline-check"], ["variant", "ghost", "size", "sm", "title", "Remove row", 3, "clicked"], ["aria-label", "Size", 1, "bu-cell-input", "bu-cell-input--sm", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], ["type", "date", 1, "bu-cell-input", 3, "ngModel"], ["type", "number", 1, "bu-cell-input", "bu-cell-input--num", 3, "ngModel"], ["type", "checkbox", 3, "ngModel"], [1, "bu-cell-input", 3, "ngModel"], ["type", "text", 1, "bu-cell-input", 3, "ngModel"], ["type", "date", 1, "bu-cell-input", 3, "ngModelChange", "ngModel"], ["type", "number", 1, "bu-cell-input", "bu-cell-input--num", 3, "ngModelChange", "ngModel"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "bu-cell-input", 3, "ngModelChange", "ngModel"], ["type", "text", 1, "bu-cell-input", 3, "ngModelChange", "ngModel"], [3, "bu-msg--err", "bu-msg--warn"], [1, "bu-mobile-card"], [1, "bu-mobile-card__top"], [1, "bu-mobile-card__title"], [1, "bu-mobile-grid"], [1, "bu-mobile-field"], ["type", "number", "min", "1", "step", "1", 1, "bu-cell-input", "bu-cell-input--num", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "1", 1, "bu-cell-input", "bu-cell-input--num", 3, "ngModelChange", "ngModel"], [3, "changed", "parentForm", "submitted"], [1, "bu-summary"], [1, "bu-summary__item"], [1, "bu-summary__label"], [1, "bu-summary__value", "num"], [1, "bu-error-banner"], ["variant", "primary", 3, "clicked", "disabled", "loading"], ["label", "Expired lot override reason (Owner)", "type", "text", "placeholder", "Reason for receiving past-expiry lots", "formControlName", "expiredLotOverrideReason"]], template: function BulkUploadComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function BulkUploadComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back to receipts");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(6, "nav", 4)(7, "button", 5);
        \u0275\u0275listener("click", function BulkUploadComponent_Template_button_click_7_listener() {
          return ctx.goToStep(1);
        });
        \u0275\u0275elementStart(8, "span", 6);
        \u0275\u0275text(9, "1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "span", 7);
        \u0275\u0275text(11, "Setup & template");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "button", 5);
        \u0275\u0275listener("click", function BulkUploadComponent_Template_button_click_12_listener() {
          return ctx.goToStep(2);
        });
        \u0275\u0275elementStart(13, "span", 6);
        \u0275\u0275text(14, "2");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 7);
        \u0275\u0275text(16, "Upload & fix rows");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "button", 5);
        \u0275\u0275listener("click", function BulkUploadComponent_Template_button_click_17_listener() {
          return ctx.goToStep(3);
        });
        \u0275\u0275elementStart(18, "span", 6);
        \u0275\u0275text(19, "3");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "span", 7);
        \u0275\u0275text(21, "Extra costs & confirm");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(22, BulkUploadComponent_Conditional_22_Template, 3, 0, "section", 8)(23, BulkUploadComponent_Conditional_23_Template, 3, 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("subtitle", ctx.stepProgressLabel());
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(4);
        \u0275\u0275classProp("bu-step--active", ctx.currentStep() === 1)("bu-step--done", ctx.currentStep() > 1);
        \u0275\u0275advance(5);
        \u0275\u0275classProp("bu-step--active", ctx.currentStep() === 2)("bu-step--done", ctx.currentStep() > 2 && !ctx.hasErrors());
        \u0275\u0275advance(5);
        \u0275\u0275classProp("bu-step--active", ctx.currentStep() === 3);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.loadingMaster() ? 22 : 23);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NumberValueAccessor,
      CheckboxControlValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      MinValidator,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      FileUploadComponent,
      EmptyStateComponent,
      ExtraCostEditorComponent,
      TakaPipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.bu-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.bu-stepper[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.bu-step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  color: var(--color-muted);\n  cursor: pointer;\n  text-align: left;\n  min-height: 44px;\n}\n.bu-step--active[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  color: var(--color-ink);\n  font-weight: 600;\n}\n.bu-step--done[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.bu-step__num[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  font-weight: 600;\n  flex-shrink: 0;\n}\n.bu-step--active[_ngcontent-%COMP%]   .bu-step__num[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n  border-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.bu-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.bu-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.bu-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.bu-card__subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.bu-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.bu-attachments[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.bu-upload-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.bu-file-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: 0 var(--space-3);\n  min-height: 36px;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-accent);\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.bu-file-btn[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  display: none;\n}\n.bu-file-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-accent-hover);\n}\n.bu-file-info[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.bu-status-strip[_ngcontent-%COMP%], \n.bu-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-bg);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.bu-summary[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n}\n.bu-status-strip__item[_ngcontent-%COMP%], \n.bu-summary__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.bu-status-strip__label[_ngcontent-%COMP%], \n.bu-summary__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.bu-status-strip__value[_ngcontent-%COMP%], \n.bu-summary__value[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.bu-status-strip__value--ok[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.bu-status-strip__value--warn[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n}\n.bu-status-strip__value--err[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.bu-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.bu-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.bu-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.bu-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-2);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n  white-space: nowrap;\n}\n.bu-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: var(--color-bg);\n  font-weight: 600;\n  color: var(--color-ink);\n  position: sticky;\n  top: 0;\n}\n.bu-table[_ngcontent-%COMP%]   th.num[_ngcontent-%COMP%], \n.bu-table[_ngcontent-%COMP%]   td.num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.bu-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-bg);\n}\n.bu-row--error[_ngcontent-%COMP%] {\n  background-color: rgba(176, 58, 46, 0.04);\n}\n.bu-req[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.bu-cell-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 110px;\n  min-height: 32px;\n  padding: 4px var(--space-2);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n}\n.bu-cell-input--sm[_ngcontent-%COMP%] {\n  min-width: 90px;\n}\n.bu-cell-input--num[_ngcontent-%COMP%] {\n  min-width: 78px;\n  text-align: right;\n}\n.bu-cell-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.bu-product-name[_ngcontent-%COMP%] {\n  display: inline-block;\n  max-width: 180px;\n  white-space: normal;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.bu-msg-cell[_ngcontent-%COMP%] {\n  min-width: 220px;\n  white-space: normal !important;\n}\n.bu-msg-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 16px;\n  font-size: 12px;\n}\n.bu-msg--err[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.bu-msg--warn[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n}\n.bu-inline-check[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  margin-top: var(--space-1);\n  font-size: 12px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.bu-mobile-list[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.bu-mobile-card[_ngcontent-%COMP%] {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  background-color: var(--color-surface);\n}\n.bu-mobile-card--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.bu-mobile-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.bu-mobile-card__title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-weight: 600;\n}\n.bu-mobile-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-2);\n}\n.bu-mobile-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.bu-error-banner[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n  background-color: rgba(176, 58, 46, 0.05);\n  font-size: 13px;\n}\n.bu-muted[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n.bu-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n@media (max-width: 960px) {\n  .bu-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .bu-table-wrap[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .bu-mobile-list[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n@media (max-width: 640px) {\n  .bu-stepper[_ngcontent-%COMP%], \n   .bu-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=bulk-upload.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BulkUploadComponent, [{
    type: Component,
    args: [{ selector: "app-bulk-upload", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      FileUploadComponent,
      EmptyStateComponent,
      ExtraCostEditorComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="bu-page">
  <app-page-header
    title="Bulk lot upload"
    [subtitle]="stepProgressLabel()"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
      <span>Back to receipts</span>
    </app-button>
  </app-page-header>

  <nav class="bu-stepper" aria-label="Bulk upload progress">
    <button
      type="button"
      class="bu-step"
      [class.bu-step--active]="currentStep() === 1"
      [class.bu-step--done]="currentStep() > 1"
      (click)="goToStep(1)"
    >
      <span class="bu-step__num">1</span>
      <span class="bu-step__label">Setup &amp; template</span>
    </button>

    <button
      type="button"
      class="bu-step"
      [class.bu-step--active]="currentStep() === 2"
      [class.bu-step--done]="currentStep() > 2 && !hasErrors()"
      (click)="goToStep(2)"
    >
      <span class="bu-step__num">2</span>
      <span class="bu-step__label">Upload &amp; fix rows</span>
    </button>

    <button
      type="button"
      class="bu-step"
      [class.bu-step--active]="currentStep() === 3"
      (click)="goToStep(3)"
    >
      <span class="bu-step__num">3</span>
      <span class="bu-step__label">Extra costs &amp; confirm</span>
    </button>
  </nav>

  @if (loadingMaster()) {
    <section class="bu-card">
      <p class="bu-muted">Loading suppliers, warehouses, and categories...</p>
    </section>
  } @else {
    @if (currentStep() === 1) {
      <section class="bu-card" [formGroup]="setupForm">
        <div class="bu-card__header">
          <div>
            <h2 class="bu-card__title">Receipt details &amp; Excel template</h2>
            <p class="bu-card__subtitle">
              Choose the supplier, invoice number, warehouse, and product category, then download the template.
            </p>
          </div>
          <app-button
            variant="secondary"
            [loading]="downloadingTemplate()"
            (clicked)="downloadTemplate()"
          >
            <lucide-icon [img]="DownloadIcon" [size]="16"></lucide-icon>
            <span>Download template</span>
          </app-button>
        </div>

        <div class="bu-grid">
          <app-date-input
            label="Receipt date"
            formControlName="date"
            [required]="true"
            [error]="setupFieldError('date')"
          ></app-date-input>

          <app-select
            label="Supplier"
            placeholder="Select supplier"
            formControlName="supplier"
            [options]="supplierOptions()"
            [required]="true"
            [error]="setupFieldError('supplier')"
          ></app-select>

          <app-input
            label="Supplier invoice no."
            type="text"
            placeholder="e.g. INV-2026-041"
            formControlName="supplierInvoiceNo"
            [required]="true"
            [error]="setupFieldError('supplierInvoiceNo')"
          ></app-input>

          <app-select
            label="Warehouse"
            placeholder="Select warehouse"
            formControlName="warehouse"
            [options]="warehouseOptions()"
            [required]="true"
            [error]="setupFieldError('warehouse')"
          ></app-select>

          <app-select
            label="Category (for template columns)"
            placeholder="Select category"
            formControlName="categoryId"
            [options]="categoryOptions()"
            [required]="true"
            [error]="setupFieldError('categoryId')"
            (valueChange)="onCategoryChange($event)"
          ></app-select>

          <app-input
            label="Note"
            type="text"
            placeholder="Optional note"
            formControlName="note"
          ></app-input>
        </div>

        <div class="bu-attachments">
          <app-file-upload
            label="Supplier invoice photo or PDF (optional)"
            hint="Attach scanned supplier invoice if available"
            [multiple]="true"
            linkedModule="purchaseReceipts"
            [existingAttachments]="uploadedAttachments()"
            (attachmentsChange)="onAttachmentsChange($event)"
          ></app-file-upload>
        </div>

        <div class="bu-actions">
          <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>
          <app-button variant="primary" (clicked)="goToStep(2)">
            <span>Next: Upload file</span>
            <lucide-icon [img]="ArrowRightIcon" [size]="16"></lucide-icon>
          </app-button>
        </div>
      </section>
    }

    @if (currentStep() === 2) {
      <section class="bu-card">
        <div class="bu-card__header">
          <div>
            <h2 class="bu-card__title">Upload filled Excel file</h2>
            <p class="bu-card__subtitle">
              Upload your filled .xlsx file. Edit any cell below to fix errors or duplicate lot numbers.
            </p>
          </div>
          <div class="bu-upload-controls">
            <label class="bu-file-btn">
              <input
                type="file"
                accept=".xlsx,.xls"
                (change)="onFileSelected($event)"
              />
              <lucide-icon [img]="UploadIcon" [size]="15"></lucide-icon>
              <span>{{ rows().length > 0 ? 'Upload another file' : 'Choose Excel file' }}</span>
            </label>
            @if (rows().length > 0) {
              <app-button variant="ghost" size="sm" (clicked)="clearUpload()">
                Clear
              </app-button>
            }
          </div>
        </div>

        @if (selectedFileName()) {
          <div class="bu-file-info">
            <lucide-icon [img]="FileSpreadsheetIcon" [size]="16"></lucide-icon>
            <span>{{ selectedFileName() }}</span>
          </div>
        }

        @if (uploadingPreview()) {
          <p class="bu-muted">Reading Excel rows and checking lots...</p>
        } @else if (rows().length === 0) {
          <app-empty-state
            title="No file uploaded yet"
            description="Download the template in Step 1, fill in your lots, and choose the .xlsx file above."
          ></app-empty-state>
        } @else {
          <div class="bu-status-strip">
            <div class="bu-status-strip__item">
              <span class="bu-status-strip__label">Total rows</span>
              <span class="bu-status-strip__value num">{{ rowCounts().total }}</span>
            </div>
            <div class="bu-status-strip__item">
              <span class="bu-status-strip__label">Ready</span>
              <span class="bu-status-strip__value bu-status-strip__value--ok num">
                {{ rowCounts().ok }}
              </span>
            </div>
            <div class="bu-status-strip__item">
              <span class="bu-status-strip__label">Warnings</span>
              <span class="bu-status-strip__value bu-status-strip__value--warn num">
                {{ rowCounts().warning }}
              </span>
            </div>
            <div class="bu-status-strip__item">
              <span class="bu-status-strip__label">Errors</span>
              <span class="bu-status-strip__value bu-status-strip__value--err num">
                {{ rowCounts().error }}
              </span>
            </div>
          </div>

          <!-- Desktop editable table -->
          <div class="bu-table-wrap">
            <table class="bu-table">
              <thead>
                <tr>
                  <th class="num">#</th>
                  <th>Status</th>
                  <th>Product code</th>
                  <th>Product</th>
                  <th>Size</th>
                  <th>Lot no.</th>
                  <th class="num">Qty</th>
                  <th class="num">Unit price</th>
                  @for (field of enabledLotFields(); track field.key) {
                    <th>
                      {{ field.label }}
                      @if (field.required) {
                        <span class="bu-req">*</span>
                      }
                    </th>
                  }
                  <th>Messages</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                @for (row of rows(); track row.localId; let i = $index) {
                  <tr [class.bu-row--error]="row.status === 'error'">
                    <td class="num">{{ row.rowNumber || i + 1 }}</td>
                    <td>
                      <app-badge [tone]="getRowStatusTone(row.status)">
                        {{ getRowStatusLabel(row.status) }}
                      </app-badge>
                    </td>
                    <td>
                      <input
                        type="text"
                        class="bu-cell-input bu-cell-input--sm"
                        [ngModel]="row.productCode"
                        (ngModelChange)="onProductCodeChange(row.localId, $event)"
                        aria-label="Product code"
                      />
                    </td>
                    <td>
                      <span class="bu-product-name">
                        {{ row.productName || '\u2014' }}
                      </span>
                    </td>
                    <td>
                      @if (getVariantOptions(row.productId).length > 0) {
                        <select
                          class="bu-cell-input bu-cell-input--sm"
                          [ngModel]="row.variantId || ''"
                          (ngModelChange)="onVariantChange(row.localId, $event)"
                          aria-label="Size"
                        >
                          <option value="">Select size</option>
                          @for (opt of getVariantOptions(row.productId); track opt.value) {
                            <option [value]="opt.value">{{ opt.label }}</option>
                          }
                        </select>
                      } @else {
                        <span>{{ row.sizeLabel || '\u2014' }}</span>
                      }
                    </td>
                    <td>
                      <input
                        type="text"
                        class="bu-cell-input"
                        [ngModel]="row.lotNumber"
                        (ngModelChange)="onLotNumberChange(row.localId, $event)"
                        aria-label="Lot number"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        class="bu-cell-input bu-cell-input--num"
                        [ngModel]="row.quantity"
                        (ngModelChange)="onQuantityChange(row.localId, $event)"
                        aria-label="Quantity"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        class="bu-cell-input bu-cell-input--num"
                        [ngModel]="row.unitPrice"
                        (ngModelChange)="onUnitPriceChange(row.localId, $event)"
                        aria-label="Unit price"
                      />
                    </td>
                    @for (field of enabledLotFields(); track field.key) {
                      <td>
                        @if (field.type === 'date') {
                          <input
                            type="date"
                            class="bu-cell-input"
                            [ngModel]="getLotFieldValue(row, field.key)"
                            (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                            [attr.aria-label]="field.label"
                          />
                        } @else if (field.type === 'number') {
                          <input
                            type="number"
                            class="bu-cell-input bu-cell-input--num"
                            [ngModel]="getLotFieldValue(row, field.key)"
                            (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                            [attr.aria-label]="field.label"
                          />
                        } @else if (field.type === 'boolean') {
                          <input
                            type="checkbox"
                            [ngModel]="getLotFieldBoolValue(row, field.key)"
                            (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                            [attr.aria-label]="field.label"
                          />
                        } @else if (field.type === 'list') {
                          <select
                            class="bu-cell-input"
                            [ngModel]="getLotFieldValue(row, field.key)"
                            (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                            [attr.aria-label]="field.label"
                          >
                            <option value="">Select</option>
                            @for (opt of field.options; track opt) {
                              <option [value]="opt">{{ opt }}</option>
                            }
                          </select>
                        } @else {
                          <input
                            type="text"
                            class="bu-cell-input"
                            [ngModel]="getLotFieldValue(row, field.key)"
                            (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                            [attr.aria-label]="field.label"
                          />
                        }
                      </td>
                    }
                    <td class="bu-msg-cell">
                      @if (row.messages.length === 0) {
                        <span class="bu-muted">OK</span>
                      } @else {
                        <ul class="bu-msg-list">
                          @for (msg of row.messages; track msg) {
                            <li
                              [class.bu-msg--err]="row.status === 'error'"
                              [class.bu-msg--warn]="row.status === 'warning'"
                            >
                              {{ msg }}
                            </li>
                          }
                        </ul>
                      }
                      @if (row.hasExistingLotWarning) {
                        <label class="bu-inline-check">
                          <input
                            type="checkbox"
                            [ngModel]="Boolean(row.confirmAddToExistingLot)"
                            (ngModelChange)="onConfirmExistingChange(row.localId, $event)"
                          />
                          <span>Add to existing lot</span>
                        </label>
                      }
                    </td>
                    <td>
                      <app-button
                        variant="ghost"
                        size="sm"
                        title="Remove row"
                        (clicked)="removeRow(row.localId)"
                      >
                        <lucide-icon [img]="Trash2Icon" [size]="15"></lucide-icon>
                      </app-button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <!-- Mobile stacked cards -->
          <div class="bu-mobile-list">
            @for (row of rows(); track row.localId; let i = $index) {
              <div
                class="bu-mobile-card"
                [class.bu-mobile-card--error]="row.status === 'error'"
              >
                <div class="bu-mobile-card__top">
                  <div class="bu-mobile-card__title">
                    <span class="num">Row {{ row.rowNumber || i + 1 }}</span>
                    <app-badge [tone]="getRowStatusTone(row.status)">
                      {{ getRowStatusLabel(row.status) }}
                    </app-badge>
                  </div>
                  <app-button
                    variant="ghost"
                    size="sm"
                    (clicked)="removeRow(row.localId)"
                  >
                    <lucide-icon [img]="Trash2Icon" [size]="15"></lucide-icon>
                  </app-button>
                </div>

                @if (row.messages.length > 0) {
                  <ul class="bu-msg-list">
                    @for (msg of row.messages; track msg) {
                      <li
                        [class.bu-msg--err]="row.status === 'error'"
                        [class.bu-msg--warn]="row.status === 'warning'"
                      >
                        {{ msg }}
                      </li>
                    }
                  </ul>
                }

                <div class="bu-mobile-grid">
                  <label class="bu-mobile-field">
                    <span>Product code</span>
                    <input
                      type="text"
                      class="bu-cell-input"
                      [ngModel]="row.productCode"
                      (ngModelChange)="onProductCodeChange(row.localId, $event)"
                    />
                  </label>

                  <div class="bu-mobile-field">
                    <span>Product</span>
                    <span class="bu-product-name">{{ row.productName || '\u2014' }}</span>
                  </div>

                  <label class="bu-mobile-field">
                    <span>Lot number</span>
                    <input
                      type="text"
                      class="bu-cell-input"
                      [ngModel]="row.lotNumber"
                      (ngModelChange)="onLotNumberChange(row.localId, $event)"
                    />
                  </label>

                  <label class="bu-mobile-field">
                    <span>Quantity</span>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      class="bu-cell-input bu-cell-input--num"
                      [ngModel]="row.quantity"
                      (ngModelChange)="onQuantityChange(row.localId, $event)"
                    />
                  </label>

                  <label class="bu-mobile-field">
                    <span>Unit price</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      class="bu-cell-input bu-cell-input--num"
                      [ngModel]="row.unitPrice"
                      (ngModelChange)="onUnitPriceChange(row.localId, $event)"
                    />
                  </label>

                  @for (field of enabledLotFields(); track field.key) {
                    <label class="bu-mobile-field">
                      <span>{{ field.label }}</span>
                      @if (field.type === 'date') {
                        <input
                          type="date"
                          class="bu-cell-input"
                          [ngModel]="getLotFieldValue(row, field.key)"
                          (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                        />
                      } @else if (field.type === 'number') {
                        <input
                          type="number"
                          class="bu-cell-input bu-cell-input--num"
                          [ngModel]="getLotFieldValue(row, field.key)"
                          (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                        />
                      } @else if (field.type === 'boolean') {
                        <input
                          type="checkbox"
                          [ngModel]="getLotFieldBoolValue(row, field.key)"
                          (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                        />
                      } @else if (field.type === 'list') {
                        <select
                          class="bu-cell-input"
                          [ngModel]="getLotFieldValue(row, field.key)"
                          (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                        >
                          <option value="">Select</option>
                          @for (opt of field.options; track opt) {
                            <option [value]="opt">{{ opt }}</option>
                          }
                        </select>
                      } @else {
                        <input
                          type="text"
                          class="bu-cell-input"
                          [ngModel]="getLotFieldValue(row, field.key)"
                          (ngModelChange)="onLotFieldChange(row.localId, field.key, $event)"
                        />
                      }
                    </label>
                  }
                </div>

                @if (row.hasExistingLotWarning) {
                  <label class="bu-inline-check">
                    <input
                      type="checkbox"
                      [ngModel]="Boolean(row.confirmAddToExistingLot)"
                      (ngModelChange)="onConfirmExistingChange(row.localId, $event)"
                    />
                    <span>Add to existing lot</span>
                  </label>
                }
              </div>
            }
          </div>
        }

        <div class="bu-actions">
          <app-button variant="secondary" (clicked)="goToStep(1)">
            <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
            <span>Back</span>
          </app-button>
          <app-button
            variant="primary"
            [disabled]="rows().length === 0"
            (clicked)="goToStep(3)"
          >
            <span>Next: Extra costs</span>
            <lucide-icon [img]="ArrowRightIcon" [size]="16"></lucide-icon>
          </app-button>
        </div>
      </section>
    }

    @if (currentStep() === 3) {
      <app-extra-cost-editor
        [parentForm]="receiptForm"
        [submitted]="step3Submitted()"
        (changed)="bumpSummary()"
      ></app-extra-cost-editor>

      @if (hasExpiredWarnings()) {
        <section class="bu-card" [formGroup]="receiptForm">
          <app-input
            label="Expired lot override reason (Owner)"
            type="text"
            placeholder="Reason for receiving past-expiry lots"
            formControlName="expiredLotOverrideReason"
          ></app-input>
        </section>
      }

      <section class="bu-summary">
        <div class="bu-summary__item">
          <span class="bu-summary__label">Lot lines</span>
          <span class="bu-summary__value num">{{ rows().length }}</span>
        </div>
        <div class="bu-summary__item">
          <span class="bu-summary__label">Total quantity</span>
          <span class="bu-summary__value num">{{ totalQuantity() }}</span>
        </div>
        @if (canSeeCost()) {
          <div class="bu-summary__item">
            <span class="bu-summary__label">Invoice total</span>
            <span class="bu-summary__value num">{{ invoiceTotal() | taka }}</span>
          </div>
          <div class="bu-summary__item">
            <span class="bu-summary__label">Extra costs</span>
            <span class="bu-summary__value num">{{ extraCostTotal() | taka }}</span>
          </div>
          <div class="bu-summary__item">
            <span class="bu-summary__label">Payable to supplier</span>
            <span class="bu-summary__value num">{{
              payableToSupplier() | taka
            }}</span>
          </div>
        }
      </section>

      @if (hasErrors()) {
        <p class="bu-error-banner">
          {{ rowCounts().error }} row(s) still have errors. Go back to Step 2 and fix them before confirming.
        </p>
      }

      <div class="bu-actions">
        <app-button variant="secondary" (clicked)="goToStep(2)">
          <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
          <span>Back to rows</span>
        </app-button>
        <app-button
          variant="primary"
          [disabled]="!canConfirm()"
          [loading]="saving()"
          (clicked)="confirmReceipt()"
        >
          <lucide-icon [img]="CheckIcon" [size]="16"></lucide-icon>
          <span>Confirm receipt</span>
        </app-button>
      </div>
    }
  }
</div>
`, styles: ["/* src/app/pages/purchase-receipt/bulk-upload/bulk-upload.component.scss */\n:host {\n  display: block;\n}\n.bu-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.bu-stepper {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.bu-step {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  color: var(--color-muted);\n  cursor: pointer;\n  text-align: left;\n  min-height: 44px;\n}\n.bu-step--active {\n  border-color: var(--color-accent);\n  color: var(--color-ink);\n  font-weight: 600;\n}\n.bu-step--done {\n  color: var(--color-ink);\n}\n.bu-step__num {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  font-weight: 600;\n  flex-shrink: 0;\n}\n.bu-step--active .bu-step__num {\n  background-color: var(--color-accent);\n  border-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.bu-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.bu-card__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.bu-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.bu-card__subtitle {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.bu-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.bu-attachments {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.bu-upload-controls {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.bu-file-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: 0 var(--space-3);\n  min-height: 36px;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-accent);\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.bu-file-btn input[type=file] {\n  display: none;\n}\n.bu-file-btn:hover {\n  background-color: var(--color-accent-hover);\n}\n.bu-file-info {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.bu-status-strip,\n.bu-summary {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-bg);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.bu-summary {\n  background-color: var(--color-surface);\n}\n.bu-status-strip__item,\n.bu-summary__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.bu-status-strip__label,\n.bu-summary__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.bu-status-strip__value,\n.bu-summary__value {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.bu-status-strip__value--ok {\n  color: var(--color-positive);\n}\n.bu-status-strip__value--warn {\n  color: var(--color-warning);\n}\n.bu-status-strip__value--err {\n  color: var(--color-danger);\n}\n.bu-table-wrap {\n  overflow-x: auto;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.bu-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.bu-table th,\n.bu-table td {\n  padding: var(--space-2) var(--space-2);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n  white-space: nowrap;\n}\n.bu-table th {\n  background-color: var(--color-bg);\n  font-weight: 600;\n  color: var(--color-ink);\n  position: sticky;\n  top: 0;\n}\n.bu-table th.num,\n.bu-table td.num {\n  text-align: right;\n}\n.bu-table tbody tr:hover {\n  background-color: var(--color-bg);\n}\n.bu-row--error {\n  background-color: rgba(176, 58, 46, 0.04);\n}\n.bu-req {\n  color: var(--color-danger);\n}\n.bu-cell-input {\n  width: 100%;\n  min-width: 110px;\n  min-height: 32px;\n  padding: 4px var(--space-2);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n}\n.bu-cell-input--sm {\n  min-width: 90px;\n}\n.bu-cell-input--num {\n  min-width: 78px;\n  text-align: right;\n}\n.bu-cell-input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.bu-product-name {\n  display: inline-block;\n  max-width: 180px;\n  white-space: normal;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.bu-msg-cell {\n  min-width: 220px;\n  white-space: normal !important;\n}\n.bu-msg-list {\n  margin: 0;\n  padding-left: 16px;\n  font-size: 12px;\n}\n.bu-msg--err {\n  color: var(--color-danger);\n}\n.bu-msg--warn {\n  color: var(--color-warning);\n}\n.bu-inline-check {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  margin-top: var(--space-1);\n  font-size: 12px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.bu-mobile-list {\n  display: none;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.bu-mobile-card {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  background-color: var(--color-surface);\n}\n.bu-mobile-card--error {\n  border-color: var(--color-danger);\n}\n.bu-mobile-card__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.bu-mobile-card__title {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-weight: 600;\n}\n.bu-mobile-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-2);\n}\n.bu-mobile-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.bu-error-banner {\n  margin: 0;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  color: var(--color-danger);\n  background-color: rgba(176, 58, 46, 0.05);\n  font-size: 13px;\n}\n.bu-muted {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n.bu-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n@media (max-width: 960px) {\n  .bu-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .bu-table-wrap {\n    display: none;\n  }\n  .bu-mobile-list {\n    display: flex;\n  }\n}\n@media (max-width: 640px) {\n  .bu-stepper,\n  .bu-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=bulk-upload.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BulkUploadComponent, { className: "BulkUploadComponent", filePath: "src/app/pages/purchase-receipt/bulk-upload/bulk-upload.component.ts", lineNumber: 106 });
})();
export {
  BulkUploadComponent
};
//# sourceMappingURL=chunk-3VKYHOSZ.js.map
