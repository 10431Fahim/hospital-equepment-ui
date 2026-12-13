import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-3NNACKLW.js";

// src/app/shared/pipes/taka.pipe.ts
var TakaPipe = class _TakaPipe {
  transform(value) {
    return formatTaka(value);
  }
  static {
    this.\u0275fac = function TakaPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TakaPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "taka", type: _TakaPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TakaPipe, [{
    type: Pipe,
    args: [{
      name: "taka",
      standalone: true
    }]
  }], null, null);
})();

export {
  TakaPipe
};
//# sourceMappingURL=chunk-BVUPQJGO.js.map
