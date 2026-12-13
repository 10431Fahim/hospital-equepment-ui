import {
  ImportService
} from "./chunk-I6S7ZGOK.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  TechnicianService
} from "./chunk-VTZFBQY4.js";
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
  DateInputComponent,
  DefaultValueAccessor,
  FormsModule,
  InputComponent,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  TabsComponent,
  ɵNgSelectMultipleOption
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  ArrowLeftRight,
  CircleCheck,
  Download,
  FileSpreadsheet,
  LucideAngularComponent,
  LucideAngularModule,
  Trash2,
  Upload
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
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
  __spreadProps,
  __spreadValues,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NNACKLW.js";

// src/app/pages/import/import-wizard/import-wizard.component.ts
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item.item.startRowNumber;
var _forTrack2 = ($index, $item) => $item.rowNumber;
var _forTrack3 = ($index, $item) => $item.item.rowNumber;
function ImportWizardComponent_Conditional_26_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 17)(2, "label", 18);
    \u0275\u0275text(3, " Statement month (optional) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 19);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_26_Conditional_1_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.statementMonth.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 20);
    \u0275\u0275text(6, " Used to disambiguate dates like 05-06-2026 when day and month could be swapped. ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r2.statementMonth());
  }
}
function ImportWizardComponent_Conditional_26_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const file_r5 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(file_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (file_r5.size / 1024).toFixed(1), " KB \u2014 click or drop to replace ");
  }
}
function ImportWizardComponent_Conditional_26_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "Drop an Excel workbook (.xlsx) here");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 22);
    \u0275\u0275text(3, "or click to browse (max 10 MB)");
    \u0275\u0275elementEnd();
  }
}
function ImportWizardComponent_Conditional_26_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.uploadError());
  }
}
function ImportWizardComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9);
    \u0275\u0275conditionalCreate(1, ImportWizardComponent_Conditional_26_Conditional_1_Template, 7, 1, "div", 11);
    \u0275\u0275elementStart(2, "div", 12);
    \u0275\u0275listener("dragover", function ImportWizardComponent_Conditional_26_Template_div_dragover_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDragOver($event));
    })("dragleave", function ImportWizardComponent_Conditional_26_Template_div_dragleave_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDragLeave($event));
    })("drop", function ImportWizardComponent_Conditional_26_Template_div_drop_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDrop($event));
    })("click", function ImportWizardComponent_Conditional_26_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const fileInput_r4 = \u0275\u0275reference(4);
      return \u0275\u0275resetView(fileInput_r4.click());
    });
    \u0275\u0275elementStart(3, "input", 13, 0);
    \u0275\u0275listener("change", function ImportWizardComponent_Conditional_26_Template_input_change_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "lucide-icon", 4);
    \u0275\u0275conditionalCreate(6, ImportWizardComponent_Conditional_26_Conditional_6_Template, 4, 2)(7, ImportWizardComponent_Conditional_26_Conditional_7_Template, 4, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, ImportWizardComponent_Conditional_26_Conditional_8_Template, 2, 1, "p", 14);
    \u0275\u0275elementStart(9, "div", 15)(10, "app-button", 16);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_26_Template_app_button_clicked_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.runPreview());
    });
    \u0275\u0275element(11, "lucide-icon", 4);
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "Preview file");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.importType() === "sales-sheet" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("dropzone--over", ctx_r2.dragOver());
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r2.FileIcon)("size", 28);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r2.selectedFile()) ? 6 : 7, tmp_6_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.uploadError() ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.selectedFile())("loading", ctx_r2.previewLoading());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.UploadIcon)("size", 15);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Skipped: ", ctx_r2.allSkippedRows().length, " ");
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tabs", 30);
    \u0275\u0275listener("tabChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_0_Template_app_tabs_tabChange_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onSelectSheetTab($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("tabs", ctx_r2.sheetTabs())("activeTab", ctx_r2.activeSheetIndex().toString());
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r9 = ctx.$implicit;
    \u0275\u0275property("value", h_r9._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r9.name);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-button", 59);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Conditional_9_Template_app_button_clicked_3_listener() {
      \u0275\u0275restoreView(_r12);
      const entry_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.swapSalesCaseDate(entry_r11.index));
    });
    \u0275\u0275element(4, "lucide-icon", 4);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Doubtful date (", entry_r11.item.dateRaw || ctx_r2.formatDateDisplay(entry_r11.item.date), ") ");
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r2.SwapIcon)("size", 13);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Swap day & month (", ctx_r2.formatDateDisplay(entry_r11.item.suggestedSwapIso), ") ");
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r13 = ctx.$implicit;
    \u0275\u0275property("value", d_r13._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r13.name);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const line_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" (", line_r15.sizeLabel, ") ");
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_21_Conditional_3_Template, 1, 1);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 62)(6, "input", 63);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_21_Template_input_ngModelChange_6_listener($event) {
      const \u0275$index_232_r16 = \u0275\u0275restoreView(_r14).$index;
      const entry_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onSalesLineQtyChange(entry_r11.index, \u0275$index_232_r16, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 64);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_21_Template_input_ngModelChange_9_listener($event) {
      const \u0275$index_232_r16 = \u0275\u0275restoreView(_r14).$index;
      const entry_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onSalesLinePriceChange(entry_r11.index, \u0275$index_232_r16, $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r15 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", line_r15.productName, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(line_r15.sizeLabel ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 Lot ", line_r15.lotNumber || "N/A", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", line_r15.quantity);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", line_r15.unitPrice);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const err_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(err_r17);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const warn_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(warn_r18);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "app-badge", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "div", 49)(8, "input", 50);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Template_input_ngModelChange_8_listener($event) {
      const entry_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onSalesCaseDateChange(entry_r11.index, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Conditional_9_Template, 7, 4, "div", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "input", 52);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Template_input_ngModelChange_11_listener($event) {
      const entry_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onSalesCasePatientChange(entry_r11.index, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td")(13, "select", 53);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Template_select_ngModelChange_13_listener($event) {
      const entry_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onSalesCaseDoctorChange(entry_r11.index, $event));
    });
    \u0275\u0275elementStart(14, "option", 40);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(16, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_17_Template, 2, 2, "option", 41, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "div", 54);
    \u0275\u0275repeaterCreate(20, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_21_Template, 10, 5, "div", 55, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "td")(23, "ul", 56);
    \u0275\u0275repeaterCreate(24, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_25_Template, 2, 1, "li", 57, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275repeaterCreate(26, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_For_27_Template, 2, 1, "li", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "td")(29, "app-button", 59);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Template_app_button_clicked_29_listener() {
      const entry_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.removeSalesCase(entry_r11.index));
    });
    \u0275\u0275element(30, "lucide-icon", 4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("row--error", entry_r11.item.status === "error")("row--warning", entry_r11.item.status === "warning");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r11.item.startRowNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", ctx_r2.statusTone(entry_r11.item.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusLabel(entry_r11.item.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("date-cell--doubtful", !!entry_r11.item.suggestedSwapIso);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.formatDateInput(entry_r11.item.date));
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r11.item.suggestedSwapIso ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r11.item.patientName ?? "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r11.item.doctor ?? "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" -- Select doctor (", entry_r11.item.doctorName || "missing", ") -- ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.doctors());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(entry_r11.item.lines);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(entry_r11.item.errors);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(entry_r11.item.warnings);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r2.TrashIcon)("size", 14);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_ForEmpty_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 65);
    \u0275\u0275text(2, " No cases match the current filter. ");
    \u0275\u0275elementEnd()();
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Conditional_36_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("Row ", s_r19.rowNumber, ": ", s_r19.reason);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 46)(1, "summary");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul");
    \u0275\u0275repeaterCreate(4, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Conditional_36_For_5_Template, 2, 2, "li", null, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sheet_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(' Skipped rows in "', sheet_r20.sheetName, '" (', sheet_r20.skippedRows.length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(sheet_r20.skippedRows);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37)(2, "label", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 39);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onSheetHospitalChange($event));
    });
    \u0275\u0275elementStart(5, "option", 40);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(7, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_8_Template, 2, 2, "option", 41, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "label", 42)(10, "input", 43);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onToggleCreateHospital($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Create hospital if not matched");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 31)(14, "table", 44)(15, "thead")(16, "tr")(17, "th");
    \u0275\u0275text(18, "Row");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th");
    \u0275\u0275text(22, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th");
    \u0275\u0275text(24, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th");
    \u0275\u0275text(26, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th");
    \u0275\u0275text(28, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "th");
    \u0275\u0275text(30, "Messages");
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "tbody");
    \u0275\u0275repeaterCreate(33, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_For_34_Template, 31, 16, "tr", 45, _forTrack1, false, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_ForEmpty_35_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(36, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Conditional_36_Template, 6, 2, "details", 46);
  }
  if (rf & 2) {
    const sheet_r20 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(' Hospital for sheet "', sheet_r20.sheetName, '" ');
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", sheet_r20.hospitalId ?? "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-- Create new hospital (", sheet_r20.sheetName, ") --");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.hospitals());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", sheet_r20.createHospital);
    \u0275\u0275advance(23);
    \u0275\u0275repeater(ctx_r2.filteredSalesCases());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(sheet_r20.skippedRows.length > 0 ? 36 : -1);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_0_Template, 1, 2, "app-tabs", 35);
    \u0275\u0275conditionalCreate(1, ImportWizardComponent_Conditional_27_Conditional_15_Conditional_1_Template, 37, 6);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.salesSheets().length > 1 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r2.activeSalesSheet()) ? 1 : -1, tmp_3_0);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_16_For_19_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r23 = ctx.$implicit;
    \u0275\u0275property("value", p_r23._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r23.name);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_16_For_19_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const err_r24 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(err_r24);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_16_For_19_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const warn_r25 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(warn_r25);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_16_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "app-badge", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "select", 53);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_16_For_19_Template_select_ngModelChange_7_listener($event) {
      const entry_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onBalancePartyTypeChange(entry_r22.index, $event));
    });
    \u0275\u0275elementStart(8, "option", 66);
    \u0275\u0275text(9, "Hospital");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 67);
    \u0275\u0275text(11, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option", 68);
    \u0275\u0275text(13, "Technician");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "option", 69);
    \u0275\u0275text(15, "Supplier");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "td")(17, "select", 53);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_16_For_19_Template_select_ngModelChange_17_listener($event) {
      const entry_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onBalancePartyChange(entry_r22.index, $event));
    });
    \u0275\u0275elementStart(18, "option", 40);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(20, ImportWizardComponent_Conditional_27_Conditional_16_For_19_For_21_Template, 2, 2, "option", 41, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "td", 47)(23, "input", 70);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_16_For_19_Template_input_ngModelChange_23_listener($event) {
      const entry_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onBalanceAmountChange(entry_r22.index, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "td")(25, "ul", 56);
    \u0275\u0275repeaterCreate(26, ImportWizardComponent_Conditional_27_Conditional_16_For_19_For_27_Template, 2, 1, "li", 57, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275repeaterCreate(28, ImportWizardComponent_Conditional_27_Conditional_16_For_19_For_29_Template, 2, 1, "li", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "td")(31, "app-button", 59);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_27_Conditional_16_For_19_Template_app_button_clicked_31_listener() {
      const entry_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeBalanceRow(entry_r22.index));
    });
    \u0275\u0275element(32, "lucide-icon", 4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r22 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("row--error", entry_r22.item.status === "error")("row--warning", entry_r22.item.status === "warning");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r22.item.rowNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", ctx_r2.statusTone(entry_r22.item.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusLabel(entry_r22.item.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r22.item.partyType);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngModel", entry_r22.item.partyId ?? "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" -- Select ", entry_r22.item.partyType, " (", entry_r22.item.partyName || "unmatched", ") -- ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.getPartyOptions(entry_r22.item.partyType));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", entry_r22.item.openingBalance);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(entry_r22.item.errors);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(entry_r22.item.warnings);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r2.TrashIcon)("size", 14);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_16_ForEmpty_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 71);
    \u0275\u0275text(2, " No rows match the current filter. ");
    \u0275\u0275elementEnd()();
  }
}
function ImportWizardComponent_Conditional_27_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "table", 44)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Row");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Party type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Party");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 47);
    \u0275\u0275text(13, "Opening balance (BDT)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Messages");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, ImportWizardComponent_Conditional_27_Conditional_16_For_19_Template, 33, 14, "tr", 45, _forTrack3, false, ImportWizardComponent_Conditional_27_Conditional_16_ForEmpty_20_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r2.filteredBalanceRows());
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r29 = ctx.$implicit;
    \u0275\u0275property("value", p_r29._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r29.name);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r30 = ctx.$implicit;
    \u0275\u0275property("value", w_r30._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r30.name);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const err_r31 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(err_r31);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const warn_r32 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(warn_r32);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "app-badge", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "select", 53);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_select_ngModelChange_7_listener($event) {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStockProductChange(entry_r28.index, $event));
    });
    \u0275\u0275elementStart(8, "option", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(10, ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_11_Template, 2, 2, "option", 41, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td")(13, "input", 75);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_input_ngModelChange_13_listener($event) {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStockLotChange(entry_r28.index, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "input", 50);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_input_ngModelChange_15_listener($event) {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStockExpiryChange(entry_r28.index, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 47)(17, "input", 76);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_input_ngModelChange_17_listener($event) {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStockQtyChange(entry_r28.index, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 47)(19, "input", 77);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_input_ngModelChange_19_listener($event) {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStockCostChange(entry_r28.index, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td")(21, "select", 53);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_select_ngModelChange_21_listener($event) {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onStockWarehouseChange(entry_r28.index, $event));
    });
    \u0275\u0275elementStart(22, "option", 40);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(24, ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_25_Template, 2, 2, "option", 41, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td")(27, "ul", 56);
    \u0275\u0275repeaterCreate(28, ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_29_Template, 2, 1, "li", 57, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275repeaterCreate(30, ImportWizardComponent_Conditional_27_Conditional_17_For_28_For_31_Template, 2, 1, "li", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "td")(33, "app-button", 59);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template_app_button_clicked_33_listener() {
      const entry_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeStockRow(entry_r28.index));
    });
    \u0275\u0275element(34, "lucide-icon", 4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r28 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("row--error", entry_r28.item.status === "error")("row--warning", entry_r28.item.status === "warning");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r28.item.rowNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", ctx_r2.statusTone(entry_r28.item.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.statusLabel(entry_r28.item.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r28.item.product ?? "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" -- Select product (", entry_r28.item.productName || "missing", ") -- ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.products());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", entry_r28.item.lotNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.formatDateInput(entry_r28.item.expiryDate));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r28.item.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r28.item.unitCost);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", entry_r28.item.warehouse ?? "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" -- Select warehouse (", entry_r28.item.warehouseName || "missing", ") -- ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.warehouses());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(entry_r28.item.errors);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(entry_r28.item.warnings);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r2.TrashIcon)("size", 14);
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_ForEmpty_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 78);
    \u0275\u0275text(2, " No rows match the current filter. ");
    \u0275\u0275elementEnd()();
  }
}
function ImportWizardComponent_Conditional_27_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 72)(1, "app-date-input", 73);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_Template_app_date_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openingStockDate.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-input", 74);
    \u0275\u0275listener("ngModelChange", function ImportWizardComponent_Conditional_27_Conditional_17_Template_app_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openingStockNote.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 31)(4, "table", 44)(5, "thead")(6, "tr")(7, "th");
    \u0275\u0275text(8, "Row");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Lot #");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 47);
    \u0275\u0275text(18, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 47);
    \u0275\u0275text(20, "Unit cost");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th");
    \u0275\u0275text(22, "Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th");
    \u0275\u0275text(24, "Messages");
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275repeaterCreate(27, ImportWizardComponent_Conditional_27_Conditional_17_For_28_Template, 35, 17, "tr", 45, _forTrack3, false, ImportWizardComponent_Conditional_27_Conditional_17_ForEmpty_29_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.openingStockDate());
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.openingStockNote());
    \u0275\u0275advance(25);
    \u0275\u0275repeater(ctx_r2.filteredStockRows());
  }
}
function ImportWizardComponent_Conditional_27_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Fix or remove ", ctx_r2.counts().error, " row(s) with errors before confirming. ");
  }
}
function ImportWizardComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9)(1, "div", 23)(2, "div", 24)(3, "span", 25);
    \u0275\u0275text(4, " Total: ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-badge", 26);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-badge", 27);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "app-badge", 28);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, ImportWizardComponent_Conditional_27_Conditional_13_Template, 2, 1, "app-badge", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "app-tabs", 30);
    \u0275\u0275listener("tabChange", function ImportWizardComponent_Conditional_27_Template_app_tabs_tabChange_14_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.statusFilter.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(15, ImportWizardComponent_Conditional_27_Conditional_15_Template, 2, 2);
    \u0275\u0275conditionalCreate(16, ImportWizardComponent_Conditional_27_Conditional_16_Template, 21, 1, "div", 31);
    \u0275\u0275conditionalCreate(17, ImportWizardComponent_Conditional_27_Conditional_17_Template, 30, 3);
    \u0275\u0275elementStart(18, "div", 32)(19, "app-button", 3);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_27_Template_app_button_clicked_19_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.resetToUpload());
    });
    \u0275\u0275text(20, " Upload another file ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 33);
    \u0275\u0275conditionalCreate(22, ImportWizardComponent_Conditional_27_Conditional_22_Template, 2, 1, "span", 34);
    \u0275\u0275elementStart(23, "app-button", 16);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_27_Template_app_button_clicked_23_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmImport());
    });
    \u0275\u0275element(24, "lucide-icon", 4);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "Confirm & import");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.counts().total);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("OK: ", ctx_r2.counts().valid);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Warnings: ", ctx_r2.counts().warning);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Errors: ", ctx_r2.counts().error);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.allSkippedRows().length > 0 ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("tabs", ctx_r2.filterTabs())("activeTab", ctx_r2.statusFilter());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.importType() === "sales-sheet" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.importType() === "opening-balances" ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.importType() === "opening-stock" ? 17 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.hasErrors() ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.hasErrors() || ctx_r2.totalActiveRows() === 0)("loading", ctx_r2.submitting());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.CheckIcon)("size", 15);
  }
}
function ImportWizardComponent_Conditional_28_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 87)(2, "span", 88);
    \u0275\u0275text(3, "Cases created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong", 89);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 87)(7, "span", 88);
    \u0275\u0275text(8, "Hospitals created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "strong", 89);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 87)(12, "span", 88);
    \u0275\u0275text(13, "Rows skipped");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong", 89);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const res_r34 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(res_r34.createdCases);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(res_r34.createdHospitals);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.allSkippedRows().length);
  }
}
function ImportWizardComponent_Conditional_28_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 87)(2, "span", 88);
    \u0275\u0275text(3, "Parties updated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong", 89);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 87)(7, "span", 88);
    \u0275\u0275text(8, "Rows skipped");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "strong", 89);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.updatedCount);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.allSkippedRows().length);
  }
}
function ImportWizardComponent_Conditional_28_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 87)(2, "span", 88);
    \u0275\u0275text(3, "Lots created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong", 89);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 87)(7, "span", 88);
    \u0275\u0275text(8, "Rows skipped");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "strong", 89);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.createdCount ?? 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.allSkippedRows().length);
  }
}
function ImportWizardComponent_Conditional_28_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1, "Sheet");
    \u0275\u0275elementEnd();
  }
}
function ImportWizardComponent_Conditional_28_Conditional_9_For_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r35 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r35.sheetName || "-");
  }
}
function ImportWizardComponent_Conditional_28_Conditional_9_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275conditionalCreate(1, ImportWizardComponent_Conditional_28_Conditional_9_For_13_Conditional_1_Template, 2, 1, "td");
    \u0275\u0275elementStart(2, "td", 47);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r35 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.importType() === "sales-sheet" ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r35.rowNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r35.reason);
  }
}
function ImportWizardComponent_Conditional_28_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83)(1, "h3", 90);
    \u0275\u0275text(2, "Skipped rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "table", 44)(4, "thead")(5, "tr");
    \u0275\u0275conditionalCreate(6, ImportWizardComponent_Conditional_28_Conditional_9_Conditional_6_Template, 2, 0, "th");
    \u0275\u0275elementStart(7, "th", 47);
    \u0275\u0275text(8, "Row");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Reason");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "tbody");
    \u0275\u0275repeaterCreate(12, ImportWizardComponent_Conditional_28_Conditional_9_For_13_Template, 6, 3, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.importType() === "sales-sheet" ? 6 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r2.allSkippedRows());
  }
}
function ImportWizardComponent_Conditional_28_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 3);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_28_Conditional_14_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r36);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToRelatedList());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.importType() === "sales-sheet" ? "View sales cases" : "View lots and stock", " ");
  }
}
function ImportWizardComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 10)(1, "div", 79)(2, "h2", 80);
    \u0275\u0275text(3, "Import complete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 81);
    \u0275\u0275text(5, " Your Excel data has been saved to the system. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, ImportWizardComponent_Conditional_28_Conditional_6_Template, 16, 3, "div", 82);
    \u0275\u0275conditionalCreate(7, ImportWizardComponent_Conditional_28_Conditional_7_Template, 11, 2, "div", 82);
    \u0275\u0275conditionalCreate(8, ImportWizardComponent_Conditional_28_Conditional_8_Template, 11, 2, "div", 82);
    \u0275\u0275conditionalCreate(9, ImportWizardComponent_Conditional_28_Conditional_9_Template, 14, 1, "div", 83);
    \u0275\u0275elementStart(10, "div", 32)(11, "app-button", 3);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_28_Template_app_button_clicked_11_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.resetToUpload());
    });
    \u0275\u0275text(12, " Import another file ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 84);
    \u0275\u0275conditionalCreate(14, ImportWizardComponent_Conditional_28_Conditional_14_Template, 2, 1, "app-button", 85);
    \u0275\u0275elementStart(15, "app-button", 86);
    \u0275\u0275listener("clicked", function ImportWizardComponent_Conditional_28_Template_app_button_clicked_15_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.backToHub());
    });
    \u0275\u0275text(16, " Back to Import hub ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional((tmp_1_0 = ctx_r2.importType() === "sales-sheet" && ctx_r2.salesSummary()) ? 6 : -1, tmp_1_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.importType() === "opening-balances" && ctx_r2.balancesSummary()) ? 7 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r2.importType() === "opening-stock" && ctx_r2.stockSummary()) ? 8 : -1, tmp_3_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.allSkippedRows().length > 0 ? 9 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.importType() !== "opening-balances" ? 14 : -1);
  }
}
var VALID_IMPORT_TYPES = [
  "sales-sheet",
  "opening-balances",
  "opening-stock"
];
var IMPORT_TITLES = {
  "sales-sheet": {
    title: "Import sales sheets",
    subtitle: "Upload a hospital sales workbook (.xlsx), review doubtful dates and errors, then confirm."
  },
  "opening-balances": {
    title: "Import opening balances",
    subtitle: "Upload party opening balances (.xlsx), match any missing parties, and confirm."
  },
  "opening-stock": {
    title: "Import opening stock",
    subtitle: "Upload initial stock lots (.xlsx), verify products and warehouses, and confirm."
  }
};
var ImportWizardComponent = class _ImportWizardComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.importService = inject(ImportService);
    this.hospitalService = inject(HospitalService);
    this.doctorService = inject(DoctorService);
    this.technicianService = inject(TechnicianService);
    this.supplierService = inject(SupplierService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.UploadIcon = Upload;
    this.DownloadIcon = Download;
    this.FileIcon = FileSpreadsheet;
    this.SwapIcon = ArrowLeftRight;
    this.TrashIcon = Trash2;
    this.CheckIcon = CircleCheck;
    this.importType = signal("sales-sheet", ...ngDevMode ? [{ debugName: "importType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.step = signal("upload", ...ngDevMode ? [{ debugName: "step" }] : (
      /* istanbul ignore next */
      []
    ));
    this.statusFilter = signal("all", ...ngDevMode ? [{ debugName: "statusFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedFile = signal(null, ...ngDevMode ? [{ debugName: "selectedFile" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dragOver = signal(false, ...ngDevMode ? [{ debugName: "dragOver" }] : (
      /* istanbul ignore next */
      []
    ));
    this.statementMonth = signal("", ...ngDevMode ? [{ debugName: "statementMonth" }] : (
      /* istanbul ignore next */
      []
    ));
    this.uploadError = signal("", ...ngDevMode ? [{ debugName: "uploadError" }] : (
      /* istanbul ignore next */
      []
    ));
    this.previewLoading = signal(false, ...ngDevMode ? [{ debugName: "previewLoading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.downloadingTemplate = signal(false, ...ngDevMode ? [{ debugName: "downloadingTemplate" }] : (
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
    this.suppliers = signal([], ...ngDevMode ? [{ debugName: "suppliers" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
      /* istanbul ignore next */
      []
    ));
    this.salesSheets = signal([], ...ngDevMode ? [{ debugName: "salesSheets" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeSheetIndex = signal(0, ...ngDevMode ? [{ debugName: "activeSheetIndex" }] : (
      /* istanbul ignore next */
      []
    ));
    this.openingBalanceRows = signal([], ...ngDevMode ? [{ debugName: "openingBalanceRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.openingStockRows = signal([], ...ngDevMode ? [{ debugName: "openingStockRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.openingStockDate = signal("", ...ngDevMode ? [{ debugName: "openingStockDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.openingStockNote = signal("", ...ngDevMode ? [{ debugName: "openingStockNote" }] : (
      /* istanbul ignore next */
      []
    ));
    this.manuallySkippedRows = signal([], ...ngDevMode ? [{ debugName: "manuallySkippedRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitting = signal(false, ...ngDevMode ? [{ debugName: "submitting" }] : (
      /* istanbul ignore next */
      []
    ));
    this.salesSummary = signal(null, ...ngDevMode ? [{ debugName: "salesSummary" }] : (
      /* istanbul ignore next */
      []
    ));
    this.balancesSummary = signal(null, ...ngDevMode ? [{ debugName: "balancesSummary" }] : (
      /* istanbul ignore next */
      []
    ));
    this.stockSummary = signal(null, ...ngDevMode ? [{ debugName: "stockSummary" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageMeta = computed(() => IMPORT_TITLES[this.importType()], ...ngDevMode ? [{ debugName: "pageMeta" }] : (
      /* istanbul ignore next */
      []
    ));
    this.counts = computed(() => {
      const type = this.importType();
      let total = 0;
      let valid = 0;
      let warning = 0;
      let error = 0;
      if (type === "sales-sheet") {
        for (const sheet of this.salesSheets()) {
          for (const c of sheet.cases) {
            total += 1;
            if (c.status === "error")
              error += 1;
            else if (c.status === "warning")
              warning += 1;
            else
              valid += 1;
          }
        }
      } else if (type === "opening-balances") {
        for (const r of this.openingBalanceRows()) {
          total += 1;
          if (r.status === "error")
            error += 1;
          else if (r.status === "warning")
            warning += 1;
          else
            valid += 1;
        }
      } else {
        for (const r of this.openingStockRows()) {
          total += 1;
          if (r.status === "error")
            error += 1;
          else if (r.status === "warning")
            warning += 1;
          else
            valid += 1;
        }
      }
      return { total, valid, warning, error };
    }, ...ngDevMode ? [{ debugName: "counts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasErrors = computed(() => this.counts().error > 0, ...ngDevMode ? [{ debugName: "hasErrors" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalActiveRows = computed(() => this.counts().total, ...ngDevMode ? [{ debugName: "totalActiveRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterTabs = computed(() => {
      const c = this.counts();
      return [
        { id: "all", label: "All", count: c.total },
        { id: "error", label: "Errors", count: c.error },
        { id: "warning", label: "Warnings", count: c.warning },
        { id: "valid", label: "OK", count: c.valid }
      ];
    }, ...ngDevMode ? [{ debugName: "filterTabs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sheetTabs = computed(() => this.salesSheets().map((sheet, idx) => ({
      id: String(idx),
      label: sheet.sheetName,
      count: sheet.cases.length
    })), ...ngDevMode ? [{ debugName: "sheetTabs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeSalesSheet = computed(() => {
      const sheets = this.salesSheets();
      const idx = this.activeSheetIndex();
      return sheets[idx] ?? sheets[0] ?? null;
    }, ...ngDevMode ? [{ debugName: "activeSalesSheet" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredSalesCases = computed(() => {
      const sheet = this.activeSalesSheet();
      if (!sheet)
        return [];
      const filter = this.statusFilter();
      return sheet.cases.map((item, index) => ({ item, index })).filter(({ item }) => filter === "all" || item.status === filter);
    }, ...ngDevMode ? [{ debugName: "filteredSalesCases" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredBalanceRows = computed(() => {
      const filter = this.statusFilter();
      return this.openingBalanceRows().map((item, index) => ({ item, index })).filter(({ item }) => filter === "all" || item.status === filter);
    }, ...ngDevMode ? [{ debugName: "filteredBalanceRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredStockRows = computed(() => {
      const filter = this.statusFilter();
      return this.openingStockRows().map((item, index) => ({ item, index })).filter(({ item }) => filter === "all" || item.status === filter);
    }, ...ngDevMode ? [{ debugName: "filteredStockRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.allSkippedRows = computed(() => {
      const list = [];
      if (this.importType() === "sales-sheet") {
        for (const sheet of this.salesSheets()) {
          for (const s of sheet.skippedRows ?? []) {
            list.push({
              sheetName: sheet.sheetName,
              rowNumber: s.rowNumber,
              reason: s.reason
            });
          }
        }
      }
      list.push(...this.manuallySkippedRows());
      return list;
    }, ...ngDevMode ? [{ debugName: "allSkippedRows" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const rawType = this.route.snapshot.paramMap.get("type");
    if (!rawType || !VALID_IMPORT_TYPES.includes(rawType)) {
      void this.router.navigate(["/setup/import"]);
      return;
    }
    this.importType.set(rawType);
    this.loadLookupData(rawType);
  }
  loadLookupData(type) {
    if (type === "sales-sheet") {
      this.hospitalService.getAllHospitals({}).subscribe({
        next: (res) => this.hospitals.set(res.data ?? [])
      });
      this.doctorService.getAllDoctors({}).subscribe({
        next: (res) => this.doctors.set(res.data ?? [])
      });
    } else if (type === "opening-balances") {
      this.hospitalService.getAllHospitals({}).subscribe({
        next: (res) => this.hospitals.set(res.data ?? [])
      });
      this.doctorService.getAllDoctors({}).subscribe({
        next: (res) => this.doctors.set(res.data ?? [])
      });
      this.technicianService.getAllTechnicians({}).subscribe({
        next: (res) => this.technicians.set(res.data ?? [])
      });
      this.supplierService.getAllSuppliers({}).subscribe({
        next: (res) => this.suppliers.set(res.data ?? [])
      });
    } else {
      this.productService.getAllProducts({}).subscribe({
        next: (res) => this.products.set(res.data ?? [])
      });
      this.setupService.getWarehouses({}).subscribe({
        next: (res) => this.warehouses.set(res.data ?? [])
      });
    }
  }
  backToHub() {
    void this.router.navigate(["/setup/import"]);
  }
  goToRelatedList() {
    const type = this.importType();
    if (type === "sales-sheet") {
      void this.router.navigate(["/sales/cases"]);
    } else if (type === "opening-stock") {
      void this.router.navigate(["/stock/lots"]);
    } else {
      void this.router.navigate(["/setup/import"]);
    }
  }
  downloadTemplate() {
    if (this.downloadingTemplate())
      return;
    this.downloadingTemplate.set(true);
    this.importService.downloadTemplate(this.importType()).subscribe({
      next: () => {
        this.downloadingTemplate.set(false);
        this.uiService.success("Template downloaded");
      },
      error: (err) => {
        this.downloadingTemplate.set(false);
        this.uiService.error(err?.error?.message || "Failed to download template");
      }
    });
  }
  onFileSelected(event) {
    const input = event.target;
    const file = input.files?.[0] ?? null;
    this.assignFile(file);
    input.value = "";
  }
  onDragOver(event) {
    event.preventDefault();
    this.dragOver.set(true);
  }
  onDragLeave(event) {
    event.preventDefault();
    this.dragOver.set(false);
  }
  onDrop(event) {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0] ?? null;
    this.assignFile(file);
  }
  assignFile(file) {
    this.uploadError.set("");
    if (!file) {
      this.selectedFile.set(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!lower.endsWith(".xlsx") && !lower.endsWith(".xls")) {
      this.selectedFile.set(null);
      this.uploadError.set("Please select an Excel file (.xlsx or .xls).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      this.selectedFile.set(null);
      this.uploadError.set("File is larger than the 10 MB limit.");
      return;
    }
    this.selectedFile.set(file);
  }
  runPreview() {
    const file = this.selectedFile();
    if (!file || this.previewLoading())
      return;
    this.previewLoading.set(true);
    this.uploadError.set("");
    this.manuallySkippedRows.set([]);
    this.statusFilter.set("all");
    const type = this.importType();
    if (type === "sales-sheet") {
      const month = this.statementMonth().trim() || void 0;
      this.importService.previewSalesSheet(file, month).subscribe({
        next: (res) => {
          this.previewLoading.set(false);
          this.salesSheets.set(res.data?.sheets ?? []);
          this.activeSheetIndex.set(0);
          this.step.set("preview");
        },
        error: (err) => {
          this.previewLoading.set(false);
          this.uploadError.set(err?.error?.message || "Failed to parse sales sheet workbook.");
        }
      });
    } else if (type === "opening-balances") {
      this.importService.previewOpeningBalances(file).subscribe({
        next: (res) => {
          this.previewLoading.set(false);
          this.openingBalanceRows.set(res.data?.rows ?? []);
          this.step.set("preview");
        },
        error: (err) => {
          this.previewLoading.set(false);
          this.uploadError.set(err?.error?.message || "Failed to parse opening balances workbook.");
        }
      });
    } else {
      this.importService.previewOpeningStock(file).subscribe({
        next: (res) => {
          this.previewLoading.set(false);
          this.openingStockRows.set(res.data?.rows ?? []);
          this.step.set("preview");
        },
        error: (err) => {
          this.previewLoading.set(false);
          this.uploadError.set(err?.error?.message || "Failed to parse opening stock workbook.");
        }
      });
    }
  }
  resetToUpload() {
    this.step.set("upload");
    this.selectedFile.set(null);
    this.uploadError.set("");
    this.salesSheets.set([]);
    this.openingBalanceRows.set([]);
    this.openingStockRows.set([]);
    this.manuallySkippedRows.set([]);
    this.salesSummary.set(null);
    this.balancesSummary.set(null);
    this.stockSummary.set(null);
  }
  statusTone(status) {
    if (status === "error")
      return "danger";
    if (status === "warning")
      return "warning";
    return "positive";
  }
  statusLabel(status) {
    if (status === "error")
      return "Error";
    if (status === "warning")
      return "Warning";
    return "OK";
  }
  formatDateInput(iso) {
    if (!iso)
      return "";
    return iso.slice(0, 10);
  }
  formatDateDisplay(iso) {
    if (!iso)
      return "";
    const part = iso.slice(0, 10);
    const [y, m, d] = part.split("-");
    if (!y || !m || !d)
      return part;
    return `${d}-${m}-${y}`;
  }
  onSelectSheetTab(tabId) {
    const idx = Number(tabId);
    if (Number.isInteger(idx) && idx >= 0) {
      this.activeSheetIndex.set(idx);
    }
  }
  // --- Sales Sheet inline fixes ---
  onSheetHospitalChange(hospitalId) {
    const sheets = [...this.salesSheets()];
    const idx = this.activeSheetIndex();
    const sheet = sheets[idx];
    if (!sheet)
      return;
    sheets[idx] = __spreadProps(__spreadValues({}, sheet), {
      hospitalId: hospitalId || null,
      createHospital: !hospitalId
    });
    this.salesSheets.set(sheets);
  }
  onToggleCreateHospital(checked) {
    const sheets = [...this.salesSheets()];
    const idx = this.activeSheetIndex();
    const sheet = sheets[idx];
    if (!sheet)
      return;
    sheets[idx] = __spreadProps(__spreadValues({}, sheet), {
      createHospital: checked,
      hospitalId: checked ? null : sheet.hospitalId
    });
    this.salesSheets.set(sheets);
  }
  swapSalesCaseDate(caseIndex) {
    const sheets = [...this.salesSheets()];
    const sIdx = this.activeSheetIndex();
    const sheet = sheets[sIdx];
    if (!sheet)
      return;
    const cases = [...sheet.cases];
    const target = cases[caseIndex];
    if (!target?.suggestedSwapIso)
      return;
    const updatedWarnings = target.warnings.filter((w) => !w.toLowerCase().includes("swap") && !w.toLowerCase().includes("date"));
    const updated = __spreadProps(__spreadValues({}, target), {
      date: target.suggestedSwapIso,
      suggestedSwapIso: null,
      warnings: updatedWarnings
    });
    cases[caseIndex] = this.recomputeSalesCaseStatus(updated);
    sheets[sIdx] = __spreadProps(__spreadValues({}, sheet), { cases });
    this.salesSheets.set(sheets);
  }
  onSalesCaseDateChange(caseIndex, ymd) {
    this.updateSalesCase(caseIndex, (c) => __spreadProps(__spreadValues({}, c), {
      date: ymd ? `${ymd}T00:00:00.000Z` : null,
      suggestedSwapIso: null,
      errors: c.errors.filter((e) => !e.toLowerCase().includes("date")),
      warnings: c.warnings.filter((w) => !w.toLowerCase().includes("date"))
    }));
  }
  onSalesCaseDoctorChange(caseIndex, doctorId) {
    const doc = this.doctors().find((d) => d._id === doctorId);
    this.updateSalesCase(caseIndex, (c) => __spreadProps(__spreadValues({}, c), {
      doctor: doctorId || null,
      doctorName: doc?.name ?? c.doctorName,
      errors: c.errors.filter((e) => !e.toLowerCase().includes("doctor"))
    }));
  }
  onSalesCasePatientChange(caseIndex, patientName) {
    this.updateSalesCase(caseIndex, (c) => __spreadProps(__spreadValues({}, c), {
      patientName
    }));
  }
  onSalesLineQtyChange(caseIndex, lineIndex, raw) {
    const qty = Math.max(1, Math.floor(Number(raw) || 0));
    this.updateSalesCase(caseIndex, (c) => {
      const lines = c.lines.map((l, idx) => idx === lineIndex ? __spreadProps(__spreadValues({}, l), { quantity: qty }) : l);
      return __spreadProps(__spreadValues({}, c), { lines });
    });
  }
  onSalesLinePriceChange(caseIndex, lineIndex, raw) {
    const price = Math.max(0, Math.floor(Number(raw) || 0));
    this.updateSalesCase(caseIndex, (c) => {
      const lines = c.lines.map((l, idx) => idx === lineIndex ? __spreadProps(__spreadValues({}, l), { unitPrice: price }) : l);
      return __spreadProps(__spreadValues({}, c), { lines });
    });
  }
  removeSalesCase(caseIndex) {
    const sheets = [...this.salesSheets()];
    const sIdx = this.activeSheetIndex();
    const sheet = sheets[sIdx];
    if (!sheet)
      return;
    const removed = sheet.cases[caseIndex];
    if (removed) {
      this.manuallySkippedRows.update((prev) => [
        ...prev,
        {
          sheetName: sheet.sheetName,
          rowNumber: removed.startRowNumber,
          reason: "Removed during preview"
        }
      ]);
    }
    const cases = sheet.cases.filter((_, idx) => idx !== caseIndex);
    sheets[sIdx] = __spreadProps(__spreadValues({}, sheet), { cases });
    this.salesSheets.set(sheets);
  }
  updateSalesCase(caseIndex, updater) {
    const sheets = [...this.salesSheets()];
    const sIdx = this.activeSheetIndex();
    const sheet = sheets[sIdx];
    if (!sheet || !sheet.cases[caseIndex])
      return;
    const cases = [...sheet.cases];
    cases[caseIndex] = this.recomputeSalesCaseStatus(updater(cases[caseIndex]));
    sheets[sIdx] = __spreadProps(__spreadValues({}, sheet), { cases });
    this.salesSheets.set(sheets);
  }
  recomputeSalesCaseStatus(c) {
    const errors = [...c.errors];
    if (!c.date && !errors.some((e) => e.toLowerCase().includes("date"))) {
      errors.push("Date is required");
    }
    if (!c.doctor && !errors.some((e) => e.toLowerCase().includes("doctor"))) {
      errors.push("Doctor is required");
    }
    const status = errors.length > 0 ? "error" : c.warnings.length > 0 || Boolean(c.suggestedSwapIso) ? "warning" : "valid";
    return __spreadProps(__spreadValues({}, c), { errors, status });
  }
  // --- Opening Balances inline fixes ---
  getPartyOptions(partyType) {
    if (partyType === "hospital")
      return this.hospitals();
    if (partyType === "doctor")
      return this.doctors();
    if (partyType === "technician")
      return this.technicians();
    return this.suppliers();
  }
  onBalancePartyTypeChange(rowIndex, partyType) {
    this.updateBalanceRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      partyType,
      partyId: null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("party"))
    }));
  }
  onBalancePartyChange(rowIndex, partyId) {
    const row = this.openingBalanceRows()[rowIndex];
    if (!row)
      return;
    const found = this.getPartyOptions(row.partyType).find((p) => p._id === partyId);
    this.updateBalanceRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      partyId: partyId || null,
      partyName: found?.name ?? r.partyName,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("not found") && !e.toLowerCase().includes("party"))
    }));
  }
  onBalanceAmountChange(rowIndex, raw) {
    const parsed = raw.trim() === "" ? null : Math.round(Number(raw));
    this.updateBalanceRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      openingBalance: parsed !== null && Number.isFinite(parsed) ? parsed : null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("balance"))
    }));
  }
  removeBalanceRow(rowIndex) {
    const removed = this.openingBalanceRows()[rowIndex];
    if (removed) {
      this.manuallySkippedRows.update((prev) => [
        ...prev,
        {
          rowNumber: removed.rowNumber,
          reason: `Removed during preview (${removed.partyName || "Unknown"})`
        }
      ]);
    }
    this.openingBalanceRows.update((rows) => rows.filter((_, idx) => idx !== rowIndex));
  }
  updateBalanceRow(rowIndex, updater) {
    const rows = [...this.openingBalanceRows()];
    if (!rows[rowIndex])
      return;
    const updated = updater(rows[rowIndex]);
    const errors = [...updated.errors];
    if (!updated.partyId && !errors.some((e) => e.toLowerCase().includes("party"))) {
      errors.push("Select a matching party");
    }
    if (updated.openingBalance === null && !errors.some((e) => e.toLowerCase().includes("balance"))) {
      errors.push("Opening balance is required");
    }
    const status = errors.length > 0 ? "error" : updated.warnings.length > 0 ? "warning" : "valid";
    rows[rowIndex] = __spreadProps(__spreadValues({}, updated), { errors, status });
    this.openingBalanceRows.set(rows);
  }
  // --- Opening Stock inline fixes ---
  onStockProductChange(rowIndex, productId) {
    const prod = this.products().find((p) => p._id === productId);
    this.updateStockRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      product: productId || null,
      productName: prod?.name ?? r.productName,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("product"))
    }));
  }
  onStockWarehouseChange(rowIndex, warehouseId) {
    const wh = this.warehouses().find((w) => w._id === warehouseId);
    this.updateStockRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      warehouse: warehouseId || null,
      warehouseName: wh?.name ?? r.warehouseName,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("warehouse"))
    }));
  }
  onStockLotChange(rowIndex, lotNumber) {
    this.updateStockRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      lotNumber: lotNumber.trim(),
      errors: r.errors.filter((e) => !e.toLowerCase().includes("lot"))
    }));
  }
  onStockExpiryChange(rowIndex, ymd) {
    this.updateStockRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      expiryDate: ymd ? `${ymd}T00:00:00.000Z` : null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("expiry"))
    }));
  }
  onStockQtyChange(rowIndex, raw) {
    const qty = Math.floor(Number(raw));
    this.updateStockRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      quantity: Number.isFinite(qty) && qty > 0 ? qty : null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("quantity"))
    }));
  }
  onStockCostChange(rowIndex, raw) {
    const cost = Math.max(0, Math.floor(Number(raw) || 0));
    this.updateStockRow(rowIndex, (r) => __spreadProps(__spreadValues({}, r), {
      unitCost: cost,
      errors: r.errors.filter((e) => !e.toLowerCase().includes("cost"))
    }));
  }
  removeStockRow(rowIndex) {
    const removed = this.openingStockRows()[rowIndex];
    if (removed) {
      this.manuallySkippedRows.update((prev) => [
        ...prev,
        {
          rowNumber: removed.rowNumber,
          reason: `Removed during preview (${removed.lotNumber || removed.productName})`
        }
      ]);
    }
    this.openingStockRows.update((rows) => rows.filter((_, idx) => idx !== rowIndex));
  }
  updateStockRow(rowIndex, updater) {
    const rows = [...this.openingStockRows()];
    if (!rows[rowIndex])
      return;
    const updated = updater(rows[rowIndex]);
    const errors = [...updated.errors];
    if (!updated.product && !errors.some((e) => e.toLowerCase().includes("product"))) {
      errors.push("Product is required");
    }
    if (!updated.warehouse && !errors.some((e) => e.toLowerCase().includes("warehouse"))) {
      errors.push("Warehouse is required");
    }
    if (!updated.lotNumber && !errors.some((e) => e.toLowerCase().includes("lot"))) {
      errors.push("Lot number is required");
    }
    if ((!updated.quantity || updated.quantity < 1) && !errors.some((e) => e.toLowerCase().includes("quantity"))) {
      errors.push("Quantity must be at least 1");
    }
    const status = errors.length > 0 ? "error" : updated.warnings.length > 0 ? "warning" : "valid";
    rows[rowIndex] = __spreadProps(__spreadValues({}, updated), { errors, status });
    this.openingStockRows.set(rows);
  }
  // --- Confirm & Import ---
  confirmImport() {
    if (this.hasErrors() || this.totalActiveRows() === 0 || this.submitting()) {
      return;
    }
    const type = this.importType();
    this.submitting.set(true);
    if (type === "sales-sheet") {
      const payload = {
        sheets: this.salesSheets().filter((s) => s.cases.length > 0).map((sheet) => ({
          sheetName: sheet.sheetName,
          hospitalId: sheet.hospitalId ?? void 0,
          createHospital: sheet.createHospital,
          cases: sheet.cases.map((c) => ({
            date: c.date,
            patientName: c.patientName || void 0,
            patientId: c.patientId || void 0,
            doctor: c.doctor,
            technicians: c.technicians,
            doctorDiscount: c.doctorDiscount,
            patientPartyLess: c.patientPartyLess,
            specialDiscount: c.specialDiscount,
            hospitalCharge: c.hospitalCharge,
            doctorPay: c.doctorPay,
            technicianPay: c.technicianPay,
            note: c.note || void 0,
            allowExpiredOverride: c.allowExpiredOverride,
            lines: c.lines.map((l) => ({
              product: l.product,
              variant: l.variant ?? void 0,
              lot: l.lot,
              quantity: l.quantity,
              unitPrice: l.unitPrice
            }))
          }))
        }))
      };
      this.importService.confirmSalesSheet(payload).subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.salesSummary.set(res.data ?? {
            createdCases: 0,
            createdHospitals: 0,
            caseIds: [],
            hospitalIds: []
          });
          this.step.set("summary");
          this.uiService.success(res.message || "Sales sheets imported");
        },
        error: (err) => {
          this.submitting.set(false);
          this.uiService.error(err?.error?.message || "Failed to confirm sales sheet import");
        }
      });
    } else if (type === "opening-balances") {
      const payload = {
        rows: this.openingBalanceRows().map((r) => ({
          partyType: r.partyType,
          partyId: r.partyId,
          partyName: r.partyName,
          openingBalance: r.openingBalance ?? 0
        }))
      };
      this.importService.confirmOpeningBalances(payload).subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.balancesSummary.set(res.data ?? { updatedCount: 0, partyIds: [] });
          this.step.set("summary");
          this.uiService.success(res.message || "Opening balances imported");
        },
        error: (err) => {
          this.submitting.set(false);
          this.uiService.error(err?.error?.message || "Failed to confirm opening balances");
        }
      });
    } else {
      const payload = {
        date: this.openingStockDate().trim() || void 0,
        note: this.openingStockNote().trim() || void 0,
        rows: this.openingStockRows().map((r) => ({
          product: r.product,
          variant: r.variant ?? void 0,
          lotNumber: r.lotNumber,
          expiryDate: r.expiryDate ?? void 0,
          quantity: r.quantity ?? 1,
          unitCost: r.unitCost,
          warehouse: r.warehouse,
          note: r.note || void 0
        }))
      };
      this.importService.confirmOpeningStock(payload).subscribe({
        next: (res) => {
          this.submitting.set(false);
          const lots = res.data?.lots ?? [];
          this.stockSummary.set({
            lots,
            createdCount: lots.length || this.openingStockRows().length
          });
          this.step.set("summary");
          this.uiService.success(res.message || "Opening stock imported");
        },
        error: (err) => {
          this.submitting.set(false);
          this.uiService.error(err?.error?.message || "Failed to confirm opening stock");
        }
      });
    }
  }
  static {
    this.\u0275fac = function ImportWizardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ImportWizardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImportWizardComponent, selectors: [["app-import-wizard"]], decls: 29, vars: 20, consts: [["fileInput", ""], [1, "import-wizard"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "secondary", 3, "clicked", "loading"], ["aria-label", "Import steps", 1, "wizard-steps"], [1, "wizard-steps__item"], [1, "wizard-steps__num"], [1, "wizard-panel"], [1, "wizard-panel", "summary-panel"], [1, "wizard-upload__options"], [1, "dropzone", 3, "dragover", "dragleave", "drop", "click"], ["type", "file", "accept", ".xlsx,.xls", 1, "dropzone__input", 3, "change"], ["role", "alert", 1, "wizard-error"], [1, "wizard-panel__footer"], ["variant", "primary", 3, "clicked", "disabled", "loading"], [1, "ui-field"], ["for", "statementMonth", 1, "ui-field__label"], ["id", "statementMonth", "type", "month", 1, "ui-field__control", 3, "ngModelChange", "ngModel"], [1, "ui-field__helper"], [1, "dropzone__title"], [1, "dropzone__hint"], [1, "preview-summary"], [1, "preview-summary__stats"], [1, "preview-summary__stat"], ["tone", "positive"], ["tone", "warning"], ["tone", "danger"], ["tone", "neutral"], [3, "tabChange", "tabs", "activeTab"], [1, "table-wrap"], [1, "wizard-panel__footer", "wizard-panel__footer--between"], [1, "confirm-group"], [1, "confirm-hint"], [3, "tabs", "activeTab"], [1, "sheet-bar"], [1, "sheet-bar__hospital"], ["for", "sheetHospital", 1, "ui-field__label"], ["id", "sheetHospital", 1, "inline-control", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "sheet-bar__checkbox"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "preview-table"], [3, "row--error", "row--warning"], [1, "skipped-box"], [1, "num-col"], [3, "tone"], [1, "date-cell"], ["type", "date", 1, "inline-control", 3, "ngModelChange", "ngModel"], [1, "swap-hint"], ["type", "text", "placeholder", "Patient name", 1, "inline-control", 3, "ngModelChange", "ngModel"], [1, "inline-control", 3, "ngModelChange", "ngModel"], [1, "lines-list"], [1, "line-item"], [1, "msg-list"], [1, "msg-list__err"], [1, "msg-list__warn"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "swap-hint__text"], [1, "line-item__name"], [1, "line-item__nums"], ["type", "number", "min", "1", "aria-label", "Quantity", 1, "inline-control", "inline-control--xs", "num-col", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "aria-label", "Unit price", 1, "inline-control", "inline-control--sm", "num-col", 3, "ngModelChange", "ngModel"], ["colspan", "8", 1, "empty-cell"], ["value", "hospital"], ["value", "doctor"], ["value", "technician"], ["value", "supplier"], ["type", "number", "step", "1", 1, "inline-control", "inline-control--sm", "num-col", 3, "ngModelChange", "ngModel"], ["colspan", "7", 1, "empty-cell"], [1, "stock-meta"], ["label", "Opening stock date (optional)", 3, "ngModelChange", "ngModel"], ["label", "Note (optional)", "placeholder", "e.g. Initial stock migration", 3, "ngModelChange", "ngModel"], ["type", "text", 1, "inline-control", "inline-control--sm", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", "step", "1", 1, "inline-control", "inline-control--xs", "num-col", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "1", 1, "inline-control", "inline-control--sm", "num-col", 3, "ngModelChange", "ngModel"], ["colspan", "10", 1, "empty-cell"], [1, "summary-header"], [1, "summary-header__title"], [1, "summary-header__subtitle"], [1, "summary-stats"], [1, "skipped-summary"], [1, "summary-actions"], ["variant", "secondary"], ["variant", "primary", 3, "clicked"], [1, "summary-stat"], [1, "summary-stat__label"], [1, "summary-stat__value"], [1, "skipped-summary__title"]], template: function ImportWizardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "app-page-header", 2)(2, "app-button", 3);
        \u0275\u0275listener("clicked", function ImportWizardComponent_Template_app_button_clicked_2_listener() {
          return ctx.backToHub();
        });
        \u0275\u0275element(3, "lucide-icon", 4);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "All imports");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-button", 5);
        \u0275\u0275listener("clicked", function ImportWizardComponent_Template_app_button_clicked_6_listener() {
          return ctx.downloadTemplate();
        });
        \u0275\u0275element(7, "lucide-icon", 4);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Download template");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "ol", 6)(11, "li", 7)(12, "span", 8);
        \u0275\u0275text(13, "1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span");
        \u0275\u0275text(15, "Upload file");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "li", 7)(17, "span", 8);
        \u0275\u0275text(18, "2");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "span");
        \u0275\u0275text(20, "Preview & fix");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "li", 7)(22, "span", 8);
        \u0275\u0275text(23, "3");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "span");
        \u0275\u0275text(25, "Result summary");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(26, ImportWizardComponent_Conditional_26_Template, 14, 11, "section", 9);
        \u0275\u0275conditionalCreate(27, ImportWizardComponent_Conditional_27_Template, 27, 15, "section", 9);
        \u0275\u0275conditionalCreate(28, ImportWizardComponent_Conditional_28_Template, 17, 5, "section", 10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.pageMeta().title)("subtitle", ctx.pageMeta().subtitle);
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275property("loading", ctx.downloadingTemplate());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.DownloadIcon)("size", 15);
        \u0275\u0275advance(4);
        \u0275\u0275classProp("wizard-steps__item--active", ctx.step() === "upload")("wizard-steps__item--done", ctx.step() !== "upload");
        \u0275\u0275advance(5);
        \u0275\u0275classProp("wizard-steps__item--active", ctx.step() === "preview")("wizard-steps__item--done", ctx.step() === "summary");
        \u0275\u0275advance(5);
        \u0275\u0275classProp("wizard-steps__item--active", ctx.step() === "summary");
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.step() === "upload" ? 26 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step() === "preview" ? 27 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step() === "summary" ? 28 : -1);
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
      MinValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      TabsComponent,
      InputComponent,
      DateInputComponent
    ], styles: ["\n.import-wizard[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wizard-steps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  margin: 0;\n  padding: var(--space-3) var(--space-4);\n  list-style: none;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wizard-steps__item[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wizard-steps__item--active[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n  font-weight: 600;\n}\n.wizard-steps__item--done[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.wizard-steps__num[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  border: var(--border-width) solid currentColor;\n  font-size: 12px;\n  font-weight: 600;\n}\n.wizard-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wizard-upload__options[_ngcontent-%COMP%] {\n  max-width: 340px;\n}\n.dropzone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  padding: var(--space-6, 32px) var(--space-4);\n  border: 1px dashed var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  text-align: center;\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.dropzone[_ngcontent-%COMP%]:hover, \n.dropzone--over[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  color: var(--color-ink);\n}\n.dropzone__input[_ngcontent-%COMP%] {\n  display: none;\n}\n.dropzone__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.dropzone__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wizard-error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-danger);\n}\n.wizard-panel__footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.wizard-panel__footer--between[_ngcontent-%COMP%] {\n  justify-content: space-between;\n}\n.preview-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.preview-summary__stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.preview-summary__stat[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-ink);\n  margin-right: var(--space-2);\n}\n.sheet-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.sheet-bar__hospital[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  min-width: 260px;\n}\n.sheet-bar__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.stock-meta[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 280px));\n  gap: var(--space-3);\n}\n.table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.preview-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.preview-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.preview-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n}\n.preview-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: var(--color-page);\n  font-weight: 600;\n  color: var(--color-ink);\n  white-space: nowrap;\n}\n.preview-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.preview-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-page);\n}\n.row--error[_ngcontent-%COMP%] {\n  background-color: rgba(176, 58, 46, 0.04);\n}\n.row--warning[_ngcontent-%COMP%] {\n  background-color: rgba(183, 121, 31, 0.04);\n}\n.num-col[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.inline-control[_ngcontent-%COMP%] {\n  min-height: 32px;\n  padding: 4px 8px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n}\n.inline-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.inline-control--xs[_ngcontent-%COMP%] {\n  width: 68px;\n}\n.inline-control--sm[_ngcontent-%COMP%] {\n  width: 110px;\n}\n.date-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.date-cell--doubtful[_ngcontent-%COMP%] {\n  padding: var(--space-1);\n  border: var(--border-width) solid rgba(183, 121, 31, 0.45);\n  border-radius: var(--radius);\n  background-color: rgba(183, 121, 31, 0.08);\n}\n.swap-hint[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.swap-hint__text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-warning);\n}\n.lines-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  min-width: 240px;\n}\n.line-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.line-item__name[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-ink);\n}\n.line-item__nums[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.msg-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 16px;\n  font-size: 12px;\n  min-width: 180px;\n}\n.msg-list__err[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.msg-list__warn[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n}\n.empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  color: var(--color-muted);\n  padding: var(--space-4);\n}\n.skipped-box[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  font-size: 13px;\n}\n.skipped-box[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.skipped-box[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: var(--space-2) 0 0 0;\n  padding-left: 18px;\n  color: var(--color-muted);\n}\n.confirm-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n}\n.confirm-hint[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-danger);\n}\n.summary-header__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.summary-header__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.summary-stats[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n}\n.summary-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 150px;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n}\n.summary-stat__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-stat__value[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.skipped-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.skipped-summary__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.summary-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n@media (max-width: 767px) {\n  .stock-meta[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=import-wizard.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImportWizardComponent, [{
    type: Component,
    args: [{ selector: "app-import-wizard", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      TabsComponent,
      InputComponent,
      DateInputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="import-wizard">
  <app-page-header [title]="pageMeta().title" [subtitle]="pageMeta().subtitle">
    <app-button variant="secondary" (clicked)="backToHub()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="15" />
      <span>All imports</span>
    </app-button>

    <app-button
      variant="secondary"
      [loading]="downloadingTemplate()"
      (clicked)="downloadTemplate()"
    >
      <lucide-icon [img]="DownloadIcon" [size]="15" />
      <span>Download template</span>
    </app-button>
  </app-page-header>

  <ol class="wizard-steps" aria-label="Import steps">
    <li
      class="wizard-steps__item"
      [class.wizard-steps__item--active]="step() === 'upload'"
      [class.wizard-steps__item--done]="step() !== 'upload'"
    >
      <span class="wizard-steps__num">1</span>
      <span>Upload file</span>
    </li>
    <li
      class="wizard-steps__item"
      [class.wizard-steps__item--active]="step() === 'preview'"
      [class.wizard-steps__item--done]="step() === 'summary'"
    >
      <span class="wizard-steps__num">2</span>
      <span>Preview &amp; fix</span>
    </li>
    <li
      class="wizard-steps__item"
      [class.wizard-steps__item--active]="step() === 'summary'"
    >
      <span class="wizard-steps__num">3</span>
      <span>Result summary</span>
    </li>
  </ol>

  @if (step() === 'upload') {
    <section class="wizard-panel">
      @if (importType() === 'sales-sheet') {
        <div class="wizard-upload__options">
          <div class="ui-field">
            <label class="ui-field__label" for="statementMonth">
              Statement month (optional)
            </label>
            <input
              id="statementMonth"
              class="ui-field__control"
              type="month"
              [ngModel]="statementMonth()"
              (ngModelChange)="statementMonth.set($event)"
            />
            <p class="ui-field__helper">
              Used to disambiguate dates like 05-06-2026 when day and month could
              be swapped.
            </p>
          </div>
        </div>
      }

      <div
        class="dropzone"
        [class.dropzone--over]="dragOver()"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)"
        (click)="fileInput.click()"
      >
        <input
          #fileInput
          type="file"
          accept=".xlsx,.xls"
          class="dropzone__input"
          (change)="onFileSelected($event)"
        />
        <lucide-icon [img]="FileIcon" [size]="28" />
        @if (selectedFile(); as file) {
          <p class="dropzone__title">{{ file.name }}</p>
          <p class="dropzone__hint">
            {{ (file.size / 1024).toFixed(1) }} KB \u2014 click or drop to replace
          </p>
        } @else {
          <p class="dropzone__title">Drop an Excel workbook (.xlsx) here</p>
          <p class="dropzone__hint">or click to browse (max 10 MB)</p>
        }
      </div>

      @if (uploadError()) {
        <p class="wizard-error" role="alert">{{ uploadError() }}</p>
      }

      <div class="wizard-panel__footer">
        <app-button
          variant="primary"
          [disabled]="!selectedFile()"
          [loading]="previewLoading()"
          (clicked)="runPreview()"
        >
          <lucide-icon [img]="UploadIcon" [size]="15" />
          <span>Preview file</span>
        </app-button>
      </div>
    </section>
  }

  @if (step() === 'preview') {
    <section class="wizard-panel">
      <div class="preview-summary">
        <div class="preview-summary__stats">
          <span class="preview-summary__stat">
            Total: <strong>{{ counts().total }}</strong>
          </span>
          <app-badge tone="positive">OK: {{ counts().valid }}</app-badge>
          <app-badge tone="warning">Warnings: {{ counts().warning }}</app-badge>
          <app-badge tone="danger">Errors: {{ counts().error }}</app-badge>
          @if (allSkippedRows().length > 0) {
            <app-badge tone="neutral">
              Skipped: {{ allSkippedRows().length }}
            </app-badge>
          }
        </div>

        <app-tabs
          [tabs]="filterTabs()"
          [activeTab]="statusFilter()"
          (tabChange)="statusFilter.set($any($event))"
        />
      </div>

      @if (importType() === 'sales-sheet') {
        @if (salesSheets().length > 1) {
          <app-tabs
            [tabs]="sheetTabs()"
            [activeTab]="activeSheetIndex().toString()"
            (tabChange)="onSelectSheetTab($event)"
          />
        }

        @if (activeSalesSheet(); as sheet) {
          <div class="sheet-bar">
            <div class="sheet-bar__hospital">
              <label class="ui-field__label" for="sheetHospital">
                Hospital for sheet "{{ sheet.sheetName }}"
              </label>
              <select
                id="sheetHospital"
                class="inline-control"
                [ngModel]="sheet.hospitalId ?? ''"
                (ngModelChange)="onSheetHospitalChange($event)"
              >
                <option value="">-- Create new hospital ({{ sheet.sheetName }}) --</option>
                @for (h of hospitals(); track h._id) {
                  <option [value]="h._id">{{ h.name }}</option>
                }
              </select>
            </div>

            <label class="sheet-bar__checkbox">
              <input
                type="checkbox"
                [ngModel]="sheet.createHospital"
                (ngModelChange)="onToggleCreateHospital($event)"
              />
              <span>Create hospital if not matched</span>
            </label>
          </div>

          <div class="table-wrap">
            <table class="preview-table">
              <thead>
                <tr>
                  <th>Row</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Items</th>
                  <th>Messages</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                @for (entry of filteredSalesCases(); track entry.item.startRowNumber) {
                  <tr
                    [class.row--error]="entry.item.status === 'error'"
                    [class.row--warning]="entry.item.status === 'warning'"
                  >
                    <td class="num-col">{{ entry.item.startRowNumber }}</td>
                    <td>
                      <app-badge [tone]="statusTone(entry.item.status)">
                        {{ statusLabel(entry.item.status) }}
                      </app-badge>
                    </td>
                    <td>
                      <div
                        class="date-cell"
                        [class.date-cell--doubtful]="!!entry.item.suggestedSwapIso"
                      >
                        <input
                          type="date"
                          class="inline-control"
                          [ngModel]="formatDateInput(entry.item.date)"
                          (ngModelChange)="onSalesCaseDateChange(entry.index, $event)"
                        />
                        @if (entry.item.suggestedSwapIso) {
                          <div class="swap-hint">
                            <span class="swap-hint__text">
                              Doubtful date ({{ entry.item.dateRaw || formatDateDisplay(entry.item.date) }})
                            </span>
                            <app-button
                              variant="secondary"
                              size="sm"
                              (clicked)="swapSalesCaseDate(entry.index)"
                            >
                              <lucide-icon [img]="SwapIcon" [size]="13" />
                              <span>
                                Swap day &amp; month ({{ formatDateDisplay(entry.item.suggestedSwapIso) }})
                              </span>
                            </app-button>
                          </div>
                        }
                      </div>
                    </td>
                    <td>
                      <input
                        type="text"
                        class="inline-control"
                        placeholder="Patient name"
                        [ngModel]="entry.item.patientName ?? ''"
                        (ngModelChange)="onSalesCasePatientChange(entry.index, $event)"
                      />
                    </td>
                    <td>
                      <select
                        class="inline-control"
                        [ngModel]="entry.item.doctor ?? ''"
                        (ngModelChange)="onSalesCaseDoctorChange(entry.index, $event)"
                      >
                        <option value="">
                          -- Select doctor ({{ entry.item.doctorName || 'missing' }}) --
                        </option>
                        @for (d of doctors(); track d._id) {
                          <option [value]="d._id">{{ d.name }}</option>
                        }
                      </select>
                    </td>
                    <td>
                      <div class="lines-list">
                        @for (line of entry.item.lines; track line.rowNumber; let lIdx = $index) {
                          <div class="line-item">
                            <span class="line-item__name">
                              {{ line.productName }}
                              @if (line.sizeLabel) {
                                ({{ line.sizeLabel }})
                              }
                              \u2014 Lot {{ line.lotNumber || 'N/A' }}
                            </span>
                            <div class="line-item__nums">
                              <input
                                type="number"
                                min="1"
                                class="inline-control inline-control--xs num-col"
                                aria-label="Quantity"
                                [ngModel]="line.quantity"
                                (ngModelChange)="onSalesLineQtyChange(entry.index, lIdx, $event)"
                              />
                              <span>&times;</span>
                              <input
                                type="number"
                                min="0"
                                class="inline-control inline-control--sm num-col"
                                aria-label="Unit price"
                                [ngModel]="line.unitPrice"
                                (ngModelChange)="onSalesLinePriceChange(entry.index, lIdx, $event)"
                              />
                            </div>
                          </div>
                        }
                      </div>
                    </td>
                    <td>
                      <ul class="msg-list">
                        @for (err of entry.item.errors; track err) {
                          <li class="msg-list__err">{{ err }}</li>
                        }
                        @for (warn of entry.item.warnings; track warn) {
                          <li class="msg-list__warn">{{ warn }}</li>
                        }
                      </ul>
                    </td>
                    <td>
                      <app-button
                        variant="secondary"
                        size="sm"
                        (clicked)="removeSalesCase(entry.index)"
                      >
                        <lucide-icon [img]="TrashIcon" [size]="14" />
                      </app-button>
                    </td>
                  </tr>
                } @empty {
                  <tr>
                    <td colspan="8" class="empty-cell">
                      No cases match the current filter.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          @if (sheet.skippedRows.length > 0) {
            <details class="skipped-box">
              <summary>
                Skipped rows in "{{ sheet.sheetName }}" ({{ sheet.skippedRows.length }})
              </summary>
              <ul>
                @for (s of sheet.skippedRows; track s.rowNumber) {
                  <li>Row {{ s.rowNumber }}: {{ s.reason }}</li>
                }
              </ul>
            </details>
          }
        }
      }

      @if (importType() === 'opening-balances') {
        <div class="table-wrap">
          <table class="preview-table">
            <thead>
              <tr>
                <th>Row</th>
                <th>Status</th>
                <th>Party type</th>
                <th>Party</th>
                <th class="num-col">Opening balance (BDT)</th>
                <th>Messages</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              @for (entry of filteredBalanceRows(); track entry.item.rowNumber) {
                <tr
                  [class.row--error]="entry.item.status === 'error'"
                  [class.row--warning]="entry.item.status === 'warning'"
                >
                  <td class="num-col">{{ entry.item.rowNumber }}</td>
                  <td>
                    <app-badge [tone]="statusTone(entry.item.status)">
                      {{ statusLabel(entry.item.status) }}
                    </app-badge>
                  </td>
                  <td>
                    <select
                      class="inline-control"
                      [ngModel]="entry.item.partyType"
                      (ngModelChange)="onBalancePartyTypeChange(entry.index, $event)"
                    >
                      <option value="hospital">Hospital</option>
                      <option value="doctor">Doctor</option>
                      <option value="technician">Technician</option>
                      <option value="supplier">Supplier</option>
                    </select>
                  </td>
                  <td>
                    <select
                      class="inline-control"
                      [ngModel]="entry.item.partyId ?? ''"
                      (ngModelChange)="onBalancePartyChange(entry.index, $event)"
                    >
                      <option value="">
                        -- Select {{ entry.item.partyType }} ({{ entry.item.partyName || 'unmatched' }}) --
                      </option>
                      @for (p of getPartyOptions(entry.item.partyType); track p._id) {
                        <option [value]="p._id">{{ p.name }}</option>
                      }
                    </select>
                  </td>
                  <td class="num-col">
                    <input
                      type="number"
                      step="1"
                      class="inline-control inline-control--sm num-col"
                      [ngModel]="entry.item.openingBalance"
                      (ngModelChange)="onBalanceAmountChange(entry.index, $event)"
                    />
                  </td>
                  <td>
                    <ul class="msg-list">
                      @for (err of entry.item.errors; track err) {
                        <li class="msg-list__err">{{ err }}</li>
                      }
                      @for (warn of entry.item.warnings; track warn) {
                        <li class="msg-list__warn">{{ warn }}</li>
                      }
                    </ul>
                  </td>
                  <td>
                    <app-button
                      variant="secondary"
                      size="sm"
                      (clicked)="removeBalanceRow(entry.index)"
                    >
                      <lucide-icon [img]="TrashIcon" [size]="14" />
                    </app-button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="empty-cell">
                    No rows match the current filter.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      @if (importType() === 'opening-stock') {
        <div class="stock-meta">
          <app-date-input
            label="Opening stock date (optional)"
            [ngModel]="openingStockDate()"
            (ngModelChange)="openingStockDate.set($event)"
          />
          <app-input
            label="Note (optional)"
            placeholder="e.g. Initial stock migration"
            [ngModel]="openingStockNote()"
            (ngModelChange)="openingStockNote.set($event)"
          />
        </div>

        <div class="table-wrap">
          <table class="preview-table">
            <thead>
              <tr>
                <th>Row</th>
                <th>Status</th>
                <th>Product</th>
                <th>Lot #</th>
                <th>Expiry</th>
                <th class="num-col">Qty</th>
                <th class="num-col">Unit cost</th>
                <th>Warehouse</th>
                <th>Messages</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              @for (entry of filteredStockRows(); track entry.item.rowNumber) {
                <tr
                  [class.row--error]="entry.item.status === 'error'"
                  [class.row--warning]="entry.item.status === 'warning'"
                >
                  <td class="num-col">{{ entry.item.rowNumber }}</td>
                  <td>
                    <app-badge [tone]="statusTone(entry.item.status)">
                      {{ statusLabel(entry.item.status) }}
                    </app-badge>
                  </td>
                  <td>
                    <select
                      class="inline-control"
                      [ngModel]="entry.item.product ?? ''"
                      (ngModelChange)="onStockProductChange(entry.index, $event)"
                    >
                      <option value="">
                        -- Select product ({{ entry.item.productName || 'missing' }}) --
                      </option>
                      @for (p of products(); track p._id) {
                        <option [value]="p._id">{{ p.name }}</option>
                      }
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      class="inline-control inline-control--sm"
                      [ngModel]="entry.item.lotNumber"
                      (ngModelChange)="onStockLotChange(entry.index, $event)"
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      class="inline-control"
                      [ngModel]="formatDateInput(entry.item.expiryDate)"
                      (ngModelChange)="onStockExpiryChange(entry.index, $event)"
                    />
                  </td>
                  <td class="num-col">
                    <input
                      type="number"
                      min="1"
                      step="1"
                      class="inline-control inline-control--xs num-col"
                      [ngModel]="entry.item.quantity"
                      (ngModelChange)="onStockQtyChange(entry.index, $event)"
                    />
                  </td>
                  <td class="num-col">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      class="inline-control inline-control--sm num-col"
                      [ngModel]="entry.item.unitCost"
                      (ngModelChange)="onStockCostChange(entry.index, $event)"
                    />
                  </td>
                  <td>
                    <select
                      class="inline-control"
                      [ngModel]="entry.item.warehouse ?? ''"
                      (ngModelChange)="onStockWarehouseChange(entry.index, $event)"
                    >
                      <option value="">
                        -- Select warehouse ({{ entry.item.warehouseName || 'missing' }}) --
                      </option>
                      @for (w of warehouses(); track w._id) {
                        <option [value]="w._id">{{ w.name }}</option>
                      }
                    </select>
                  </td>
                  <td>
                    <ul class="msg-list">
                      @for (err of entry.item.errors; track err) {
                        <li class="msg-list__err">{{ err }}</li>
                      }
                      @for (warn of entry.item.warnings; track warn) {
                        <li class="msg-list__warn">{{ warn }}</li>
                      }
                    </ul>
                  </td>
                  <td>
                    <app-button
                      variant="secondary"
                      size="sm"
                      (clicked)="removeStockRow(entry.index)"
                    >
                      <lucide-icon [img]="TrashIcon" [size]="14" />
                    </app-button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="10" class="empty-cell">
                    No rows match the current filter.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      <div class="wizard-panel__footer wizard-panel__footer--between">
        <app-button variant="secondary" (clicked)="resetToUpload()">
          Upload another file
        </app-button>

        <div class="confirm-group">
          @if (hasErrors()) {
            <span class="confirm-hint">
              Fix or remove {{ counts().error }} row(s) with errors before confirming.
            </span>
          }
          <app-button
            variant="primary"
            [disabled]="hasErrors() || totalActiveRows() === 0"
            [loading]="submitting()"
            (clicked)="confirmImport()"
          >
            <lucide-icon [img]="CheckIcon" [size]="15" />
            <span>Confirm &amp; import</span>
          </app-button>
        </div>
      </div>
    </section>
  }

  @if (step() === 'summary') {
    <section class="wizard-panel summary-panel">
      <div class="summary-header">
        <h2 class="summary-header__title">Import complete</h2>
        <p class="summary-header__subtitle">
          Your Excel data has been saved to the system.
        </p>
      </div>

      @if (importType() === 'sales-sheet' && salesSummary(); as res) {
        <div class="summary-stats">
          <div class="summary-stat">
            <span class="summary-stat__label">Cases created</span>
            <strong class="summary-stat__value">{{ res.createdCases }}</strong>
          </div>
          <div class="summary-stat">
            <span class="summary-stat__label">Hospitals created</span>
            <strong class="summary-stat__value">{{ res.createdHospitals }}</strong>
          </div>
          <div class="summary-stat">
            <span class="summary-stat__label">Rows skipped</span>
            <strong class="summary-stat__value">{{ allSkippedRows().length }}</strong>
          </div>
        </div>
      }

      @if (importType() === 'opening-balances' && balancesSummary(); as res) {
        <div class="summary-stats">
          <div class="summary-stat">
            <span class="summary-stat__label">Parties updated</span>
            <strong class="summary-stat__value">{{ res.updatedCount }}</strong>
          </div>
          <div class="summary-stat">
            <span class="summary-stat__label">Rows skipped</span>
            <strong class="summary-stat__value">{{ allSkippedRows().length }}</strong>
          </div>
        </div>
      }

      @if (importType() === 'opening-stock' && stockSummary(); as res) {
        <div class="summary-stats">
          <div class="summary-stat">
            <span class="summary-stat__label">Lots created</span>
            <strong class="summary-stat__value">{{ res.createdCount ?? 0 }}</strong>
          </div>
          <div class="summary-stat">
            <span class="summary-stat__label">Rows skipped</span>
            <strong class="summary-stat__value">{{ allSkippedRows().length }}</strong>
          </div>
        </div>
      }

      @if (allSkippedRows().length > 0) {
        <div class="skipped-summary">
          <h3 class="skipped-summary__title">Skipped rows</h3>
          <table class="preview-table">
            <thead>
              <tr>
                @if (importType() === 'sales-sheet') {
                  <th>Sheet</th>
                }
                <th class="num-col">Row</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              @for (s of allSkippedRows(); track $index) {
                <tr>
                  @if (importType() === 'sales-sheet') {
                    <td>{{ s.sheetName || '-' }}</td>
                  }
                  <td class="num-col">{{ s.rowNumber }}</td>
                  <td>{{ s.reason }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      <div class="wizard-panel__footer wizard-panel__footer--between">
        <app-button variant="secondary" (clicked)="resetToUpload()">
          Import another file
        </app-button>

        <div class="summary-actions">
          @if (importType() !== 'opening-balances') {
            <app-button variant="secondary" (clicked)="goToRelatedList()">
              {{ importType() === 'sales-sheet' ? 'View sales cases' : 'View lots and stock' }}
            </app-button>
          }
          <app-button variant="primary" (clicked)="backToHub()">
            Back to Import hub
          </app-button>
        </div>
      </div>
    </section>
  }
</div>
`, styles: ["/* src/app/pages/import/import-wizard/import-wizard.component.scss */\n.import-wizard {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.wizard-steps {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  margin: 0;\n  padding: var(--space-3) var(--space-4);\n  list-style: none;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wizard-steps__item {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wizard-steps__item--active {\n  color: var(--color-ink);\n  font-weight: 600;\n}\n.wizard-steps__item--done {\n  color: var(--color-positive);\n}\n.wizard-steps__num {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  border: var(--border-width) solid currentColor;\n  font-size: 12px;\n  font-weight: 600;\n}\n.wizard-panel {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.wizard-upload__options {\n  max-width: 340px;\n}\n.dropzone {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  padding: var(--space-6, 32px) var(--space-4);\n  border: 1px dashed var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  text-align: center;\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.dropzone:hover,\n.dropzone--over {\n  border-color: var(--color-accent);\n  color: var(--color-ink);\n}\n.dropzone__input {\n  display: none;\n}\n.dropzone__title {\n  margin: 0;\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.dropzone__hint {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.wizard-error {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-danger);\n}\n.wizard-panel__footer {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.wizard-panel__footer--between {\n  justify-content: space-between;\n}\n.preview-summary {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.preview-summary__stats {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.preview-summary__stat {\n  font-size: 13px;\n  color: var(--color-ink);\n  margin-right: var(--space-2);\n}\n.sheet-bar {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.sheet-bar__hospital {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  min-width: 260px;\n}\n.sheet-bar__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.stock-meta {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 280px));\n  gap: var(--space-3);\n}\n.table-wrap {\n  overflow-x: auto;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.preview-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.preview-table th,\n.preview-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: top;\n}\n.preview-table th {\n  background-color: var(--color-page);\n  font-weight: 600;\n  color: var(--color-ink);\n  white-space: nowrap;\n}\n.preview-table tr:last-child td {\n  border-bottom: none;\n}\n.preview-table tbody tr:hover {\n  background-color: var(--color-page);\n}\n.row--error {\n  background-color: rgba(176, 58, 46, 0.04);\n}\n.row--warning {\n  background-color: rgba(183, 121, 31, 0.04);\n}\n.num-col {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.inline-control {\n  min-height: 32px;\n  padding: 4px 8px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n}\n.inline-control:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.inline-control--xs {\n  width: 68px;\n}\n.inline-control--sm {\n  width: 110px;\n}\n.date-cell {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.date-cell--doubtful {\n  padding: var(--space-1);\n  border: var(--border-width) solid rgba(183, 121, 31, 0.45);\n  border-radius: var(--radius);\n  background-color: rgba(183, 121, 31, 0.08);\n}\n.swap-hint {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.swap-hint__text {\n  font-size: 12px;\n  color: var(--color-warning);\n}\n.lines-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  min-width: 240px;\n}\n.line-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.line-item__name {\n  font-size: 12px;\n  color: var(--color-ink);\n}\n.line-item__nums {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.msg-list {\n  margin: 0;\n  padding-left: 16px;\n  font-size: 12px;\n  min-width: 180px;\n}\n.msg-list__err {\n  color: var(--color-danger);\n}\n.msg-list__warn {\n  color: var(--color-warning);\n}\n.empty-cell {\n  text-align: center;\n  color: var(--color-muted);\n  padding: var(--space-4);\n}\n.skipped-box {\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  font-size: 13px;\n}\n.skipped-box summary {\n  cursor: pointer;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.skipped-box ul {\n  margin: var(--space-2) 0 0 0;\n  padding-left: 18px;\n  color: var(--color-muted);\n}\n.confirm-group {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n}\n.confirm-hint {\n  font-size: 13px;\n  color: var(--color-danger);\n}\n.summary-header__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.summary-header__subtitle {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.summary-stats {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n}\n.summary-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 150px;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n}\n.summary-stat__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-stat__value {\n  font-size: 22px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.skipped-summary {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.skipped-summary__title {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.summary-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n@media (max-width: 767px) {\n  .stock-meta {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=import-wizard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImportWizardComponent, { className: "ImportWizardComponent", filePath: "src/app/pages/import/import-wizard/import-wizard.component.ts", lineNumber: 108 });
})();
export {
  ImportWizardComponent
};
//# sourceMappingURL=chunk-M6V4ICZD.js.map
