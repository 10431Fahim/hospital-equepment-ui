import {
  LotFieldsComponent
} from "./chunk-ST3I2LZJ.js";
import "./chunk-HFYC76VT.js";
import "./chunk-CDJLCFNB.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  AuthService
} from "./chunk-PTCTNOKO.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
  DataTableComponent,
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
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  TabsComponent,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import {
  PlatformToolsService
} from "./chunk-65ST5QK6.js";
import {
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  CircleCheck,
  Download,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus,
  Power,
  PowerOff,
  Star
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
  Input,
  ViewChild,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/settings/alert-settings/alert-settings.component.ts
function AlertSettingsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading alert settings...");
    \u0275\u0275elementEnd();
  }
}
function AlertSettingsComponent_Conditional_7_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 19)(1, "input", 14);
    \u0275\u0275listener("change", function AlertSettingsComponent_Conditional_7_For_8_Template_input_change_1_listener() {
      const day_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleDay(day_r3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("alert-day-chip--active", ctx_r3.isDaySelected(day_r3));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r3.isDaySelected(day_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", day_r3, " days");
  }
}
function AlertSettingsComponent_Conditional_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.daysError());
  }
}
function AlertSettingsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "h3", 7);
    \u0275\u0275text(3, "Expiry alert days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 8);
    \u0275\u0275text(5, " Select the day thresholds before expiry to highlight lots on the dashboard and alerts list. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 9);
    \u0275\u0275repeaterCreate(7, AlertSettingsComponent_Conditional_7_For_8_Template, 4, 4, "label", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, AlertSettingsComponent_Conditional_7_Conditional_9_Template, 2, 1, "p", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 12)(11, "div")(12, "h3", 7);
    \u0275\u0275text(13, "Low stock alerts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 8);
    \u0275\u0275text(15, " Warn when product stock falls at or below its reorder level. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label", 13)(17, "input", 14);
    \u0275\u0275listener("change", function AlertSettingsComponent_Conditional_7_Template_input_change_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.lowStockEnabled.set($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "span", 15);
    \u0275\u0275elementStart(19, "span", 16);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 17)(22, "app-button", 18);
    \u0275\u0275listener("clicked", function AlertSettingsComponent_Conditional_7_Template_app_button_clicked_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.save());
    });
    \u0275\u0275text(23, " Save alert settings ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r3.dayOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.daysError() ? 9 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("checked", ctx_r3.lowStockEnabled());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.lowStockEnabled() ? "Enabled" : "Disabled", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r3.saving())("disabled", ctx_r3.saving());
  }
}
var AlertSettingsComponent = class _AlertSettingsComponent {
  constructor() {
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.dayOptions = [30, 60, 90];
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.settingId = signal(null, ...ngDevMode ? [{ debugName: "settingId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedDays = signal([30, 60, 90], ...ngDevMode ? [{ debugName: "selectedDays" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lowStockEnabled = signal(true, ...ngDevMode ? [{ debugName: "lowStockEnabled" }] : (
      /* istanbul ignore next */
      []
    ));
    this.daysError = signal("", ...ngDevMode ? [{ debugName: "daysError" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadSettings();
  }
  loadSettings() {
    this.loading.set(true);
    this.setupService.getAlertSettings({ pageSize: 10 }).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        const active = list.find((item) => item.isActive) ?? list[0];
        if (active) {
          this.settingId.set(active._id);
          this.selectedDays.set(active.expiryAlertDays?.length ? [...active.expiryAlertDays] : [30, 60, 90]);
          this.lowStockEnabled.set(active.lowStockEnabled ?? true);
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load alert settings.");
      }
    });
  }
  isDaySelected(day) {
    return this.selectedDays().includes(day);
  }
  toggleDay(day) {
    const current = this.selectedDays();
    const next = current.includes(day) ? current.filter((d) => d !== day) : [...current, day].sort((a, b) => a - b);
    this.selectedDays.set(next);
    if (next.length > 0) {
      this.daysError.set("");
    }
  }
  save() {
    const days = this.selectedDays();
    if (days.length === 0) {
      this.daysError.set("Select at least one expiry alert threshold.");
      return;
    }
    const payload = {
      expiryAlertDays: days,
      lowStockEnabled: this.lowStockEnabled()
    };
    this.saving.set(true);
    const id = this.settingId();
    const request$ = id ? this.setupService.updateAlertSetting(id, payload) : this.setupService.addAlertSetting(payload);
    request$.subscribe({
      next: (res) => {
        if (res.data?._id) {
          this.settingId.set(res.data._id);
        }
        this.saving.set(false);
        this.uiService.success("Alert settings saved.");
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to save alert settings.");
      }
    });
  }
  static {
    this.\u0275fac = function AlertSettingsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AlertSettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AlertSettingsComponent, selectors: [["app-alert-settings"]], decls: 8, vars: 1, consts: [[1, "settings-card"], [1, "settings-card__header"], [1, "settings-card__title"], [1, "settings-card__subtitle"], [1, "settings-card__loading"], [1, "alert-form"], [1, "alert-section"], [1, "alert-section__title"], [1, "alert-section__desc"], [1, "alert-days"], [1, "alert-day-chip", 3, "alert-day-chip--active"], ["role", "alert", 1, "alert-error"], [1, "alert-section", "alert-switch-row"], [1, "ui-switch"], ["type", "checkbox", 3, "change", "checked"], [1, "ui-switch__track"], [1, "ui-switch__label"], [1, "alert-actions"], ["variant", "primary", 3, "clicked", "loading", "disabled"], [1, "alert-day-chip"]], template: function AlertSettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Alert settings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, " Configure expiry warning windows and low-stock notifications. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, AlertSettingsComponent_Conditional_6_Template, 2, 0, "p", 4)(7, AlertSettingsComponent_Conditional_7_Template, 24, 5, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.loading() ? 6 : 7);
      }
    }, dependencies: [CommonModule, FormsModule, ButtonComponent], styles: ['\n.settings-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-5);\n}\n.settings-card__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.settings-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-card__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.settings-card__loading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.alert-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-5);\n}\n.alert-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.alert-section__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.alert-section__desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.alert-days[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  margin-top: var(--space-1);\n}\n.alert-day-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.alert-day-chip--active[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  background-color: rgba(31, 95, 91, 0.08);\n  color: var(--color-accent);\n}\n.alert-day-chip[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.alert-error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.alert-switch-row[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.ui-switch[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  flex-shrink: 0;\n}\n.ui-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  position: absolute;\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.ui-switch__track[_ngcontent-%COMP%] {\n  position: relative;\n  width: 40px;\n  height: 22px;\n  border-radius: 999px;\n  background-color: var(--color-border);\n  transition: background-color 0.15s ease;\n}\n.ui-switch__track[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background-color: var(--color-surface);\n  transition: transform 0.15s ease;\n}\n.ui-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .ui-switch__track[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n}\n.ui-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .ui-switch__track[_ngcontent-%COMP%]::after {\n  transform: translateX(18px);\n}\n.ui-switch__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  min-width: 56px;\n}\n.alert-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n@media (max-width: 767px) {\n  .alert-switch-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n/*# sourceMappingURL=alert-settings.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-alert-settings", standalone: true, imports: [CommonModule, FormsModule, ButtonComponent], template: `
    <div class="settings-card">
      <div class="settings-card__header">
        <h2 class="settings-card__title">Alert settings</h2>
        <p class="settings-card__subtitle">
          Configure expiry warning windows and low-stock notifications.
        </p>
      </div>

      @if (loading()) {
        <p class="settings-card__loading">Loading alert settings...</p>
      } @else {
        <div class="alert-form">
          <div class="alert-section">
            <h3 class="alert-section__title">Expiry alert days</h3>
            <p class="alert-section__desc">
              Select the day thresholds before expiry to highlight lots on the dashboard and alerts list.
            </p>
            <div class="alert-days">
              @for (day of dayOptions; track day) {
                <label
                  class="alert-day-chip"
                  [class.alert-day-chip--active]="isDaySelected(day)"
                >
                  <input
                    type="checkbox"
                    [checked]="isDaySelected(day)"
                    (change)="toggleDay(day)"
                  />
                  <span>{{ day }} days</span>
                </label>
              }
            </div>
            @if (daysError()) {
              <p class="alert-error" role="alert">{{ daysError() }}</p>
            }
          </div>

          <div class="alert-section alert-switch-row">
            <div>
              <h3 class="alert-section__title">Low stock alerts</h3>
              <p class="alert-section__desc">
                Warn when product stock falls at or below its reorder level.
              </p>
            </div>
            <label class="ui-switch">
              <input
                type="checkbox"
                [checked]="lowStockEnabled()"
                (change)="lowStockEnabled.set($any($event.target).checked)"
              />
              <span class="ui-switch__track"></span>
              <span class="ui-switch__label">
                {{ lowStockEnabled() ? 'Enabled' : 'Disabled' }}
              </span>
            </label>
          </div>

          <div class="alert-actions">
            <app-button
              variant="primary"
              [loading]="saving()"
              [disabled]="saving()"
              (clicked)="save()"
            >
              Save alert settings
            </app-button>
          </div>
        </div>
      }
    </div>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ['/* angular:styles/component:scss;836526f14d5fd1820b9b77952d7c6567eab8c27175d407fc2c4f8ad3d4d569d3;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/settings/alert-settings/alert-settings.component.ts */\n.settings-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-5);\n}\n.settings-card__header {\n  margin-bottom: var(--space-4);\n}\n.settings-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-card__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.settings-card__loading {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.alert-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-5);\n}\n.alert-section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.alert-section__title {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.alert-section__desc {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.alert-days {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  margin-top: var(--space-1);\n}\n.alert-day-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.alert-day-chip--active {\n  border-color: var(--color-accent);\n  background-color: rgba(31, 95, 91, 0.08);\n  color: var(--color-accent);\n}\n.alert-day-chip input {\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.alert-error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.alert-switch-row {\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.ui-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  flex-shrink: 0;\n}\n.ui-switch input {\n  position: absolute;\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.ui-switch__track {\n  position: relative;\n  width: 40px;\n  height: 22px;\n  border-radius: 999px;\n  background-color: var(--color-border);\n  transition: background-color 0.15s ease;\n}\n.ui-switch__track::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background-color: var(--color-surface);\n  transition: transform 0.15s ease;\n}\n.ui-switch input:checked + .ui-switch__track {\n  background-color: var(--color-accent);\n}\n.ui-switch input:checked + .ui-switch__track::after {\n  transform: translateX(18px);\n}\n.ui-switch__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  min-width: 56px;\n}\n.alert-actions {\n  display: flex;\n  justify-content: flex-end;\n}\n@media (max-width: 767px) {\n  .alert-switch-row {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n/*# sourceMappingURL=alert-settings.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AlertSettingsComponent, { className: "AlertSettingsComponent", filePath: "src/app/pages/settings/alert-settings/alert-settings.component.ts", lineNumber: 265 });
})();

// src/app/pages/settings/backup/backup.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function BackupComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Loading export history...");
    \u0275\u0275elementEnd();
  }
}
function BackupComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 9);
  }
}
function BackupComponent_Conditional_16_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 12);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 12);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.documentNo || item_r1.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, item_r1.exportedAt));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatUser(item_r1.exportedBy));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.filename || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.collectionsCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.totalDocuments);
  }
}
function BackupComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "table", 11)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Backup no.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Exported at");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Exported by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Filename");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 12);
    \u0275\u0275text(13, "Collections");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 12);
    \u0275\u0275text(15, "Documents");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, BackupComponent_Conditional_16_For_18_Template, 14, 8, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.history());
  }
}
var BackupComponent = class _BackupComponent {
  constructor() {
    this.platformToolsService = inject(PlatformToolsService);
    this.uiService = inject(UiService);
    this.downloadIcon = Download;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exporting = signal(false, ...ngDevMode ? [{ debugName: "exporting" }] : (
      /* istanbul ignore next */
      []
    ));
    this.history = signal([], ...ngDevMode ? [{ debugName: "history" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadHistory();
  }
  loadHistory() {
    this.loading.set(true);
    this.platformToolsService.getBackupHistory().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.history.set(res.data);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load backup history.");
      }
    });
  }
  onExportDatabase() {
    if (this.exporting()) {
      return;
    }
    this.exporting.set(true);
    this.platformToolsService.exportBackup().subscribe({
      next: (response) => {
        this.exporting.set(false);
        const blob = response.body;
        if (!blob) {
          this.uiService.error("Empty backup archive received.");
          return;
        }
        const filename = this.extractFilename(response.headers.get("Content-Disposition")) || `hospital-inventory-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`;
        this.triggerDownload(blob, filename);
        this.uiService.success("Database backup exported");
        this.loadHistory();
      },
      error: () => {
        this.exporting.set(false);
        this.uiService.error("Could not export database backup.");
      }
    });
  }
  formatUser(user) {
    if (!user) {
      return "Owner";
    }
    if (typeof user === "string") {
      return user;
    }
    return user.name || user.role || "Owner";
  }
  extractFilename(contentDisposition) {
    if (!contentDisposition) {
      return null;
    }
    const match = /filename\*?=(?:UTF-8''|")?([^";\n]+)"?/i.exec(contentDisposition);
    return match?.[1] ? decodeURIComponent(match[1].trim()) : null;
  }
  triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
  static {
    this.\u0275fac = function BackupComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BackupComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BackupComponent, selectors: [["app-backup"]], decls: 17, vars: 7, consts: [[1, "settings-card"], [1, "settings-card__header", "backup-header"], [1, "settings-card__title"], [1, "settings-card__subtitle"], ["variant", "primary", 3, "clicked", "loading", "disabled"], [3, "img", "size", "strokeWidth"], [1, "backup-history"], [1, "backup-history__title"], [1, "settings-card__loading"], ["message", "No database backups yet. Click Export database to download a ZIP archive."], [1, "backup-table-wrap"], [1, "backup-table"], [1, "backup-table__num"]], template: function BackupComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Database backup");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, " Export all database collections as a ZIP archive and review previous exports. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "app-button", 4);
        \u0275\u0275listener("clicked", function BackupComponent_Template_app_button_clicked_7_listener() {
          return ctx.onExportDatabase();
        });
        \u0275\u0275element(8, "lucide-icon", 5);
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 6)(12, "h3", 7);
        \u0275\u0275text(13, "Export history");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, BackupComponent_Conditional_14_Template, 2, 0, "p", 8)(15, BackupComponent_Conditional_15_Template, 1, 0, "app-empty-state", 9)(16, BackupComponent_Conditional_16_Template, 19, 0, "div", 10);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275property("loading", ctx.exporting())("disabled", ctx.exporting());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.downloadIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.exporting() ? "Exporting..." : "Export database");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.loading() ? 14 : ctx.history().length === 0 ? 15 : 16);
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      EmptyStateComponent,
      DateDmyPipe
    ], styles: ["\n.settings-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-5);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-5);\n}\n.backup-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.settings-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-card__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.settings-card__loading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.backup-history__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-3);\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.backup-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.backup-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.backup-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.backup-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  white-space: nowrap;\n}\n.backup-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: var(--color-page);\n  font-weight: 600;\n  color: var(--color-muted);\n  font-size: 12px;\n}\n.backup-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.backup-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.backup-table__num[_ngcontent-%COMP%] {\n  text-align: right !important;\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=backup.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BackupComponent, [{
    type: Component,
    args: [{ selector: "app-backup", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      ButtonComponent,
      EmptyStateComponent,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="settings-card">
  <div class="settings-card__header backup-header">
    <div>
      <h2 class="settings-card__title">Database backup</h2>
      <p class="settings-card__subtitle">
        Export all database collections as a ZIP archive and review previous exports.
      </p>
    </div>

    <app-button
      variant="primary"
      [loading]="exporting()"
      [disabled]="exporting()"
      (clicked)="onExportDatabase()"
    >
      <lucide-icon [img]="downloadIcon" [size]="16" [strokeWidth]="1.75" />
      <span>{{ exporting() ? 'Exporting...' : 'Export database' }}</span>
    </app-button>
  </div>

  <div class="backup-history">
    <h3 class="backup-history__title">Export history</h3>

    @if (loading()) {
      <p class="settings-card__loading">Loading export history...</p>
    } @else if (history().length === 0) {
      <app-empty-state
        message="No database backups yet. Click Export database to download a ZIP archive."
      />
    } @else {
      <div class="backup-table-wrap">
        <table class="backup-table">
          <thead>
            <tr>
              <th>Backup no.</th>
              <th>Exported at</th>
              <th>Exported by</th>
              <th>Filename</th>
              <th class="backup-table__num">Collections</th>
              <th class="backup-table__num">Documents</th>
            </tr>
          </thead>
          <tbody>
            @for (item of history(); track item.id) {
              <tr>
                <td>{{ item.documentNo || item.id }}</td>
                <td>{{ item.exportedAt | dateDmy }}</td>
                <td>{{ formatUser(item.exportedBy) }}</td>
                <td>{{ item.filename || '\u2014' }}</td>
                <td class="backup-table__num">{{ item.collectionsCount }}</td>
                <td class="backup-table__num">{{ item.totalDocuments }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  </div>
</div>
`, styles: ["/* angular:styles/component:scss;62e3084fd9353e86e5dd449ced77929a3a8f572913f8a36d86175af84f61fb55;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/settings/backup/backup.component.ts */\n.settings-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-5);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-5);\n}\n.backup-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.settings-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-card__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.settings-card__loading {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.backup-history__title {\n  margin: 0 0 var(--space-3);\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.backup-table-wrap {\n  overflow-x: auto;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.backup-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.backup-table th,\n.backup-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  white-space: nowrap;\n}\n.backup-table th {\n  background-color: var(--color-page);\n  font-weight: 600;\n  color: var(--color-muted);\n  font-size: 12px;\n}\n.backup-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.backup-table tbody tr:hover {\n  background-color: var(--color-row-hover);\n}\n.backup-table__num {\n  text-align: right !important;\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=backup.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BackupComponent, { className: "BackupComponent", filePath: "src/app/pages/settings/backup/backup.component.ts", lineNumber: 118 });
})();

// src/app/pages/settings/company-profile/company-profile.component.ts
function CompanyProfileComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading company profile...");
    \u0275\u0275elementEnd();
  }
}
function CompanyProfileComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 6);
    \u0275\u0275listener("ngSubmit", function CompanyProfileComponent_Conditional_7_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(1, "app-file-upload", 7);
    \u0275\u0275listener("attachmentsChange", function CompanyProfileComponent_Conditional_7_Template_app_file_upload_attachmentsChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLogoChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 8);
    \u0275\u0275element(3, "app-input", 9)(4, "app-input", 10)(5, "app-input", 11)(6, "app-input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 13)(8, "label", 14);
    \u0275\u0275text(9, "Bill footer");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "textarea", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 16)(12, "app-button", 17);
    \u0275\u0275text(13, " Save company profile ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275property("multiple", false)("maxSizeMb", 10)("linkedId", ctx_r1.profileId() ?? void 0)("existingAttachments", ctx_r1.logoAttachments());
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("error", ctx_r1.getError("name"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r1.getError("phone"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r1.getError("email"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r1.getError("address"));
    \u0275\u0275advance(6);
    \u0275\u0275property("loading", ctx_r1.saving())("disabled", ctx_r1.saving());
  }
}
var CompanyProfileComponent = class _CompanyProfileComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.profileId = signal(null, ...ngDevMode ? [{ debugName: "profileId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.logoUrl = signal("", ...ngDevMode ? [{ debugName: "logoUrl" }] : (
      /* istanbul ignore next */
      []
    ));
    this.logoAttachments = signal([], ...ngDevMode ? [{ debugName: "logoAttachments" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required]],
      phone: [""],
      email: ["", [Validators.email]],
      address: [""],
      billFooter: [""]
    });
  }
  ngOnInit() {
    this.loadProfile();
  }
  loadProfile() {
    this.loading.set(true);
    this.setupService.getCompanyProfiles({ pageSize: 10 }).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        const active = list.find((item) => item.isActive) ?? list[0];
        if (active) {
          this.profileId.set(active._id);
          this.setLogoFromUrl(active.logoUrl ?? "");
          this.form.patchValue({
            name: active.name ?? "",
            phone: active.phone ?? "",
            email: active.email ?? "",
            address: active.address ?? "",
            billFooter: active.billFooter ?? ""
          });
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load company profile.");
      }
    });
  }
  getError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    if (control.hasError("email")) {
      return "Enter a valid email address.";
    }
    return "";
  }
  onLogoChange(attachments) {
    const first = attachments[0];
    this.logoUrl.set(first?.url ?? "");
    this.logoAttachments.set(attachments);
  }
  setLogoFromUrl(url) {
    const trimmed = url.trim();
    this.logoUrl.set(trimmed);
    this.logoAttachments.set(trimmed ? [
      {
        originalName: "Company logo",
        url: trimmed,
        mimeType: "image/png",
        size: 0
      }
    ] : []);
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload = {
      name: raw.name.trim(),
      logoUrl: this.logoUrl(),
      phone: raw.phone.trim(),
      address: raw.address.trim(),
      billFooter: raw.billFooter.trim()
    };
    const trimmedEmail = raw.email.trim();
    if (trimmedEmail) {
      payload.email = trimmedEmail;
    }
    this.saving.set(true);
    const id = this.profileId();
    const request$ = id ? this.setupService.updateCompanyProfile(id, payload) : this.setupService.addCompanyProfile(payload);
    request$.subscribe({
      next: (res) => {
        if (res.data?._id) {
          this.profileId.set(res.data._id);
        }
        this.saving.set(false);
        this.uiService.success("Company profile saved.");
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to save company profile.");
      }
    });
  }
  static {
    this.\u0275fac = function CompanyProfileComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CompanyProfileComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompanyProfileComponent, selectors: [["app-company-profile"]], decls: 8, vars: 1, consts: [[1, "settings-card"], [1, "settings-card__header"], [1, "settings-card__title"], [1, "settings-card__subtitle"], [1, "settings-card__loading"], ["novalidate", "", 1, "company-form", 3, "formGroup"], ["novalidate", "", 1, "company-form", 3, "ngSubmit", "formGroup"], ["label", "Company logo", "hint", "JPG, PNG, or WEBP up to 10 MB. Shown in the top bar and on printed bills.", "accept", "image/jpeg,image/png,image/webp", "linkedModule", "company-profile", 3, "attachmentsChange", "multiple", "maxSizeMb", "linkedId", "existingAttachments"], [1, "company-form__grid"], ["label", "Company name", "placeholder", "e.g. MedLine Surgical Ltd.", "formControlName", "name", 3, "required", "error"], ["label", "Phone", "type", "tel", "placeholder", "e.g. +880 1700-000000", "formControlName", "phone", 3, "error"], ["label", "Email", "type", "email", "placeholder", "accounts@company.com", "formControlName", "email", 3, "error"], ["label", "Address", "placeholder", "Office / warehouse address", "formControlName", "address", 3, "error"], [1, "company-form__field"], ["for", "bill-footer", 1, "company-form__label"], ["id", "bill-footer", "rows", "3", "placeholder", "Terms, thank-you note, or bank details shown at the bottom of bills", "formControlName", "billFooter", 1, "company-form__textarea"], [1, "company-form__actions"], ["type", "submit", "variant", "primary", 3, "loading", "disabled"]], template: function CompanyProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Company profile");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, " Business identity and footer text printed on invoices and delivery challans. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, CompanyProfileComponent_Conditional_6_Template, 2, 0, "p", 4)(7, CompanyProfileComponent_Conditional_7_Template, 14, 12, "form", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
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
      InputComponent,
      ButtonComponent,
      FileUploadComponent
    ], styles: ["\n.settings-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-5);\n}\n.settings-card__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.settings-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-h2, 16px);\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-card__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.settings-card__loading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.company-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.company-form__logo-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n}\n.company-form__logo-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.company-form__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.company-form__upload-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-muted);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  cursor: not-allowed;\n  opacity: 0.7;\n}\n.company-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.company-form__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.company-form__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.company-form__textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.company-form__textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.company-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  padding-top: var(--space-2);\n}\n@media (max-width: 767px) {\n  .company-form__logo-box[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .company-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=company-profile.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompanyProfileComponent, [{
    type: Component,
    args: [{ selector: "app-company-profile", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      InputComponent,
      ButtonComponent,
      FileUploadComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="settings-card">
  <div class="settings-card__header">
    <h2 class="settings-card__title">Company profile</h2>
    <p class="settings-card__subtitle">
      Business identity and footer text printed on invoices and delivery challans.
    </p>
  </div>

  @if (loading()) {
    <p class="settings-card__loading">Loading company profile...</p>
  } @else {
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="company-form" novalidate>
      <app-file-upload
        label="Company logo"
        hint="JPG, PNG, or WEBP up to 10 MB. Shown in the top bar and on printed bills."
        accept="image/jpeg,image/png,image/webp"
        [multiple]="false"
        [maxSizeMb]="10"
        linkedModule="company-profile"
        [linkedId]="profileId() ?? undefined"
        [existingAttachments]="logoAttachments()"
        (attachmentsChange)="onLogoChange($event)"
      />

      <div class="company-form__grid">
        <app-input
          label="Company name"
          placeholder="e.g. MedLine Surgical Ltd."
          [required]="true"
          [error]="getError('name')"
          formControlName="name"
        />

        <app-input
          label="Phone"
          type="tel"
          placeholder="e.g. +880 1700-000000"
          [error]="getError('phone')"
          formControlName="phone"
        />

        <app-input
          label="Email"
          type="email"
          placeholder="accounts@company.com"
          [error]="getError('email')"
          formControlName="email"
        />

        <app-input
          label="Address"
          placeholder="Office / warehouse address"
          [error]="getError('address')"
          formControlName="address"
        />
      </div>

      <div class="company-form__field">
        <label class="company-form__label" for="bill-footer">Bill footer</label>
        <textarea
          id="bill-footer"
          rows="3"
          class="company-form__textarea"
          placeholder="Terms, thank-you note, or bank details shown at the bottom of bills"
          formControlName="billFooter"
        ></textarea>
      </div>

      <div class="company-form__actions">
        <app-button
          type="submit"
          variant="primary"
          [loading]="saving()"
          [disabled]="saving()"
        >
          Save company profile
        </app-button>
      </div>
    </form>
  }
</div>
`, styles: ["/* src/app/pages/settings/company-profile/company-profile.component.scss */\n.settings-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-5);\n}\n.settings-card__header {\n  margin-bottom: var(--space-4);\n}\n.settings-card__title {\n  margin: 0;\n  font-size: var(--font-size-h2, 16px);\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-card__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.settings-card__loading {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.company-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.company-form__logo-box {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n}\n.company-form__logo-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.company-form__hint {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.company-form__upload-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-muted);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  cursor: not-allowed;\n  opacity: 0.7;\n}\n.company-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.company-form__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.company-form__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.company-form__textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.company-form__textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.company-form__actions {\n  display: flex;\n  justify-content: flex-end;\n  padding-top: var(--space-2);\n}\n@media (max-width: 767px) {\n  .company-form__logo-box {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .company-form__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=company-profile.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompanyProfileComponent, { className: "CompanyProfileComponent", filePath: "src/app/pages/settings/company-profile/company-profile.component.ts", lineNumber: 41 });
})();

// src/app/pages/settings/document-numbering/document-numbering.component.ts
var _c0 = ["docTypeTpl"];
var _c1 = ["previewTpl"];
var _c2 = ["statusTpl"];
var _c3 = ["actionsTpl"];
function DocumentNumberingComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 11);
    \u0275\u0275listener("clicked", function DocumentNumberingComponent_Conditional_7_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "lucide-icon", 12);
    \u0275\u0275text(2, " Add numbering rule ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function DocumentNumberingComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 13);
    \u0275\u0275listener("ngSubmit", function DocumentNumberingComponent_Conditional_8_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(1, "h3", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15);
    \u0275\u0275element(4, "app-select", 16)(5, "app-input", 17)(6, "app-input", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 19)(8, "span", 20);
    \u0275\u0275text(9, "Next number preview:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "code", 21);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 22)(13, "app-button", 23);
    \u0275\u0275listener("clicked", function DocumentNumberingComponent_Conditional_8_Template_app_button_clicked_13_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeForm());
    });
    \u0275\u0275text(14, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-button", 24);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Edit numbering rule" : "New numbering rule", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("disabled", !!ctx_r1.editingId())("options", ctx_r1.editingId() ? ctx_r1.allDocTypeOptions : ctx_r1.availableDocTypes())("error", ctx_r1.getError("docType"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.getError("prefix"));
    \u0275\u0275advance();
    \u0275\u0275property("min", 1)("max", 12)("required", true)("error", ctx_r1.getError("padding"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.livePreview());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r1.saving())("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Update" : "Create", " ");
  }
}
function DocumentNumberingComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.docTypeLabel(row_r4.docType));
  }
}
function DocumentNumberingComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPreview(row_r5.prefix, row_r5.padding, ctx_r1.currentCounter(row_r5)));
  }
}
function DocumentNumberingComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275property("tone", row_r6.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r6.isActive ? "Active" : "Inactive", " ");
  }
}
function DocumentNumberingComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "button", 29);
    \u0275\u0275listener("click", function DocumentNumberingComponent_ng_template_16_Template_button_click_1_listener() {
      const row_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r8));
    });
    \u0275\u0275element(2, "lucide-icon", 12);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function DocumentNumberingComponent_ng_template_16_Template_button_click_5_listener() {
      const row_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive(row_r8));
    });
    \u0275\u0275element(6, "lucide-icon", 12);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", row_r8.isActive);
    \u0275\u0275property("title", row_r8.isActive ? "Deactivate" : "Activate");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r8.isActive ? ctx_r1.PowerOffIcon : ctx_r1.PowerIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r8.isActive ? "Deactivate" : "Activate");
  }
}
var DOCUMENT_TYPE_LABELS = {
  "purchase-order": "Purchase Order",
  "purchase-receipt": "Purchase Receipt",
  case: "Sales Case",
  invoice: "Invoice",
  challan: "Delivery Challan",
  quotation: "Quotation",
  receipt: "Payment Receipt",
  voucher: "Voucher"
};
var DOCUMENT_TYPE_OPTIONS = Object.keys(DOCUMENT_TYPE_LABELS).map((key) => ({
  label: DOCUMENT_TYPE_LABELS[key],
  value: key
}));
var DocumentNumberingComponent = class _DocumentNumberingComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.PowerIcon = Power;
    this.PowerOffIcon = PowerOff;
    this.allDocTypeOptions = DOCUMENT_TYPE_OPTIONS;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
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
    this.formOpen = signal(false, ...ngDevMode ? [{ debugName: "formOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingCounter = 0;
    this.form = this.fb.nonNullable.group({
      docType: ["", [Validators.required]],
      prefix: ["", [Validators.required]],
      padding: [4, [Validators.required, Validators.min(1), Validators.max(12)]]
    });
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      {
        key: "docType",
        label: "Document type",
        cellTemplate: this.docTypeTpl
      },
      { key: "prefix", label: "Prefix" },
      { key: "padding", label: "Padding", type: "number", align: "right" },
      {
        key: "preview",
        label: "Next number preview",
        cellTemplate: this.previewTpl
      },
      {
        key: "isActive",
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
    this.loadRows();
  }
  availableDocTypes() {
    const used = new Set(this.rows().map((r) => r.docType));
    return DOCUMENT_TYPE_OPTIONS.filter((opt) => !used.has(opt.value));
  }
  docTypeLabel(docType) {
    return DOCUMENT_TYPE_LABELS[docType] ?? docType;
  }
  currentCounter(row) {
    const values = Object.values(row.counters ?? {});
    if (values.length === 0) {
      return 0;
    }
    return Math.max(...values.map((v) => Number(v) || 0));
  }
  formatPreview(prefix, padding, lastCounter = 0) {
    const safePrefix = (prefix || "").trim().toUpperCase();
    const safePad = Math.min(12, Math.max(1, Number(padding) || 4));
    const next = String(lastCounter + 1).padStart(safePad, "0");
    return `${safePrefix}${next}`;
  }
  livePreview() {
    const raw = this.form.getRawValue();
    return this.formatPreview(raw.prefix, raw.padding, this.editingCounter);
  }
  loadRows() {
    this.loading.set(true);
    this.setupService.getDocumentNumbers({ pageSize: 100 }).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load document numbering.");
      }
    });
  }
  openCreate() {
    const first = this.availableDocTypes()[0]?.value ?? "";
    this.editingId.set(null);
    this.editingCounter = 0;
    this.form.reset({
      docType: first,
      prefix: "",
      padding: 4
    });
    this.formOpen.set(true);
  }
  openEdit(row) {
    this.editingId.set(row._id);
    this.editingCounter = this.currentCounter(row);
    this.form.reset({
      docType: row.docType,
      prefix: row.prefix,
      padding: row.padding
    });
    this.formOpen.set(true);
  }
  closeForm() {
    this.formOpen.set(false);
    this.editingId.set(null);
    this.editingCounter = 0;
  }
  getError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    if (control.hasError("min") || control.hasError("max")) {
      return "Must be between 1 and 12.";
    }
    return "";
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const id = this.editingId();
    this.saving.set(true);
    const request$ = id ? this.setupService.updateDocumentNumber(id, {
      prefix: raw.prefix.trim().toUpperCase(),
      padding: Number(raw.padding)
    }) : this.setupService.addDocumentNumber({
      docType: raw.docType,
      prefix: raw.prefix.trim().toUpperCase(),
      padding: Number(raw.padding)
    });
    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.uiService.success(id ? "Numbering rule updated." : "Numbering rule created.");
        this.loadRows();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to save numbering rule.");
      }
    });
  }
  toggleActive(row) {
    const nextActive = !row.isActive;
    const actionLabel = nextActive ? "Activate" : "Deactivate";
    this.uiService.confirm({
      title: `${actionLabel} numbering rule`,
      message: `${actionLabel} numbering for ${this.docTypeLabel(row.docType)}?`,
      confirmLabel: actionLabel,
      tone: nextActive ? "primary" : "danger"
    }).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.setupService.setDocumentNumberActive(row._id, nextActive).subscribe({
        next: () => {
          this.uiService.success(`Numbering rule ${nextActive ? "activated" : "deactivated"}.`);
          this.loadRows();
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Failed to update status.");
        }
      });
    });
  }
  static {
    this.\u0275fac = function DocumentNumberingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocumentNumberingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentNumberingComponent, selectors: [["app-document-numbering"]], viewQuery: function DocumentNumberingComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.docTypeTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.previewTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 18, vars: 5, consts: [["docTypeTpl", ""], ["previewTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "settings-section"], [1, "settings-section__bar"], [1, "settings-section__title"], [1, "settings-section__subtitle"], ["variant", "primary"], ["novalidate", "", 1, "inline-form-card", 3, "formGroup"], ["emptyTitle", "No numbering rules", "emptyMessage", "Add document numbering rules to configure prefixes and padding.", 3, "columns", "rows", "loading"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["novalidate", "", 1, "inline-form-card", 3, "ngSubmit", "formGroup"], [1, "inline-form-card__title"], [1, "inline-form-card__grid"], ["label", "Document type", "placeholder", "Select document type", "formControlName", "docType", 3, "required", "disabled", "options", "error"], ["label", "Prefix", "placeholder", "e.g. INV-", "formControlName", "prefix", 3, "required", "error"], ["label", "Padding (digits)", "type", "number", "formControlName", "padding", 3, "min", "max", "required", "error"], [1, "preview-line"], [1, "preview-line__label"], [1, "preview-line__code"], [1, "inline-form-card__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading", "disabled"], [1, "doc-type-name"], [1, "preview-code"], [3, "tone"], [1, "row-actions"], ["type", "button", "title", "Edit", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function DocumentNumberingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div")(3, "h2", 6);
        \u0275\u0275text(4, "Document numbering");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 7);
        \u0275\u0275text(6, " Configure prefixes and zero-padding for generated document numbers. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, DocumentNumberingComponent_Conditional_7_Template, 3, 2, "app-button", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, DocumentNumberingComponent_Conditional_8_Template, 17, 17, "form", 9);
        \u0275\u0275element(9, "app-data-table", 10);
        \u0275\u0275template(10, DocumentNumberingComponent_ng_template_10_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, DocumentNumberingComponent_ng_template_12_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(14, DocumentNumberingComponent_ng_template_14_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(16, DocumentNumberingComponent_ng_template_16_Template, 9, 8, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(!ctx.formOpen() && ctx.availableDocTypes().length > 0 ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.formOpen() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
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
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DataTableComponent,
      BadgeComponent
    ], styles: ["\n.settings-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-section__bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.settings-section__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-section__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.inline-form-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.inline-form-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.inline-form-card__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.preview-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n}\n.preview-line__label[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.preview-line__code[_ngcontent-%COMP%], \n.preview-code[_ngcontent-%COMP%] {\n  padding: 2px var(--space-2);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  color: var(--color-ink);\n}\n.doc-type-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.inline-form-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .inline-form-card__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .row-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=document-numbering.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentNumberingComponent, [{
    type: Component,
    args: [{ selector: "app-document-numbering", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DataTableComponent,
      BadgeComponent
    ], template: `
    <div class="settings-section">
      <div class="settings-section__bar">
        <div>
          <h2 class="settings-section__title">Document numbering</h2>
          <p class="settings-section__subtitle">
            Configure prefixes and zero-padding for generated document numbers.
          </p>
        </div>
        @if (!formOpen() && availableDocTypes().length > 0) {
          <app-button variant="primary" (clicked)="openCreate()">
            <lucide-icon [img]="PlusIcon" [size]="16" />
            Add numbering rule
          </app-button>
        }
      </div>

      @if (formOpen()) {
        <form
          [formGroup]="form"
          (ngSubmit)="onSubmit()"
          class="inline-form-card"
          novalidate
        >
          <h3 class="inline-form-card__title">
            {{ editingId() ? 'Edit numbering rule' : 'New numbering rule' }}
          </h3>

          <div class="inline-form-card__grid">
            <app-select
              label="Document type"
              placeholder="Select document type"
              [required]="true"
              [disabled]="!!editingId()"
              [options]="editingId() ? allDocTypeOptions : availableDocTypes()"
              [error]="getError('docType')"
              formControlName="docType"
            />
            <app-input
              label="Prefix"
              placeholder="e.g. INV-"
              [required]="true"
              [error]="getError('prefix')"
              formControlName="prefix"
            />
            <app-input
              label="Padding (digits)"
              type="number"
              [min]="1"
              [max]="12"
              [required]="true"
              [error]="getError('padding')"
              formControlName="padding"
            />
          </div>

          <div class="preview-line">
            <span class="preview-line__label">Next number preview:</span>
            <code class="preview-line__code">{{ livePreview() }}</code>
          </div>

          <div class="inline-form-card__actions">
            <app-button
              type="button"
              variant="secondary"
              [disabled]="saving()"
              (clicked)="closeForm()"
            >
              Cancel
            </app-button>
            <app-button
              type="submit"
              variant="primary"
              [loading]="saving()"
              [disabled]="saving()"
            >
              {{ editingId() ? 'Update' : 'Create' }}
            </app-button>
          </div>
        </form>
      }

      <app-data-table
        [columns]="columns"
        [rows]="rows()"
        [loading]="loading()"
        emptyTitle="No numbering rules"
        emptyMessage="Add document numbering rules to configure prefixes and padding."
      />

      <ng-template #docTypeTpl let-row>
        <span class="doc-type-name">{{ docTypeLabel(row.docType) }}</span>
      </ng-template>

      <ng-template #previewTpl let-row>
        <code class="preview-code">{{ formatPreview(row.prefix, row.padding, currentCounter(row)) }}</code>
      </ng-template>

      <ng-template #statusTpl let-row>
        <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
          {{ row.isActive ? 'Active' : 'Inactive' }}
        </app-badge>
      </ng-template>

      <ng-template #actionsTpl let-row>
        <div class="row-actions">
          <button
            type="button"
            class="icon-btn"
            title="Edit"
            (click)="openEdit(row)"
          >
            <lucide-icon [img]="PencilIcon" [size]="14" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            class="icon-btn"
            [class.icon-btn--danger]="row.isActive"
            [title]="row.isActive ? 'Deactivate' : 'Activate'"
            (click)="toggleActive(row)"
          >
            <lucide-icon [img]="row.isActive ? PowerOffIcon : PowerIcon" [size]="14" />
            <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
          </button>
        </div>
      </ng-template>
    </div>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;0e52a6c082e3d51384fb193b6e1d7349597d887f9c346de44fea32eaf3041a98;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/settings/document-numbering/document-numbering.component.ts */\n.settings-section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-section__bar {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.settings-section__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-section__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.inline-form-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.inline-form-card__title {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.inline-form-card__grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.preview-line {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n}\n.preview-line__label {\n  color: var(--color-muted);\n}\n.preview-line__code,\n.preview-code {\n  padding: 2px var(--space-2);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  color: var(--color-ink);\n}\n.doc-type-name {\n  font-weight: 500;\n}\n.inline-form-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .inline-form-card__grid {\n    grid-template-columns: 1fr;\n  }\n  .row-actions {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=document-numbering.component.css.map */\n"] }]
  }], null, { docTypeTpl: [{
    type: ViewChild,
    args: ["docTypeTpl", { static: true }]
  }], previewTpl: [{
    type: ViewChild,
    args: ["previewTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentNumberingComponent, { className: "DocumentNumberingComponent", filePath: "src/app/pages/settings/document-numbering/document-numbering.component.ts", lineNumber: 327 });
})();

// src/app/pages/settings/financial-year/financial-year.component.ts
var _c02 = ["currentTpl"];
var _c12 = ["statusTpl"];
var _c22 = ["actionsTpl"];
function FinancialYearComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 10);
    \u0275\u0275listener("clicked", function FinancialYearComponent_Conditional_7_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "lucide-icon", 11);
    \u0275\u0275text(2, " Add financial year ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function FinancialYearComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 12);
    \u0275\u0275listener("ngSubmit", function FinancialYearComponent_Conditional_8_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(1, "h3", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14);
    \u0275\u0275element(4, "app-input", 15)(5, "app-date-input", 16)(6, "app-date-input", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 18);
    \u0275\u0275element(8, "input", 19);
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Set as current financial year");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 20)(12, "app-button", 21);
    \u0275\u0275listener("clicked", function FinancialYearComponent_Conditional_8_Template_app_button_clicked_12_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeForm());
    });
    \u0275\u0275text(13, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "app-button", 22);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Edit financial year" : "New financial year", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("error", ctx_r1.getError("name"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.getError("start"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.getError("end") || ctx_r1.dateRangeError());
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r1.saving())("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Update" : "Create", " ");
  }
}
function FinancialYearComponent_ng_template_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 23);
    \u0275\u0275text(1, "Current");
    \u0275\u0275elementEnd();
  }
}
function FinancialYearComponent_ng_template_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function FinancialYearComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FinancialYearComponent_ng_template_10_Conditional_0_Template, 2, 0, "app-badge", 23)(1, FinancialYearComponent_ng_template_10_Conditional_1_Template, 2, 0, "span", 24);
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275conditional(row_r4.isCurrent ? 0 : 1);
  }
}
function FinancialYearComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 25);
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
function FinancialYearComponent_ng_template_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function FinancialYearComponent_ng_template_14_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const row_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setAsCurrent(row_r8));
    });
    \u0275\u0275element(1, "lucide-icon", 11);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Set as current");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.StarIcon)("size", 14);
  }
}
function FinancialYearComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275conditionalCreate(1, FinancialYearComponent_ng_template_14_Conditional_1_Template, 4, 2, "button", 27);
    \u0275\u0275elementStart(2, "button", 28);
    \u0275\u0275listener("click", function FinancialYearComponent_ng_template_14_Template_button_click_2_listener() {
      const row_r8 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r8));
    });
    \u0275\u0275element(3, "lucide-icon", 11);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 29);
    \u0275\u0275listener("click", function FinancialYearComponent_ng_template_14_Template_button_click_6_listener() {
      const row_r8 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive(row_r8));
    });
    \u0275\u0275element(7, "lucide-icon", 11);
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(!row_r8.isCurrent && row_r8.isActive ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", row_r8.isActive);
    \u0275\u0275property("title", row_r8.isActive ? "Deactivate" : "Activate");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r8.isActive ? ctx_r1.PowerOffIcon : ctx_r1.PowerIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r8.isActive ? "Deactivate" : "Activate");
  }
}
var FinancialYearComponent = class _FinancialYearComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.StarIcon = Star;
    this.PowerIcon = Power;
    this.PowerOffIcon = PowerOff;
    this.CheckIcon = CircleCheck;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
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
    this.formOpen = signal(false, ...ngDevMode ? [{ debugName: "formOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dateRangeError = signal("", ...ngDevMode ? [{ debugName: "dateRangeError" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required]],
      start: ["", [Validators.required]],
      end: ["", [Validators.required]],
      isCurrent: [false]
    });
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      { key: "name", label: "Financial year" },
      { key: "start", label: "Start date", type: "date" },
      { key: "end", label: "End date", type: "date" },
      {
        key: "isCurrent",
        label: "Current",
        cellTemplate: this.currentTpl
      },
      {
        key: "isActive",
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
    this.loadRows();
  }
  loadRows() {
    this.loading.set(true);
    this.setupService.getFinancialYears({ pageSize: 100 }).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load financial years.");
      }
    });
  }
  openCreate() {
    this.editingId.set(null);
    this.dateRangeError.set("");
    this.form.reset({
      name: "",
      start: "",
      end: "",
      isCurrent: false
    });
    this.formOpen.set(true);
  }
  openEdit(row) {
    this.editingId.set(row._id);
    this.dateRangeError.set("");
    this.form.reset({
      name: row.name,
      start: this.toDateInput(row.start),
      end: this.toDateInput(row.end),
      isCurrent: Boolean(row.isCurrent)
    });
    this.formOpen.set(true);
  }
  closeForm() {
    this.formOpen.set(false);
    this.editingId.set(null);
    this.dateRangeError.set("");
  }
  getError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    return "";
  }
  onSubmit() {
    this.dateRangeError.set("");
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    if (new Date(raw.start) >= new Date(raw.end)) {
      this.dateRangeError.set("End date must be after start date.");
      return;
    }
    const payload = {
      name: raw.name.trim(),
      start: raw.start,
      end: raw.end,
      isCurrent: raw.isCurrent
    };
    this.saving.set(true);
    const id = this.editingId();
    const request$ = id ? this.setupService.updateFinancialYear(id, payload) : this.setupService.addFinancialYear(payload);
    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.uiService.success(id ? "Financial year updated." : "Financial year created.");
        this.loadRows();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Failed to save financial year.");
      }
    });
  }
  setAsCurrent(row) {
    this.setupService.updateFinancialYear(row._id, { isCurrent: true }).subscribe({
      next: () => {
        this.uiService.success(`${row.name} set as current financial year.`);
        this.loadRows();
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Failed to update current financial year.");
      }
    });
  }
  toggleActive(row) {
    const nextActive = !row.isActive;
    const actionLabel = nextActive ? "Activate" : "Deactivate";
    this.uiService.confirm({
      title: `${actionLabel} financial year`,
      message: `${actionLabel} "${row.name}"?`,
      confirmLabel: actionLabel,
      tone: nextActive ? "primary" : "danger"
    }).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.setupService.setFinancialYearActive(row._id, nextActive).subscribe({
        next: () => {
          this.uiService.success(`Financial year ${nextActive ? "activated" : "deactivated"}.`);
          this.loadRows();
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Failed to update status.");
        }
      });
    });
  }
  toDateInput(value) {
    if (!value) {
      return "";
    }
    return value.slice(0, 10);
  }
  static {
    this.\u0275fac = function FinancialYearComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FinancialYearComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FinancialYearComponent, selectors: [["app-financial-year"]], viewQuery: function FinancialYearComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 7)(_c12, 7)(_c22, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.currentTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 16, vars: 5, consts: [["currentTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "settings-section"], [1, "settings-section__bar"], [1, "settings-section__title"], [1, "settings-section__subtitle"], ["variant", "primary"], ["novalidate", "", 1, "inline-form-card", 3, "formGroup"], ["emptyTitle", "No financial years", "emptyMessage", "Add a financial year to organize document numbering and reports.", 3, "columns", "rows", "loading"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["novalidate", "", 1, "inline-form-card", 3, "ngSubmit", "formGroup"], [1, "inline-form-card__title"], [1, "inline-form-card__grid"], ["label", "Name", "placeholder", "e.g. FY 2026-27", "formControlName", "name", 3, "required", "error"], ["label", "Start date", "formControlName", "start", 3, "required", "error"], ["label", "End date", "formControlName", "end", 3, "required", "error"], [1, "inline-form-card__checkbox"], ["type", "checkbox", "formControlName", "isCurrent"], [1, "inline-form-card__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading", "disabled"], ["tone", "accent"], [1, "muted-dash"], [3, "tone"], [1, "row-actions"], ["type", "button", "title", "Set as current", 1, "icon-btn", "icon-btn--accent"], ["type", "button", "title", "Edit", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"], ["type", "button", "title", "Set as current", 1, "icon-btn", "icon-btn--accent", 3, "click"]], template: function FinancialYearComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div")(3, "h2", 5);
        \u0275\u0275text(4, "Financial years");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 6);
        \u0275\u0275text(6, " Define accounting periods and mark the active financial year for document numbering. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, FinancialYearComponent_Conditional_7_Template, 3, 2, "app-button", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, FinancialYearComponent_Conditional_8_Template, 16, 12, "form", 8);
        \u0275\u0275element(9, "app-data-table", 9);
        \u0275\u0275template(10, FinancialYearComponent_ng_template_10_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, FinancialYearComponent_ng_template_12_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(14, FinancialYearComponent_ng_template_14_Template, 10, 9, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(!ctx.formOpen() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.formOpen() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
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
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      InputComponent,
      DateInputComponent,
      DataTableComponent,
      BadgeComponent
    ], styles: ["\n.settings-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-section__bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.settings-section__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-section__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.inline-form-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.inline-form-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.inline-form-card__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.inline-form-card__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.inline-form-card__checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--color-accent);\n}\n.inline-form-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.muted-dash[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--accent[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.35);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .inline-form-card__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .row-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=financial-year.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialYearComponent, [{
    type: Component,
    args: [{ selector: "app-financial-year", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      ButtonComponent,
      InputComponent,
      DateInputComponent,
      DataTableComponent,
      BadgeComponent
    ], template: `
    <div class="settings-section">
      <div class="settings-section__bar">
        <div>
          <h2 class="settings-section__title">Financial years</h2>
          <p class="settings-section__subtitle">
            Define accounting periods and mark the active financial year for document numbering.
          </p>
        </div>
        @if (!formOpen()) {
          <app-button variant="primary" (clicked)="openCreate()">
            <lucide-icon [img]="PlusIcon" [size]="16" />
            Add financial year
          </app-button>
        }
      </div>

      @if (formOpen()) {
        <form
          [formGroup]="form"
          (ngSubmit)="onSubmit()"
          class="inline-form-card"
          novalidate
        >
          <h3 class="inline-form-card__title">
            {{ editingId() ? 'Edit financial year' : 'New financial year' }}
          </h3>

          <div class="inline-form-card__grid">
            <app-input
              label="Name"
              placeholder="e.g. FY 2026-27"
              [required]="true"
              [error]="getError('name')"
              formControlName="name"
            />
            <app-date-input
              label="Start date"
              [required]="true"
              [error]="getError('start')"
              formControlName="start"
            />
            <app-date-input
              label="End date"
              [required]="true"
              [error]="getError('end') || dateRangeError()"
              formControlName="end"
            />
          </div>

          <label class="inline-form-card__checkbox">
            <input type="checkbox" formControlName="isCurrent" />
            <span>Set as current financial year</span>
          </label>

          <div class="inline-form-card__actions">
            <app-button
              type="button"
              variant="secondary"
              [disabled]="saving()"
              (clicked)="closeForm()"
            >
              Cancel
            </app-button>
            <app-button
              type="submit"
              variant="primary"
              [loading]="saving()"
              [disabled]="saving()"
            >
              {{ editingId() ? 'Update' : 'Create' }}
            </app-button>
          </div>
        </form>
      }

      <app-data-table
        [columns]="columns"
        [rows]="rows()"
        [loading]="loading()"
        emptyTitle="No financial years"
        emptyMessage="Add a financial year to organize document numbering and reports."
      />

      <ng-template #currentTpl let-row>
        @if (row.isCurrent) {
          <app-badge tone="accent">Current</app-badge>
        } @else {
          <span class="muted-dash">\u2014</span>
        }
      </ng-template>

      <ng-template #statusTpl let-row>
        <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
          {{ row.isActive ? 'Active' : 'Inactive' }}
        </app-badge>
      </ng-template>

      <ng-template #actionsTpl let-row>
        <div class="row-actions">
          @if (!row.isCurrent && row.isActive) {
            <button
              type="button"
              class="icon-btn icon-btn--accent"
              title="Set as current"
              (click)="setAsCurrent(row)"
            >
              <lucide-icon [img]="StarIcon" [size]="14" />
              <span>Set as current</span>
            </button>
          }

          <button
            type="button"
            class="icon-btn"
            title="Edit"
            (click)="openEdit(row)"
          >
            <lucide-icon [img]="PencilIcon" [size]="14" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            class="icon-btn"
            [class.icon-btn--danger]="row.isActive"
            [title]="row.isActive ? 'Deactivate' : 'Activate'"
            (click)="toggleActive(row)"
          >
            <lucide-icon [img]="row.isActive ? PowerOffIcon : PowerIcon" [size]="14" />
            <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
          </button>
        </div>
      </ng-template>
    </div>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;b53474aa64c082b5a718c456ab5b3d8adad05553c8c313ae7152ea23d55c4b41;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/settings/financial-year/financial-year.component.ts */\n.settings-section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-section__bar {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.settings-section__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-section__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.inline-form-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.inline-form-card__title {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.inline-form-card__grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.inline-form-card__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.inline-form-card__checkbox input {\n  accent-color: var(--color-accent);\n}\n.inline-form-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.muted-dash {\n  color: var(--color-muted);\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--accent {\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.35);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .inline-form-card__grid {\n    grid-template-columns: 1fr;\n  }\n  .row-actions {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=financial-year.component.css.map */\n"] }]
  }], null, { currentTpl: [{
    type: ViewChild,
    args: ["currentTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FinancialYearComponent, { className: "FinancialYearComponent", filePath: "src/app/pages/settings/financial-year/financial-year.component.ts", lineNumber: 312 });
})();

// src/app/pages/settings/simple-lists/simple-lists.component.ts
var _c03 = ["kindTpl"];
var _c13 = ["defaultTpl"];
var _c23 = ["statusTpl"];
var _c32 = ["actionsTpl"];
function SimpleListsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 11);
    \u0275\u0275listener("clicked", function SimpleListsComponent_Conditional_7_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "lucide-icon", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.meta.addLabel, " ");
  }
}
function SimpleListsComponent_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 17);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("required", true)("error", ctx_r1.getError("shortName"));
  }
}
function SimpleListsComponent_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-select", 18);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("required", true)("options", ctx_r1.paymentKindOptions)("error", ctx_r1.getError("kind"));
  }
}
function SimpleListsComponent_Conditional_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 23)(1, "app-input", 24);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("required", true)("error", ctx_r1.getError("code"));
  }
}
function SimpleListsComponent_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 19);
    \u0275\u0275element(1, "input", 25);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Set as default warehouse");
    \u0275\u0275elementEnd()();
  }
}
function SimpleListsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 13);
    \u0275\u0275listener("ngSubmit", function SimpleListsComponent_Conditional_8_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(1, "h3", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15);
    \u0275\u0275element(4, "app-input", 16);
    \u0275\u0275conditionalCreate(5, SimpleListsComponent_Conditional_8_Conditional_5_Template, 1, 2, "app-input", 17);
    \u0275\u0275conditionalCreate(6, SimpleListsComponent_Conditional_8_Conditional_6_Template, 1, 3, "app-select", 18);
    \u0275\u0275conditionalCreate(7, SimpleListsComponent_Conditional_8_Conditional_7_Template, 2, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, SimpleListsComponent_Conditional_8_Conditional_8_Template, 4, 0, "label", 19);
    \u0275\u0275elementStart(9, "div", 20)(10, "app-button", 21);
    \u0275\u0275listener("clicked", function SimpleListsComponent_Conditional_8_Template_app_button_clicked_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeForm());
    });
    \u0275\u0275text(11, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "app-button", 22);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Edit " + ctx_r1.meta.singular : "New " + ctx_r1.meta.singular, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r1.mode === "units" ? "e.g. Piece" : ctx_r1.mode === "payment-methods" ? "e.g. bKash Merchant" : "e.g. Main Store")("required", true)("error", ctx_r1.getError("name"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mode === "units" ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mode === "payment-methods" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mode === "warehouses" ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mode === "warehouses" ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r1.saving())("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.editingId() ? "Update" : "Create", " ");
  }
}
function SimpleListsComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.kindLabel(row_r4.kind));
  }
}
function SimpleListsComponent_ng_template_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 27);
    \u0275\u0275text(1, "Default");
    \u0275\u0275elementEnd();
  }
}
function SimpleListsComponent_ng_template_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function SimpleListsComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SimpleListsComponent_ng_template_12_Conditional_0_Template, 2, 0, "app-badge", 27)(1, SimpleListsComponent_ng_template_12_Conditional_1_Template, 2, 0, "span", 28);
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275conditional(row_r5.isDefault ? 0 : 1);
  }
}
function SimpleListsComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275property("tone", row_r6.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r6.isActive ? "Active" : "Inactive", " ");
  }
}
function SimpleListsComponent_ng_template_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function SimpleListsComponent_ng_template_16_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const row_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setDefaultWarehouse(row_r9));
    });
    \u0275\u0275element(1, "lucide-icon", 12);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Set default");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.StarIcon)("size", 14);
  }
}
function SimpleListsComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275conditionalCreate(1, SimpleListsComponent_ng_template_16_Conditional_1_Template, 4, 2, "button", 31);
    \u0275\u0275elementStart(2, "button", 32);
    \u0275\u0275listener("click", function SimpleListsComponent_ng_template_16_Template_button_click_2_listener() {
      const row_r9 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r9));
    });
    \u0275\u0275element(3, "lucide-icon", 12);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 33);
    \u0275\u0275listener("click", function SimpleListsComponent_ng_template_16_Template_button_click_6_listener() {
      const row_r9 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive(row_r9));
    });
    \u0275\u0275element(7, "lucide-icon", 12);
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mode === "warehouses" && !row_r9.isDefault && row_r9.isActive ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 14);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", row_r9.isActive);
    \u0275\u0275property("title", row_r9.isActive ? "Deactivate" : "Activate");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r9.isActive ? ctx_r1.PowerOffIcon : ctx_r1.PowerIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r9.isActive ? "Deactivate" : "Activate");
  }
}
var MODE_META = {
  units: {
    title: "Units",
    subtitle: "Measurement units used for products (e.g. Piece, Box, Vial).",
    addLabel: "Add unit",
    singular: "unit",
    emptyTitle: "No units",
    emptyMessage: "Add a measurement unit to assign to products."
  },
  "payment-methods": {
    title: "Payment methods",
    subtitle: "Accepted payment methods for sales receipts, expenses, and supplier payments.",
    addLabel: "Add payment method",
    singular: "payment method",
    emptyTitle: "No payment methods",
    emptyMessage: "Add a payment method such as Cash, Bank, or Mobile."
  },
  warehouses: {
    title: "Warehouses",
    subtitle: "Storage locations for stock lots. One warehouse is marked as default.",
    addLabel: "Add warehouse",
    singular: "warehouse",
    emptyTitle: "No warehouses",
    emptyMessage: "Add at least one warehouse or store location."
  }
};
var PAYMENT_KIND_OPTIONS = [
  { label: "Cash", value: "cash" },
  { label: "Bank", value: "bank" },
  { label: "Mobile", value: "mobile" },
  { label: "Other", value: "other" }
];
var SimpleListsComponent = class _SimpleListsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.mode = "units";
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.StarIcon = Star;
    this.PowerIcon = Power;
    this.PowerOffIcon = PowerOff;
    this.paymentKindOptions = PAYMENT_KIND_OPTIONS;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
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
    this.formOpen = signal(false, ...ngDevMode ? [{ debugName: "formOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required]],
      shortName: [""],
      kind: ["cash"],
      code: [""],
      address: [""],
      isDefault: [false]
    });
    this.columns = [];
    this.initialized = false;
  }
  get meta() {
    return MODE_META[this.mode];
  }
  ngOnInit() {
    this.initialized = true;
    this.configureMode();
    this.loadRows();
  }
  ngOnChanges(changes) {
    if (changes["mode"] && this.initialized) {
      this.closeForm();
      this.configureMode();
      this.loadRows();
    }
  }
  configureMode() {
    const { shortName, kind, code } = this.form.controls;
    shortName.clearValidators();
    kind.clearValidators();
    code.clearValidators();
    if (this.mode === "units") {
      shortName.setValidators([Validators.required]);
      this.columns = [
        { key: "name", label: "Unit name" },
        { key: "shortName", label: "Short name" },
        { key: "isActive", label: "Status", cellTemplate: this.statusTpl },
        { key: "actions", label: "Actions", align: "right", cellTemplate: this.actionsTpl }
      ];
    } else if (this.mode === "payment-methods") {
      kind.setValidators([Validators.required]);
      this.columns = [
        { key: "name", label: "Method name" },
        { key: "kind", label: "Kind", cellTemplate: this.kindTpl },
        { key: "isActive", label: "Status", cellTemplate: this.statusTpl },
        { key: "actions", label: "Actions", align: "right", cellTemplate: this.actionsTpl }
      ];
    } else {
      code.setValidators([Validators.required]);
      this.columns = [
        { key: "name", label: "Warehouse" },
        { key: "code", label: "Code" },
        { key: "address", label: "Address", hideOnMobile: true },
        { key: "isDefault", label: "Default", cellTemplate: this.defaultTpl },
        { key: "isActive", label: "Status", cellTemplate: this.statusTpl },
        { key: "actions", label: "Actions", align: "right", cellTemplate: this.actionsTpl }
      ];
    }
    shortName.updateValueAndValidity({ emitEvent: false });
    kind.updateValueAndValidity({ emitEvent: false });
    code.updateValueAndValidity({ emitEvent: false });
  }
  kindLabel(kind) {
    return PAYMENT_KIND_OPTIONS.find((opt) => opt.value === kind)?.label ?? kind ?? "\u2014";
  }
  loadRows() {
    this.loading.set(true);
    let req$;
    if (this.mode === "units") {
      req$ = this.setupService.getUnits({ pageSize: 100 });
    } else if (this.mode === "payment-methods") {
      req$ = this.setupService.getPaymentMethods({ pageSize: 100 });
    } else {
      req$ = this.setupService.getWarehouses({ pageSize: 100 });
    }
    req$.subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || `Failed to load ${this.meta.title.toLowerCase()}.`);
      }
    });
  }
  openCreate() {
    this.editingId.set(null);
    this.form.reset({
      name: "",
      shortName: "",
      kind: "cash",
      code: "",
      address: "",
      isDefault: false
    });
    this.formOpen.set(true);
  }
  openEdit(row) {
    this.editingId.set(row._id);
    this.form.reset({
      name: row.name ?? "",
      shortName: row.shortName ?? "",
      kind: row.kind ?? "cash",
      code: row.code ?? "",
      address: row.address ?? "",
      isDefault: Boolean(row.isDefault)
    });
    this.formOpen.set(true);
  }
  closeForm() {
    this.formOpen.set(false);
    this.editingId.set(null);
  }
  getError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    return "";
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const id = this.editingId();
    this.saving.set(true);
    let request$;
    if (this.mode === "units") {
      const payload = {
        name: raw.name.trim(),
        shortName: raw.shortName.trim()
      };
      request$ = id ? this.setupService.updateUnit(id, payload) : this.setupService.addUnit(payload);
    } else if (this.mode === "payment-methods") {
      const payload = {
        name: raw.name.trim(),
        kind: raw.kind
      };
      request$ = id ? this.setupService.updatePaymentMethod(id, payload) : this.setupService.addPaymentMethod(payload);
    } else {
      const payload = {
        name: raw.name.trim(),
        code: raw.code.trim().toUpperCase(),
        address: raw.address.trim(),
        isDefault: raw.isDefault
      };
      request$ = id ? this.setupService.updateWarehouse(id, payload) : this.setupService.addWarehouse(payload);
    }
    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.uiService.success(`${this.capitalize(this.meta.singular)} ${id ? "updated" : "created"}.`);
        this.loadRows();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || `Failed to save ${this.meta.singular}.`);
      }
    });
  }
  setDefaultWarehouse(row) {
    if (this.mode !== "warehouses") {
      return;
    }
    this.setupService.updateWarehouse(row._id, { isDefault: true }).subscribe({
      next: () => {
        this.uiService.success(`${row.name} set as default warehouse.`);
        this.loadRows();
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Failed to set default warehouse.");
      }
    });
  }
  toggleActive(row) {
    const nextActive = !row.isActive;
    const actionLabel = nextActive ? "Activate" : "Deactivate";
    this.uiService.confirm({
      title: `${actionLabel} ${this.meta.singular}`,
      message: `${actionLabel} "${row.name}"?`,
      confirmLabel: actionLabel,
      tone: nextActive ? "primary" : "danger"
    }).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      let request$;
      if (this.mode === "units") {
        request$ = this.setupService.setUnitActive(row._id, nextActive);
      } else if (this.mode === "payment-methods") {
        request$ = this.setupService.setPaymentMethodActive(row._id, nextActive);
      } else {
        request$ = this.setupService.setWarehouseActive(row._id, nextActive);
      }
      request$.subscribe({
        next: () => {
          this.uiService.success(`${this.capitalize(this.meta.singular)} ${nextActive ? "activated" : "deactivated"}.`);
          this.loadRows();
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Failed to update status.");
        }
      });
    });
  }
  capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
  static {
    this.\u0275fac = function SimpleListsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SimpleListsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SimpleListsComponent, selectors: [["app-simple-lists"]], viewQuery: function SimpleListsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c03, 7)(_c13, 7)(_c23, 7)(_c32, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.defaultTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, inputs: { mode: "mode" }, features: [\u0275\u0275NgOnChangesFeature], decls: 18, vars: 9, consts: [["kindTpl", ""], ["defaultTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "settings-section"], [1, "settings-section__bar"], [1, "settings-section__title"], [1, "settings-section__subtitle"], ["variant", "primary"], ["novalidate", "", 1, "inline-form-card", 3, "formGroup"], [3, "columns", "rows", "loading", "emptyTitle", "emptyMessage"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["novalidate", "", 1, "inline-form-card", 3, "ngSubmit", "formGroup"], [1, "inline-form-card__title"], [1, "inline-form-card__grid"], ["label", "Name", "formControlName", "name", 3, "placeholder", "required", "error"], ["label", "Short name", "placeholder", "e.g. pcs", "formControlName", "shortName", 3, "required", "error"], ["label", "Kind", "formControlName", "kind", 3, "required", "options", "error"], [1, "inline-form-card__checkbox"], [1, "inline-form-card__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading", "disabled"], ["label", "Code", "placeholder", "e.g. MAIN", "formControlName", "code", 3, "required", "error"], ["label", "Address", "placeholder", "Location or floor", "formControlName", "address"], ["type", "checkbox", "formControlName", "isDefault"], ["tone", "neutral"], ["tone", "accent"], [1, "muted-dash"], [3, "tone"], [1, "row-actions"], ["type", "button", "title", "Set default", 1, "icon-btn", "icon-btn--accent"], ["type", "button", "title", "Edit", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"], ["type", "button", "title", "Set default", 1, "icon-btn", "icon-btn--accent", 3, "click"]], template: function SimpleListsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div")(3, "h2", 6);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 7);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, SimpleListsComponent_Conditional_7_Template, 3, 3, "app-button", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, SimpleListsComponent_Conditional_8_Template, 14, 13, "form", 9);
        \u0275\u0275element(9, "app-data-table", 10);
        \u0275\u0275template(10, SimpleListsComponent_ng_template_10_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, SimpleListsComponent_ng_template_12_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(14, SimpleListsComponent_ng_template_14_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(16, SimpleListsComponent_ng_template_16_Template, 10, 9, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.meta.title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.meta.subtitle);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.formOpen() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.formOpen() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading())("emptyTitle", ctx.meta.emptyTitle)("emptyMessage", ctx.meta.emptyMessage);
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
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DataTableComponent,
      BadgeComponent
    ], styles: ["\n.settings-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-section__bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.settings-section__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-section__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.inline-form-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.inline-form-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.inline-form-card__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.inline-form-card__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.inline-form-card__checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--color-accent);\n}\n.inline-form-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.muted-dash[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--accent[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.35);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .inline-form-card__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .row-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=simple-lists.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SimpleListsComponent, [{
    type: Component,
    args: [{ selector: "app-simple-lists", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DataTableComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="settings-section">
  <div class="settings-section__bar">
    <div>
      <h2 class="settings-section__title">{{ meta.title }}</h2>
      <p class="settings-section__subtitle">{{ meta.subtitle }}</p>
    </div>
    @if (!formOpen()) {
      <app-button variant="primary" (clicked)="openCreate()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        {{ meta.addLabel }}
      </app-button>
    }
  </div>

  @if (formOpen()) {
    <form
      [formGroup]="form"
      (ngSubmit)="onSubmit()"
      class="inline-form-card"
      novalidate
    >
      <h3 class="inline-form-card__title">
        {{ editingId() ? 'Edit ' + meta.singular : 'New ' + meta.singular }}
      </h3>

      <div class="inline-form-card__grid">
        <app-input
          label="Name"
          [placeholder]="
            mode === 'units'
              ? 'e.g. Piece'
              : mode === 'payment-methods'
                ? 'e.g. bKash Merchant'
                : 'e.g. Main Store'
          "
          [required]="true"
          [error]="getError('name')"
          formControlName="name"
        />

        @if (mode === 'units') {
          <app-input
            label="Short name"
            placeholder="e.g. pcs"
            [required]="true"
            [error]="getError('shortName')"
            formControlName="shortName"
          />
        }

        @if (mode === 'payment-methods') {
          <app-select
            label="Kind"
            [required]="true"
            [options]="paymentKindOptions"
            [error]="getError('kind')"
            formControlName="kind"
          />
        }

        @if (mode === 'warehouses') {
          <app-input
            label="Code"
            placeholder="e.g. MAIN"
            [required]="true"
            [error]="getError('code')"
            formControlName="code"
          />

          <app-input
            label="Address"
            placeholder="Location or floor"
            formControlName="address"
          />
        }
      </div>

      @if (mode === 'warehouses') {
        <label class="inline-form-card__checkbox">
          <input type="checkbox" formControlName="isDefault" />
          <span>Set as default warehouse</span>
        </label>
      }

      <div class="inline-form-card__actions">
        <app-button
          type="button"
          variant="secondary"
          [disabled]="saving()"
          (clicked)="closeForm()"
        >
          Cancel
        </app-button>
        <app-button
          type="submit"
          variant="primary"
          [loading]="saving()"
          [disabled]="saving()"
        >
          {{ editingId() ? 'Update' : 'Create' }}
        </app-button>
      </div>
    </form>
  }

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    [emptyTitle]="meta.emptyTitle"
    [emptyMessage]="meta.emptyMessage"
  />

  <ng-template #kindTpl let-row>
    <app-badge tone="neutral">{{ kindLabel(row.kind) }}</app-badge>
  </ng-template>

  <ng-template #defaultTpl let-row>
    @if (row.isDefault) {
      <app-badge tone="accent">Default</app-badge>
    } @else {
      <span class="muted-dash">\u2014</span>
    }
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="row-actions">
      @if (mode === 'warehouses' && !row.isDefault && row.isActive) {
        <button
          type="button"
          class="icon-btn icon-btn--accent"
          title="Set default"
          (click)="setDefaultWarehouse(row)"
        >
          <lucide-icon [img]="StarIcon" [size]="14" />
          <span>Set default</span>
        </button>
      }

      <button
        type="button"
        class="icon-btn"
        title="Edit"
        (click)="openEdit(row)"
      >
        <lucide-icon [img]="PencilIcon" [size]="14" />
        <span>Edit</span>
      </button>

      <button
        type="button"
        class="icon-btn"
        [class.icon-btn--danger]="row.isActive"
        [title]="row.isActive ? 'Deactivate' : 'Activate'"
        (click)="toggleActive(row)"
      >
        <lucide-icon [img]="row.isActive ? PowerOffIcon : PowerIcon" [size]="14" />
        <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
      </button>
    </div>
  </ng-template>
</div>
`, styles: ["/* src/app/pages/settings/simple-lists/simple-lists.component.scss */\n.settings-section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-section__bar {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.settings-section__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.settings-section__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.inline-form-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.inline-form-card__title {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.inline-form-card__grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.inline-form-card__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.inline-form-card__checkbox input {\n  accent-color: var(--color-accent);\n}\n.inline-form-card__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.muted-dash {\n  color: var(--color-muted);\n}\n.row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--accent {\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.35);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .inline-form-card__grid {\n    grid-template-columns: 1fr;\n  }\n  .row-actions {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=simple-lists.component.css.map */\n"] }]
  }], null, { mode: [{
    type: Input,
    args: [{ required: true }]
  }], kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], defaultTpl: [{
    type: ViewChild,
    args: ["defaultTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SimpleListsComponent, { className: "SimpleListsComponent", filePath: "src/app/pages/settings/simple-lists/simple-lists.component.ts", lineNumber: 116 });
})();

// src/app/pages/settings/settings.component.ts
function SettingsComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-company-profile");
  }
}
function SettingsComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-financial-year");
  }
}
function SettingsComponent_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-document-numbering");
  }
}
function SettingsComponent_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-simple-lists", 4);
  }
}
function SettingsComponent_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-simple-lists", 5);
  }
}
function SettingsComponent_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-simple-lists", 6);
  }
}
function SettingsComponent_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-alert-settings");
  }
}
function SettingsComponent_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-lot-fields");
  }
}
function SettingsComponent_Case_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-backup");
  }
}
function SettingsComponent_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettingsComponent_Case_12_Conditional_0_Template, 1, 0, "app-backup");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.isOwner() ? 0 : -1);
  }
}
var SettingsComponent = class _SettingsComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.isOwner = computed(() => this.authService.currentUser()?.role?.toLowerCase() === "owner", ...ngDevMode ? [{ debugName: "isOwner" }] : (
      /* istanbul ignore next */
      []
    ));
    this.baseTabs = [
      { id: "company", label: "Company" },
      { id: "financial-year", label: "Financial year" },
      { id: "numbering", label: "Numbering" },
      { id: "units", label: "Units" },
      { id: "payment-methods", label: "Payment methods" },
      { id: "warehouses", label: "Warehouses" },
      { id: "alerts", label: "Alerts" },
      { id: "lot-fields", label: "Lot fields" }
    ];
    this.tabs = computed(() => this.isOwner() ? [...this.baseTabs, { id: "backup", label: "Backup" }] : this.baseTabs, ...ngDevMode ? [{ debugName: "tabs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeTab = signal("company", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onTabChange(tabId) {
    this.activeTab.set(tabId);
  }
  static {
    this.\u0275fac = function SettingsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["app-settings"]], decls: 13, vars: 3, consts: [[1, "page"], ["title", "Settings", "subtitle", "Company profile, financial years, document numbering, units, payment methods, warehouses, and alerts"], [3, "tabChange", "tabs", "activeTab"], [1, "settings-content"], ["mode", "units"], ["mode", "payment-methods"], ["mode", "warehouses"]], template: function SettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0);
        \u0275\u0275element(1, "app-page-header", 1);
        \u0275\u0275elementStart(2, "app-tabs", 2);
        \u0275\u0275listener("tabChange", function SettingsComponent_Template_app_tabs_tabChange_2_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275conditionalCreate(4, SettingsComponent_Case_4_Template, 1, 0, "app-company-profile")(5, SettingsComponent_Case_5_Template, 1, 0, "app-financial-year")(6, SettingsComponent_Case_6_Template, 1, 0, "app-document-numbering")(7, SettingsComponent_Case_7_Template, 1, 0, "app-simple-lists", 4)(8, SettingsComponent_Case_8_Template, 1, 0, "app-simple-lists", 5)(9, SettingsComponent_Case_9_Template, 1, 0, "app-simple-lists", 6)(10, SettingsComponent_Case_10_Template, 1, 0, "app-alert-settings")(11, SettingsComponent_Case_11_Template, 1, 0, "app-lot-fields")(12, SettingsComponent_Case_12_Template, 1, 1);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs())("activeTab", ctx.activeTab());
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_2_0 = ctx.activeTab()) === "company" ? 4 : tmp_2_0 === "financial-year" ? 5 : tmp_2_0 === "numbering" ? 6 : tmp_2_0 === "units" ? 7 : tmp_2_0 === "payment-methods" ? 8 : tmp_2_0 === "warehouses" ? 9 : tmp_2_0 === "alerts" ? 10 : tmp_2_0 === "lot-fields" ? 11 : tmp_2_0 === "backup" ? 12 : -1);
      }
    }, dependencies: [
      CommonModule,
      PageHeaderComponent,
      TabsComponent,
      CompanyProfileComponent,
      FinancialYearComponent,
      DocumentNumberingComponent,
      SimpleListsComponent,
      AlertSettingsComponent,
      LotFieldsComponent,
      BackupComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-content[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n/*# sourceMappingURL=settings.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsComponent, [{
    type: Component,
    args: [{ selector: "app-settings", standalone: true, imports: [
      CommonModule,
      PageHeaderComponent,
      TabsComponent,
      CompanyProfileComponent,
      FinancialYearComponent,
      DocumentNumberingComponent,
      SimpleListsComponent,
      AlertSettingsComponent,
      LotFieldsComponent,
      BackupComponent
    ], template: `
    <section class="page">
      <app-page-header
        title="Settings"
        subtitle="Company profile, financial years, document numbering, units, payment methods, warehouses, and alerts"
      />

      <app-tabs
        [tabs]="tabs()"
        [activeTab]="activeTab()"
        (tabChange)="onTabChange($event)"
      />

      <div class="settings-content">
        @switch (activeTab()) {
          @case ('company') {
            <app-company-profile />
          }
          @case ('financial-year') {
            <app-financial-year />
          }
          @case ('numbering') {
            <app-document-numbering />
          }
          @case ('units') {
            <app-simple-lists mode="units" />
          }
          @case ('payment-methods') {
            <app-simple-lists mode="payment-methods" />
          }
          @case ('warehouses') {
            <app-simple-lists mode="warehouses" />
          }
          @case ('alerts') {
            <app-alert-settings />
          }
          @case ('lot-fields') {
            <app-lot-fields />
          }
          @case ('backup') {
            @if (isOwner()) {
              <app-backup />
            }
          }
        }
      </div>
    </section>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;9a42ecc2a5785b63ea6124cee7d3fa2bdba60c41d3ec31583dad6777fa2752ab;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/settings/settings.component.ts */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.settings-content {\n  min-width: 0;\n}\n/*# sourceMappingURL=settings.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "src/app/pages/settings/settings.component.ts", lineNumber: 100 });
})();
export {
  SettingsComponent
};
//# sourceMappingURL=chunk-K6RC5M6P.js.map
