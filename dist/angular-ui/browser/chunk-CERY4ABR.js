import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-3NNACKLW.js";

// src/app/pages/shell-placeholder/shell-placeholder.component.ts
var ShellPlaceholderComponent = class _ShellPlaceholderComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.title = this.route.snapshot.data["title"] ?? "Coming soon";
  }
  static {
    this.\u0275fac = function ShellPlaceholderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShellPlaceholderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellPlaceholderComponent, selectors: [["app-shell-placeholder"]], decls: 2, vars: 2, consts: [[3, "title"], ["message", "This screen is not implemented yet.", 3, "title"]], template: function ShellPlaceholderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-page-header", 0)(1, "app-empty-state", 1);
      }
      if (rf & 2) {
        \u0275\u0275property("title", ctx.title);
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.title);
      }
    }, dependencies: [CommonModule, PageHeaderComponent, EmptyStateComponent], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShellPlaceholderComponent, [{
    type: Component,
    args: [{
      standalone: true,
      selector: "app-shell-placeholder",
      imports: [CommonModule, PageHeaderComponent, EmptyStateComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
    <app-page-header [title]="title" />
    <app-empty-state
      [title]="title"
      message="This screen is not implemented yet."
    />
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellPlaceholderComponent, { className: "ShellPlaceholderComponent", filePath: "src/app/pages/shell-placeholder/shell-placeholder.component.ts", lineNumber: 20 });
})();
export {
  ShellPlaceholderComponent
};
//# sourceMappingURL=chunk-CERY4ABR.js.map
