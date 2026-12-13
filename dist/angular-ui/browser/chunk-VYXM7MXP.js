import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  Directive,
  Input,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineDirective
} from "./chunk-3NNACKLW.js";

// src/app/shared/directives/can.directive.ts
var CanDirective = class _CanDirective {
  set appCan(value) {
    if (Array.isArray(value)) {
      this.requirement.set({
        module: value[0],
        action: value[1] || "view"
      });
    } else if (typeof value === "string" && value.length > 0) {
      this.requirement.set({
        module: value,
        action: "view"
      });
    } else {
      this.requirement.set(null);
    }
  }
  constructor() {
    this.templateRef = inject(TemplateRef);
    this.viewContainer = inject(ViewContainerRef);
    this.permissionService = inject(PermissionService);
    this.requirement = signal(null, ...ngDevMode ? [{ debugName: "requirement" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasView = false;
    effect(() => {
      const req = this.requirement();
      const allowed = req ? this.permissionService.can(req.module, req.action) : false;
      if (allowed && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!allowed && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
  static {
    this.\u0275fac = function CanDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CanDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _CanDirective, selectors: [["", "appCan", ""]], inputs: { appCan: "appCan" } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CanDirective, [{
    type: Directive,
    args: [{
      selector: "[appCan]",
      standalone: true
    }]
  }], () => [], { appCan: [{
    type: Input
  }] });
})();

export {
  CanDirective
};
//# sourceMappingURL=chunk-VYXM7MXP.js.map
