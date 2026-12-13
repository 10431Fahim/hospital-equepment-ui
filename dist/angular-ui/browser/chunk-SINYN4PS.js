import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/shared/ui/empty-state/empty-state.component.ts
var _c0 = ["*"];
function EmptyStateComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.title);
  }
}
function EmptyStateComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-button", 4);
    \u0275\u0275listener("clicked", function EmptyStateComponent_Conditional_4_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.actionClick.emit());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.actionLabel, " ");
  }
}
var EmptyStateComponent = class _EmptyStateComponent {
  constructor() {
    this.title = "";
    this.message = "No records match the current filter.";
    this.actionLabel = "";
    this.actionClick = new EventEmitter();
  }
  static {
    this.\u0275fac = function EmptyStateComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EmptyStateComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmptyStateComponent, selectors: [["app-empty-state"]], inputs: { title: "title", message: "message", actionLabel: "actionLabel" }, outputs: { actionClick: "actionClick" }, ngContentSelectors: _c0, decls: 6, vars: 3, consts: [[1, "ui-empty"], [1, "ui-empty__title"], [1, "ui-empty__message"], [1, "ui-empty__action"], ["variant", "secondary", 3, "clicked"]], template: function EmptyStateComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, EmptyStateComponent_Conditional_1_Template, 2, 1, "h3", 1);
        \u0275\u0275elementStart(2, "p", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, EmptyStateComponent_Conditional_4_Template, 3, 1, "div", 3);
        \u0275\u0275projection(5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.title ? 1 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.message);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.actionLabel ? 4 : -1);
      }
    }, dependencies: [CommonModule, ButtonComponent], styles: ["\n.ui-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: var(--space-8) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ui-empty__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-empty__message[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 420px;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-empty__action[_ngcontent-%COMP%] {\n  margin-top: var(--space-4);\n}\n/*# sourceMappingURL=empty-state.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmptyStateComponent, [{
    type: Component,
    args: [{ selector: "app-empty-state", standalone: true, imports: [CommonModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-empty">
      @if (title) {
        <h3 class="ui-empty__title">{{ title }}</h3>
      }
      <p class="ui-empty__message">{{ message }}</p>
      @if (actionLabel) {
        <div class="ui-empty__action">
          <app-button variant="secondary" (clicked)="actionClick.emit()">
            {{ actionLabel }}
          </app-button>
        </div>
      }
      <ng-content />
    </div>
  `, styles: ["/* angular:styles/component:scss;5838d80cb71aa6a7dd23d1a08b01402a245ccf557c42e6d184873c10b88dce6a;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/empty-state/empty-state.component.ts */\n.ui-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: var(--space-8) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ui-empty__title {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-empty__message {\n  margin: 0;\n  max-width: 420px;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-empty__action {\n  margin-top: var(--space-4);\n}\n/*# sourceMappingURL=empty-state.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], message: [{
    type: Input
  }], actionLabel: [{
    type: Input
  }], actionClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmptyStateComponent, { className: "EmptyStateComponent", filePath: "src/app/shared/ui/empty-state/empty-state.component.ts", lineNumber: 59 });
})();

// src/app/shared/ui/page-header/page-header.component.ts
var _c02 = ["*"];
function PageHeaderComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle);
  }
}
var PageHeaderComponent = class _PageHeaderComponent {
  constructor() {
    this.title = "";
    this.subtitle = "";
  }
  static {
    this.\u0275fac = function PageHeaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PageHeaderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PageHeaderComponent, selectors: [["app-page-header"]], inputs: { title: "title", subtitle: "subtitle" }, ngContentSelectors: _c02, decls: 7, vars: 2, consts: [[1, "ui-page-header"], [1, "ui-page-header__text"], [1, "ui-page-header__title"], [1, "ui-page-header__subtitle"], [1, "ui-page-header__actions"]], template: function PageHeaderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275domElementStart(0, "header", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3);
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(4, PageHeaderComponent_Conditional_4_Template, 2, 1, "p", 3);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(5, "div", 4);
        \u0275\u0275projection(6);
        \u0275\u0275domElementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.subtitle ? 4 : -1);
      }
    }, dependencies: [CommonModule], styles: ["\n.ui-page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-bottom: var(--space-4);\n}\n.ui-page-header__text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.ui-page-header__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.25;\n}\n.ui-page-header__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.ui-page-header__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  flex-shrink: 0;\n}\n@media (max-width: 767px) {\n  .ui-page-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: var(--space-3);\n  }\n  .ui-page-header__actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=page-header.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PageHeaderComponent, [{
    type: Component,
    args: [{ selector: "app-page-header", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <header class="ui-page-header">
      <div class="ui-page-header__text">
        <h1 class="ui-page-header__title">{{ title }}</h1>
        @if (subtitle) {
          <p class="ui-page-header__subtitle">{{ subtitle }}</p>
        }
      </div>
      <div class="ui-page-header__actions">
        <ng-content />
      </div>
    </header>
  `, styles: ["/* angular:styles/component:scss;6400cae92cbb70a5acca1ffa99da2b1b97967ac54b5a3fc8738d28ca98149bd7;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/page-header/page-header.component.ts */\n.ui-page-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-bottom: var(--space-4);\n}\n.ui-page-header__text {\n  min-width: 0;\n}\n.ui-page-header__title {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.25;\n}\n.ui-page-header__subtitle {\n  margin: var(--space-1) 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.ui-page-header__actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  flex-shrink: 0;\n}\n@media (max-width: 767px) {\n  .ui-page-header {\n    flex-direction: column;\n    align-items: stretch;\n    gap: var(--space-3);\n  }\n  .ui-page-header__actions {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=page-header.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input,
    args: [{ required: true }]
  }], subtitle: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PageHeaderComponent, { className: "PageHeaderComponent", filePath: "src/app/shared/ui/page-header/page-header.component.ts", lineNumber: 70 });
})();

export {
  EmptyStateComponent,
  PageHeaderComponent
};
//# sourceMappingURL=chunk-SINYN4PS.js.map
