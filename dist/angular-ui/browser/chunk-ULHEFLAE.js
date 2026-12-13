import {
  formatDateDMY
} from "./chunk-W4OCWDZP.js";
import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-3NNACKLW.js";

// src/app/shared/pipes/date-dmy.pipe.ts
var DateDmyPipe = class _DateDmyPipe {
  transform(value) {
    return formatDateDMY(value);
  }
  static {
    this.\u0275fac = function DateDmyPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DateDmyPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "dateDmy", type: _DateDmyPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateDmyPipe, [{
    type: Pipe,
    args: [{
      name: "dateDmy",
      standalone: true
    }]
  }], null, null);
})();

export {
  DateDmyPipe
};
//# sourceMappingURL=chunk-ULHEFLAE.js.map
