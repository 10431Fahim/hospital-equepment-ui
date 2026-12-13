import {
  TabsComponent
} from "./chunk-XHAS3GEB.js";
import {
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty
} from "./chunk-3NNACKLW.js";

// src/app/pages/expense/expense-nav/expense-nav.component.ts
var ROUTE_MAP = {
  expenses: "/money/expenses",
  categories: "/money/expenses/categories",
  budgets: "/money/expenses/budgets",
  recurring: "/money/expenses/recurring"
};
var ExpenseNavComponent = class _ExpenseNavComponent {
  constructor() {
    this.router = inject(Router);
    this.active = "expenses";
    this.tabs = [
      { id: "expenses", label: "Expenses" },
      { id: "categories", label: "Categories" },
      { id: "budgets", label: "Monthly budgets" },
      { id: "recurring", label: "Recurring & reminders" }
    ];
  }
  onTabChange(tabId) {
    const route = ROUTE_MAP[tabId];
    if (route) {
      void this.router.navigate([route]);
    }
  }
  static {
    this.\u0275fac = function ExpenseNavComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseNavComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseNavComponent, selectors: [["app-expense-nav"]], inputs: { active: "active" }, decls: 1, vars: 2, consts: [[3, "tabChange", "tabs", "activeTab"]], template: function ExpenseNavComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-tabs", 0);
        \u0275\u0275listener("tabChange", function ExpenseNavComponent_Template_app_tabs_tabChange_0_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.active);
      }
    }, dependencies: [TabsComponent], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseNavComponent, [{
    type: Component,
    args: [{
      selector: "app-expense-nav",
      standalone: true,
      imports: [TabsComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
    <app-tabs
      [tabs]="tabs"
      [activeTab]="active"
      (tabChange)="onTabChange($event)"
    />
  `
    }]
  }], null, { active: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseNavComponent, { className: "ExpenseNavComponent", filePath: "src/app/pages/expense/expense-nav/expense-nav.component.ts", lineNumber: 36 });
})();

export {
  ExpenseNavComponent
};
//# sourceMappingURL=chunk-6SVG7V24.js.map
