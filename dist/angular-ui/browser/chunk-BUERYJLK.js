import {
  PERMISSION_ACTIONS,
  PERMISSION_MODULES,
  PermissionAdminService
} from "./chunk-IPPGWVQD.js";
import {
  TabsComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule,
  Save
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  RouterLink,
  RouterModule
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
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-3NNACKLW.js";

// src/app/pages/permission/permission-matrix/permission-matrix.component.ts
var _forTrack0 = ($index, $item) => $item.key;
function PermissionMatrixComponent_For_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(act_r1.label);
  }
}
function PermissionMatrixComponent_For_46_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 20)(1, "label", 21)(2, "input", 11);
    \u0275\u0275listener("change", function PermissionMatrixComponent_For_46_For_4_Template_input_change_2_listener($event) {
      const act_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const mod_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleAction(mod_r4.key, act_r3.key, $event.target.checked));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const act_r3 = ctx.$implicit;
    const mod_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r4.isChecked(mod_r4.key, act_r3.key))("disabled", ctx_r4.loading());
    \u0275\u0275attribute("aria-label", mod_r4.label + " " + act_r3.label);
  }
}
function PermissionMatrixComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, PermissionMatrixComponent_For_46_For_4_Template, 3, 3, "td", 20, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mod_r4 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mod_r4.label);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.actions);
  }
}
function createEmptyRoleState() {
  const modules = {};
  for (const mod of PERMISSION_MODULES) {
    modules[mod.key] = {
      view: false,
      create: false,
      edit: false,
      cancel: false,
      export: false
    };
  }
  return {
    modules,
    canSeeCost: false,
    canSeeProfit: false,
    canSeeBank: false
  };
}
var PermissionMatrixComponent = class _PermissionMatrixComponent {
  constructor() {
    this.permissionAdminService = inject(PermissionAdminService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.SaveIcon = Save;
    this.modules = PERMISSION_MODULES;
    this.actions = PERMISSION_ACTIONS;
    this.tabs = [
      { id: "manager", label: "Manager" },
      { id: "staff", label: "Staff" }
    ];
    this.activeRole = signal("manager", ...ngDevMode ? [{ debugName: "activeRole" }] : (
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
    this.stateByRole = signal({
      manager: createEmptyRoleState(),
      staff: createEmptyRoleState()
    }, ...ngDevMode ? [{ debugName: "stateByRole" }] : (
      /* istanbul ignore next */
      []
    ));
    this.currentState = computed(() => this.stateByRole()[this.activeRole()], ...ngDevMode ? [{ debugName: "currentState" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadPermissions();
  }
  onTabChange(tabId) {
    if (tabId === "manager" || tabId === "staff") {
      this.activeRole.set(tabId);
    }
  }
  loadPermissions() {
    this.loading.set(true);
    this.permissionAdminService.getAll().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          const nextState = {
            manager: createEmptyRoleState(),
            staff: createEmptyRoleState()
          };
          for (const record of res.data) {
            if (record.role === "manager" || record.role === "staff") {
              nextState[record.role] = this.normalizeRecord(record);
            }
          }
          this.stateByRole.set(nextState);
        } else {
          this.uiService.error(res.message || "Could not load permissions.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load permissions.");
      }
    });
  }
  isChecked(moduleKey, action) {
    return Boolean(this.currentState().modules[moduleKey]?.[action]);
  }
  toggleAction(moduleKey, action, checked) {
    const role = this.activeRole();
    this.stateByRole.update((prev) => {
      const roleState = prev[role];
      const existingMod = roleState.modules[moduleKey];
      const updatedMod = __spreadProps(__spreadValues({}, existingMod), {
        [action]: checked
      });
      if (action !== "view" && checked) {
        updatedMod.view = true;
      }
      if (action === "view" && !checked) {
        updatedMod.create = false;
        updatedMod.edit = false;
        updatedMod.cancel = false;
        updatedMod.export = false;
      }
      return __spreadProps(__spreadValues({}, prev), {
        [role]: __spreadProps(__spreadValues({}, roleState), {
          modules: __spreadProps(__spreadValues({}, roleState.modules), {
            [moduleKey]: updatedMod
          })
        })
      });
    });
  }
  toggleCapability(key, checked) {
    const role = this.activeRole();
    this.stateByRole.update((prev) => __spreadProps(__spreadValues({}, prev), {
      [role]: __spreadProps(__spreadValues({}, prev[role]), {
        [key]: checked
      })
    }));
  }
  save() {
    const role = this.activeRole();
    const state = this.currentState();
    this.saving.set(true);
    this.permissionAdminService.updateRole(role, {
      modules: state.modules,
      canSeeCost: state.canSeeCost,
      canSeeProfit: state.canSeeProfit,
      canSeeBank: state.canSeeBank
    }).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          const label = role === "manager" ? "Manager" : "Staff";
          this.uiService.success(`${label} permissions saved.`);
        } else {
          this.uiService.error(res.message || "Could not save permissions.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save permissions.");
      }
    });
  }
  normalizeRecord(record) {
    const state = createEmptyRoleState();
    state.canSeeCost = Boolean(record.canSeeCost);
    state.canSeeProfit = Boolean(record.canSeeProfit);
    state.canSeeBank = Boolean(record.canSeeBank);
    const source = record.modules ?? record.permissions;
    if (Array.isArray(source)) {
      for (const item of source) {
        if (item.module && item.module in state.modules) {
          state.modules[item.module] = {
            view: Boolean(item.view),
            create: Boolean(item.create),
            edit: Boolean(item.edit),
            cancel: Boolean(item.cancel),
            export: Boolean(item.export)
          };
        }
      }
    } else if (source && typeof source === "object") {
      for (const mod of PERMISSION_MODULES) {
        const flags = source[mod.key];
        if (flags) {
          state.modules[mod.key] = {
            view: Boolean(flags.view),
            create: Boolean(flags.create),
            edit: Boolean(flags.edit),
            cancel: Boolean(flags.cancel),
            export: Boolean(flags.export)
          };
        }
      }
    }
    return state;
  }
  static {
    this.\u0275fac = function PermissionMatrixComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PermissionMatrixComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PermissionMatrixComponent, selectors: [["app-permission-matrix"]], decls: 47, vars: 14, consts: [[1, "page"], ["title", "Permission matrix", "subtitle", "Configure module access and financial visibility for Manager and Staff roles"], ["routerLink", "/setup/users", 1, "page__link-btn"], ["variant", "secondary"], [3, "img", "size"], ["variant", "primary", 3, "clicked", "loading", "disabled"], [3, "tabChange", "tabs", "activeTab"], [1, "capability-card"], [1, "capability-card__title"], [1, "capability-grid"], [1, "switch-row"], ["type", "checkbox", 3, "change", "checked", "disabled"], [1, "switch-row__label"], [1, "switch-row__hint"], [1, "matrix-card"], [1, "matrix-scroll"], [1, "matrix-table"], [1, "matrix-table__module-col"], [1, "matrix-table__action-col"], [1, "matrix-table__module-cell"], [1, "matrix-table__action-cell"], [1, "matrix-checkbox"]], template: function PermissionMatrixComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "app-page-header", 1)(2, "a", 2)(3, "app-button", 3);
        \u0275\u0275element(4, "lucide-icon", 4);
        \u0275\u0275text(5, " Back to users ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-button", 5);
        \u0275\u0275listener("clicked", function PermissionMatrixComponent_Template_app_button_clicked_6_listener() {
          return ctx.save();
        });
        \u0275\u0275element(7, "lucide-icon", 4);
        \u0275\u0275text(8, " Save permissions ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "app-tabs", 6);
        \u0275\u0275listener("tabChange", function PermissionMatrixComponent_Template_app_tabs_tabChange_9_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7)(11, "h2", 8);
        \u0275\u0275text(12, "Financial visibility");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 9)(14, "label", 10)(15, "input", 11);
        \u0275\u0275listener("change", function PermissionMatrixComponent_Template_input_change_15_listener($event) {
          return ctx.toggleCapability("canSeeCost", $event.target.checked);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div")(17, "div", 12);
        \u0275\u0275text(18, "Can see cost (canSeeCost)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 13);
        \u0275\u0275text(20, " View purchase prices and lot unit costs on stock and sales screens. ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(21, "label", 10)(22, "input", 11);
        \u0275\u0275listener("change", function PermissionMatrixComponent_Template_input_change_22_listener($event) {
          return ctx.toggleCapability("canSeeProfit", $event.target.checked);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div")(24, "div", 12);
        \u0275\u0275text(25, "Can see profit (canSeeProfit)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 13);
        \u0275\u0275text(27, " View gross profit, net profit, and profit & loss reports. ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(28, "label", 10)(29, "input", 11);
        \u0275\u0275listener("change", function PermissionMatrixComponent_Template_input_change_29_listener($event) {
          return ctx.toggleCapability("canSeeBank", $event.target.checked);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div")(31, "div", 12);
        \u0275\u0275text(32, "Can see bank (canSeeBank)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "div", 13);
        \u0275\u0275text(34, " View cash and bank account balances and reconciliation screens. ");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(35, "div", 14)(36, "div", 15)(37, "table", 16)(38, "thead")(39, "tr")(40, "th", 17);
        \u0275\u0275text(41, "Module");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(42, PermissionMatrixComponent_For_43_Template, 2, 1, "th", 18, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(44, "tbody");
        \u0275\u0275repeaterCreate(45, PermissionMatrixComponent_For_46_Template, 5, 1, "tr", null, _forTrack0);
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving())("disabled", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.SaveIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.activeRole());
        \u0275\u0275advance(6);
        \u0275\u0275property("checked", ctx.currentState().canSeeCost)("disabled", ctx.loading());
        \u0275\u0275advance(7);
        \u0275\u0275property("checked", ctx.currentState().canSeeProfit)("disabled", ctx.loading());
        \u0275\u0275advance(7);
        \u0275\u0275property("checked", ctx.currentState().canSeeBank)("disabled", ctx.loading());
        \u0275\u0275advance(13);
        \u0275\u0275repeater(ctx.actions);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.modules);
      }
    }, dependencies: [
      CommonModule,
      RouterModule,
      RouterLink,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      TabsComponent,
      ButtonComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.page__link-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.capability-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.capability-card__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-3) 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.capability-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.switch-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  cursor: pointer;\n}\n.switch-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  accent-color: var(--color-accent);\n}\n.switch-row__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.switch-row__hint[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n.matrix-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.matrix-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.matrix-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.matrix-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.matrix-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.matrix-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  background-color: var(--color-page);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  text-align: center;\n}\n.matrix-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.matrix-table__module-col[_ngcontent-%COMP%] {\n  text-align: left;\n}\n.matrix-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.matrix-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.matrix-table__module-cell[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n  white-space: nowrap;\n}\n.matrix-table__action-cell[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.matrix-checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  min-height: 32px;\n  cursor: pointer;\n}\n.matrix-checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n@media (max-width: 900px) {\n  .capability-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=permission-matrix.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PermissionMatrixComponent, [{
    type: Component,
    args: [{ selector: "app-permission-matrix", standalone: true, imports: [
      CommonModule,
      RouterModule,
      LucideAngularModule,
      PageHeaderComponent,
      TabsComponent,
      ButtonComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Permission matrix"
    subtitle="Configure module access and financial visibility for Manager and Staff roles"
  >
    <a routerLink="/setup/users" class="page__link-btn">
      <app-button variant="secondary">
        <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
        Back to users
      </app-button>
    </a>

    <app-button
      variant="primary"
      [loading]="saving()"
      [disabled]="loading()"
      (clicked)="save()"
    >
      <lucide-icon [img]="SaveIcon" [size]="16" />
      Save permissions
    </app-button>
  </app-page-header>

  <app-tabs
    [tabs]="tabs"
    [activeTab]="activeRole()"
    (tabChange)="onTabChange($event)"
  />

  <div class="capability-card">
    <h2 class="capability-card__title">Financial visibility</h2>
    <div class="capability-grid">
      <label class="switch-row">
        <input
          type="checkbox"
          [checked]="currentState().canSeeCost"
          [disabled]="loading()"
          (change)="toggleCapability('canSeeCost', $any($event.target).checked)"
        />
        <div>
          <div class="switch-row__label">Can see cost (canSeeCost)</div>
          <div class="switch-row__hint">
            View purchase prices and lot unit costs on stock and sales screens.
          </div>
        </div>
      </label>

      <label class="switch-row">
        <input
          type="checkbox"
          [checked]="currentState().canSeeProfit"
          [disabled]="loading()"
          (change)="toggleCapability('canSeeProfit', $any($event.target).checked)"
        />
        <div>
          <div class="switch-row__label">Can see profit (canSeeProfit)</div>
          <div class="switch-row__hint">
            View gross profit, net profit, and profit &amp; loss reports.
          </div>
        </div>
      </label>

      <label class="switch-row">
        <input
          type="checkbox"
          [checked]="currentState().canSeeBank"
          [disabled]="loading()"
          (change)="toggleCapability('canSeeBank', $any($event.target).checked)"
        />
        <div>
          <div class="switch-row__label">Can see bank (canSeeBank)</div>
          <div class="switch-row__hint">
            View cash and bank account balances and reconciliation screens.
          </div>
        </div>
      </label>
    </div>
  </div>

  <div class="matrix-card">
    <div class="matrix-scroll">
      <table class="matrix-table">
        <thead>
          <tr>
            <th class="matrix-table__module-col">Module</th>
            @for (act of actions; track act.key) {
              <th class="matrix-table__action-col">{{ act.label }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (mod of modules; track mod.key) {
            <tr>
              <td class="matrix-table__module-cell">{{ mod.label }}</td>
              @for (act of actions; track act.key) {
                <td class="matrix-table__action-cell">
                  <label class="matrix-checkbox">
                    <input
                      type="checkbox"
                      [checked]="isChecked(mod.key, act.key)"
                      [disabled]="loading()"
                      [attr.aria-label]="mod.label + ' ' + act.label"
                      (change)="toggleAction(mod.key, act.key, $any($event.target).checked)"
                    />
                  </label>
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>
</section>
`, styles: ["/* src/app/pages/permission/permission-matrix/permission-matrix.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.page__link-btn {\n  text-decoration: none;\n}\n.capability-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.capability-card__title {\n  margin: 0 0 var(--space-3) 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.capability-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.switch-row {\n  display: flex;\n  align-items: flex-start;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  cursor: pointer;\n}\n.switch-row input {\n  margin-top: 2px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  accent-color: var(--color-accent);\n}\n.switch-row__label {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.switch-row__hint {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n.matrix-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.matrix-scroll {\n  overflow-x: auto;\n}\n.matrix-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.matrix-table th,\n.matrix-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.matrix-table thead th {\n  position: sticky;\n  top: 0;\n  background-color: var(--color-page);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  text-align: center;\n}\n.matrix-table thead th.matrix-table__module-col {\n  text-align: left;\n}\n.matrix-table tbody tr:hover {\n  background-color: var(--color-row-hover);\n}\n.matrix-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.matrix-table__module-cell {\n  font-weight: 500;\n  color: var(--color-ink);\n  white-space: nowrap;\n}\n.matrix-table__action-cell {\n  text-align: center;\n}\n.matrix-checkbox {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  min-height: 32px;\n  cursor: pointer;\n}\n.matrix-checkbox input {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n@media (max-width: 900px) {\n  .capability-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=permission-matrix.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PermissionMatrixComponent, { className: "PermissionMatrixComponent", filePath: "src/app/pages/permission/permission-matrix/permission-matrix.component.ts", lineNumber: 78 });
})();
export {
  PermissionMatrixComponent
};
//# sourceMappingURL=chunk-BUERYJLK.js.map
