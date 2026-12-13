import {
  AttachmentService,
  PlatformToolsService
} from "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatDateDMY,
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  Bookmark,
  Camera,
  CameraOff,
  ChevronDown,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  LucideAngularComponent,
  LucideAngularModule,
  QrCode,
  Search,
  Trash2,
  Upload,
  X
} from "./chunk-YPDKENCC.js";
import {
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
  NgTemplateOutlet,
  Router,
  getDOM
} from "./chunk-KSXG423N.js";
import {
  ApplicationRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  EventEmitter,
  Host,
  HostListener,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  Optional,
  Output,
  Renderer2,
  RuntimeError,
  Self,
  SkipSelf,
  Subject,
  Version,
  ViewChild,
  __async,
  __spreadProps,
  __spreadValues,
  afterNextRender,
  booleanAttribute,
  computed,
  debounceTime,
  distinctUntilChanged,
  forkJoin,
  forwardRef,
  from,
  inject,
  isPromise,
  isSubscribable,
  map,
  setClassMetadata,
  signal,
  takeUntil,
  tap,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcomponentInstance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction4,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// node_modules/@angular/forms/fesm2022/forms.mjs
/**
 * @license Angular v21.2.26
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var BaseControlValueAccessor = class _BaseControlValueAccessor {
  _renderer;
  _elementRef;
  onChange = (_) => {
  };
  onTouched = () => {
  };
  constructor(_renderer, _elementRef) {
    this._renderer = _renderer;
    this._elementRef = _elementRef;
  }
  setProperty(key, value) {
    this._renderer.setProperty(this._elementRef.nativeElement, key, value);
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  setDisabledState(isDisabled) {
    this.setProperty("disabled", isDisabled);
  }
  static \u0275fac = function BaseControlValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BaseControlValueAccessor)(\u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _BaseControlValueAccessor
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BaseControlValueAccessor, [{
    type: Directive
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }], null);
})();
var BuiltInControlValueAccessor = class _BuiltInControlValueAccessor extends BaseControlValueAccessor {
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275BuiltInControlValueAccessor_BaseFactory;
    return function BuiltInControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275BuiltInControlValueAccessor_BaseFactory || (\u0275BuiltInControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_BuiltInControlValueAccessor)))(__ngFactoryType__ || _BuiltInControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _BuiltInControlValueAccessor,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BuiltInControlValueAccessor, [{
    type: Directive
  }], null, null);
})();
var NG_VALUE_ACCESSOR = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgValueAccessor" : "");
var CHECKBOX_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CheckboxControlValueAccessor),
  multi: true
};
var CheckboxControlValueAccessor = class _CheckboxControlValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    this.setProperty("checked", value);
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275CheckboxControlValueAccessor_BaseFactory;
    return function CheckboxControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275CheckboxControlValueAccessor_BaseFactory || (\u0275CheckboxControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_CheckboxControlValueAccessor)))(__ngFactoryType__ || _CheckboxControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CheckboxControlValueAccessor,
    selectors: [["input", "type", "checkbox", "formControlName", ""], ["input", "type", "checkbox", "formControl", ""], ["input", "type", "checkbox", "ngModel", ""]],
    hostBindings: function CheckboxControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function CheckboxControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.checked);
        })("blur", function CheckboxControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([CHECKBOX_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckboxControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]",
      host: {
        "(change)": "onChange($any($event.target).checked)",
        "(blur)": "onTouched()"
      },
      providers: [CHECKBOX_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var DEFAULT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DefaultValueAccessor),
  multi: true
};
function _isAndroid() {
  const userAgent = getDOM() ? getDOM().getUserAgent() : "";
  return /android (\d+)/.test(userAgent.toLowerCase());
}
var COMPOSITION_BUFFER_MODE = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "CompositionEventMode" : "");
var DefaultValueAccessor = class _DefaultValueAccessor extends BaseControlValueAccessor {
  _compositionMode;
  _composing = false;
  constructor(renderer, elementRef, _compositionMode) {
    super(renderer, elementRef);
    this._compositionMode = _compositionMode;
    if (this._compositionMode == null) {
      this._compositionMode = !_isAndroid();
    }
  }
  writeValue(value) {
    const normalizedValue = value == null ? "" : value;
    this.setProperty("value", normalizedValue);
  }
  _handleInput(value) {
    if (!this._compositionMode || this._compositionMode && !this._composing) {
      this.onChange(value);
    }
  }
  _compositionStart() {
    this._composing = true;
  }
  _compositionEnd(value) {
    this._composing = false;
    this._compositionMode && this.onChange(value);
  }
  static \u0275fac = function DefaultValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DefaultValueAccessor)(\u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(COMPOSITION_BUFFER_MODE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _DefaultValueAccessor,
    selectors: [["input", "formControlName", "", 3, "type", "checkbox"], ["textarea", "formControlName", ""], ["input", "formControl", "", 3, "type", "checkbox"], ["textarea", "formControl", ""], ["input", "ngModel", "", 3, "type", "checkbox"], ["textarea", "ngModel", ""], ["", "ngDefaultControl", ""]],
    hostBindings: function DefaultValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("input", function DefaultValueAccessor_input_HostBindingHandler($event) {
          return ctx._handleInput($event.target.value);
        })("blur", function DefaultValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        })("compositionstart", function DefaultValueAccessor_compositionstart_HostBindingHandler() {
          return ctx._compositionStart();
        })("compositionend", function DefaultValueAccessor_compositionend_HostBindingHandler($event) {
          return ctx._compositionEnd($event.target.value);
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([DEFAULT_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DefaultValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]",
      host: {
        "(input)": "_handleInput($any($event.target).value)",
        "(blur)": "onTouched()",
        "(compositionstart)": "_compositionStart()",
        "(compositionend)": "_compositionEnd($any($event.target).value)"
      },
      providers: [DEFAULT_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [COMPOSITION_BUFFER_MODE]
    }]
  }], null);
})();
function isEmptyInputValue(value) {
  return value == null || lengthOrSize(value) === 0;
}
function lengthOrSize(value) {
  if (value == null) {
    return null;
  } else if (Array.isArray(value) || typeof value === "string") {
    return value.length;
  } else if (value instanceof Set) {
    return value.size;
  }
  return null;
}
var NG_VALIDATORS = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgValidators" : "");
var NG_ASYNC_VALIDATORS = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgAsyncValidators" : "");
var EMAIL_REGEXP = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var Validators = class {
  static min(min) {
    return minValidator(min);
  }
  static max(max) {
    return maxValidator(max);
  }
  static required(control) {
    return requiredValidator(control);
  }
  static requiredTrue(control) {
    return requiredTrueValidator(control);
  }
  static email(control) {
    return emailValidator(control);
  }
  static minLength(minLength) {
    return minLengthValidator(minLength);
  }
  static maxLength(maxLength) {
    return maxLengthValidator(maxLength);
  }
  static pattern(pattern) {
    return patternValidator(pattern);
  }
  static nullValidator(control) {
    return nullValidator();
  }
  static compose(validators) {
    return compose(validators);
  }
  static composeAsync(validators) {
    return composeAsync(validators);
  }
};
function minValidator(min) {
  return (control) => {
    if (control.value == null || min == null) {
      return null;
    }
    const value = parseFloat(control.value);
    return !isNaN(value) && value < min ? {
      "min": {
        "min": min,
        "actual": control.value
      }
    } : null;
  };
}
function maxValidator(max) {
  return (control) => {
    if (control.value == null || max == null) {
      return null;
    }
    const value = parseFloat(control.value);
    return !isNaN(value) && value > max ? {
      "max": {
        "max": max,
        "actual": control.value
      }
    } : null;
  };
}
function requiredValidator(control) {
  return isEmptyInputValue(control.value) ? {
    "required": true
  } : null;
}
function requiredTrueValidator(control) {
  return control.value === true ? null : {
    "required": true
  };
}
function emailValidator(control) {
  if (isEmptyInputValue(control.value)) {
    return null;
  }
  return EMAIL_REGEXP.test(control.value) ? null : {
    "email": true
  };
}
function minLengthValidator(minLength) {
  return (control) => {
    const length = control.value?.length ?? lengthOrSize(control.value);
    if (length === null || length === 0) {
      return null;
    }
    return length < minLength ? {
      "minlength": {
        "requiredLength": minLength,
        "actualLength": length
      }
    } : null;
  };
}
function maxLengthValidator(maxLength) {
  return (control) => {
    const length = control.value?.length ?? lengthOrSize(control.value);
    if (length !== null && length > maxLength) {
      return {
        "maxlength": {
          "requiredLength": maxLength,
          "actualLength": length
        }
      };
    }
    return null;
  };
}
function patternValidator(pattern) {
  if (!pattern) return nullValidator;
  let regex;
  let regexStr;
  if (typeof pattern === "string") {
    regexStr = "";
    if (pattern.charAt(0) !== "^") regexStr += "^";
    regexStr += pattern;
    if (pattern.charAt(pattern.length - 1) !== "$") regexStr += "$";
    regex = new RegExp(regexStr);
  } else {
    regexStr = pattern.toString();
    regex = pattern;
  }
  return (control) => {
    if (isEmptyInputValue(control.value)) {
      return null;
    }
    const value = control.value;
    return regex.test(value) ? null : {
      "pattern": {
        "requiredPattern": regexStr,
        "actualValue": value
      }
    };
  };
}
function nullValidator(control) {
  return null;
}
function isPresent(o) {
  return o != null;
}
function toObservable(value) {
  const obs = isPromise(value) ? from(value) : value;
  if ((typeof ngDevMode === "undefined" || ngDevMode) && !isSubscribable(obs)) {
    let errorMessage = `Expected async validator to return Promise or Observable.`;
    if (typeof value === "object") {
      errorMessage += " Are you using a synchronous validator where an async validator is expected?";
    }
    throw new RuntimeError(-1101, errorMessage);
  }
  return obs;
}
function mergeErrors(arrayOfErrors) {
  let res = {};
  arrayOfErrors.forEach((errors) => {
    res = errors != null ? __spreadValues(__spreadValues({}, res), errors) : res;
  });
  return Object.keys(res).length === 0 ? null : res;
}
function executeValidators(control, validators) {
  return validators.map((validator) => validator(control));
}
function isValidatorFn(validator) {
  return !validator.validate;
}
function normalizeValidators(validators) {
  return validators.map((validator) => {
    return isValidatorFn(validator) ? validator : (c) => validator.validate(c);
  });
}
function compose(validators) {
  if (!validators) return null;
  const presentValidators = validators.filter(isPresent);
  if (presentValidators.length == 0) return null;
  return function(control) {
    return mergeErrors(executeValidators(control, presentValidators));
  };
}
function composeValidators(validators) {
  return validators != null ? compose(normalizeValidators(validators)) : null;
}
function composeAsync(validators) {
  if (!validators) return null;
  const presentValidators = validators.filter(isPresent);
  if (presentValidators.length == 0) return null;
  return function(control) {
    const observables = executeValidators(control, presentValidators).map(toObservable);
    return forkJoin(observables).pipe(map(mergeErrors));
  };
}
function composeAsyncValidators(validators) {
  return validators != null ? composeAsync(normalizeValidators(validators)) : null;
}
function mergeValidators(controlValidators, dirValidator) {
  if (controlValidators === null) return [dirValidator];
  return Array.isArray(controlValidators) ? [...controlValidators, dirValidator] : [controlValidators, dirValidator];
}
function getControlValidators(control) {
  return control._rawValidators;
}
function getControlAsyncValidators(control) {
  return control._rawAsyncValidators;
}
function makeValidatorsArray(validators) {
  if (!validators) return [];
  return Array.isArray(validators) ? validators : [validators];
}
function hasValidator(validators, validator) {
  return Array.isArray(validators) ? validators.includes(validator) : validators === validator;
}
function addValidators(validators, currentValidators) {
  const current = makeValidatorsArray(currentValidators);
  const validatorsToAdd = makeValidatorsArray(validators);
  validatorsToAdd.forEach((v) => {
    if (!hasValidator(current, v)) {
      current.push(v);
    }
  });
  return current;
}
function removeValidators(validators, currentValidators) {
  return makeValidatorsArray(currentValidators).filter((v) => !hasValidator(validators, v));
}
var AbstractControlDirective = class {
  get value() {
    return this.control ? this.control.value : null;
  }
  get valid() {
    return this.control ? this.control.valid : null;
  }
  get invalid() {
    return this.control ? this.control.invalid : null;
  }
  get pending() {
    return this.control ? this.control.pending : null;
  }
  get disabled() {
    return this.control ? this.control.disabled : null;
  }
  get enabled() {
    return this.control ? this.control.enabled : null;
  }
  get errors() {
    return this.control ? this.control.errors : null;
  }
  get pristine() {
    return this.control ? this.control.pristine : null;
  }
  get dirty() {
    return this.control ? this.control.dirty : null;
  }
  get touched() {
    return this.control ? this.control.touched : null;
  }
  get status() {
    return this.control ? this.control.status : null;
  }
  get untouched() {
    return this.control ? this.control.untouched : null;
  }
  get statusChanges() {
    return this.control ? this.control.statusChanges : null;
  }
  get valueChanges() {
    return this.control ? this.control.valueChanges : null;
  }
  get path() {
    return null;
  }
  _composedValidatorFn;
  _composedAsyncValidatorFn;
  _rawValidators = [];
  _rawAsyncValidators = [];
  _setValidators(validators) {
    this._rawValidators = validators || [];
    this._composedValidatorFn = composeValidators(this._rawValidators);
  }
  _setAsyncValidators(validators) {
    this._rawAsyncValidators = validators || [];
    this._composedAsyncValidatorFn = composeAsyncValidators(this._rawAsyncValidators);
  }
  get validator() {
    return this._composedValidatorFn || null;
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn || null;
  }
  _onDestroyCallbacks = [];
  _registerOnDestroy(fn) {
    this._onDestroyCallbacks.push(fn);
  }
  _invokeOnDestroyCallbacks() {
    this._onDestroyCallbacks.forEach((fn) => fn());
    this._onDestroyCallbacks = [];
  }
  reset(value = void 0) {
    this.control?.reset(value);
  }
  hasError(errorCode, path) {
    return this.control ? this.control.hasError(errorCode, path) : false;
  }
  getError(errorCode, path) {
    return this.control ? this.control.getError(errorCode, path) : null;
  }
};
var ControlContainer = class extends AbstractControlDirective {
  name;
  get formDirective() {
    return null;
  }
  get path() {
    return null;
  }
};
var NgControl = class extends AbstractControlDirective {
  _parent = null;
  name = null;
  valueAccessor = null;
};
var AbstractControlStatus = class {
  _cd;
  constructor(cd) {
    this._cd = cd;
  }
  get isTouched() {
    this._cd?.control?._touched?.();
    return !!this._cd?.control?.touched;
  }
  get isUntouched() {
    return !!this._cd?.control?.untouched;
  }
  get isPristine() {
    this._cd?.control?._pristine?.();
    return !!this._cd?.control?.pristine;
  }
  get isDirty() {
    return !!this._cd?.control?.dirty;
  }
  get isValid() {
    this._cd?.control?._status?.();
    return !!this._cd?.control?.valid;
  }
  get isInvalid() {
    return !!this._cd?.control?.invalid;
  }
  get isPending() {
    return !!this._cd?.control?.pending;
  }
  get isSubmitted() {
    this._cd?._submitted?.();
    return !!this._cd?.submitted;
  }
};
var ngControlStatusHost = {
  "[class.ng-untouched]": "isUntouched",
  "[class.ng-touched]": "isTouched",
  "[class.ng-pristine]": "isPristine",
  "[class.ng-dirty]": "isDirty",
  "[class.ng-valid]": "isValid",
  "[class.ng-invalid]": "isInvalid",
  "[class.ng-pending]": "isPending"
};
var NgControlStatus = class _NgControlStatus extends AbstractControlStatus {
  constructor(cd) {
    super(cd);
  }
  static \u0275fac = function NgControlStatus_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgControlStatus)(\u0275\u0275directiveInject(NgControl, 2));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgControlStatus,
    selectors: [["", "formControlName", ""], ["", "ngModel", ""], ["", "formControl", ""]],
    hostVars: 14,
    hostBindings: function NgControlStatus_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending);
      }
    },
    standalone: false,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgControlStatus, [{
    type: Directive,
    args: [{
      selector: "[formControlName],[ngModel],[formControl]",
      host: ngControlStatusHost,
      standalone: false
    }]
  }], () => [{
    type: NgControl,
    decorators: [{
      type: Self
    }]
  }], null);
})();
var NgControlStatusGroup = class _NgControlStatusGroup extends AbstractControlStatus {
  constructor(cd) {
    super(cd);
  }
  static \u0275fac = function NgControlStatusGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgControlStatusGroup)(\u0275\u0275directiveInject(ControlContainer, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgControlStatusGroup,
    selectors: [["", "formGroupName", ""], ["", "formArrayName", ""], ["", "ngModelGroup", ""], ["", "formGroup", ""], ["", "formArray", ""], ["form", 3, "ngNoForm", ""], ["", "ngForm", ""]],
    hostVars: 16,
    hostBindings: function NgControlStatusGroup_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending)("ng-submitted", ctx.isSubmitted);
      }
    },
    standalone: false,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgControlStatusGroup, [{
    type: Directive,
    args: [{
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]",
      host: __spreadProps(__spreadValues({}, ngControlStatusHost), {
        "[class.ng-submitted]": "isSubmitted"
      }),
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }]
  }], null);
})();
var formControlNameExample = `
  <div [formGroup]="myGroup">
    <input formControlName="firstName">
  </div>

  In your class:

  this.myGroup = new FormGroup({
      firstName: new FormControl()
  });`;
var formGroupNameExample = `
  <div [formGroup]="myGroup">
      <div formGroupName="person">
        <input formControlName="firstName">
      </div>
  </div>

  In your class:

  this.myGroup = new FormGroup({
      person: new FormGroup({ firstName: new FormControl() })
  });`;
var formArrayNameExample = `
  <div [formGroup]="myGroup">
    <div formArrayName="cities">
      <div *ngFor="let city of cityArray.controls; index as i">
        <input [formControlName]="i">
      </div>
    </div>
  </div>

  In your class:

  this.cityArray = new FormArray([new FormControl('SF')]);
  this.myGroup = new FormGroup({
    cities: this.cityArray
  });`;
var ngModelGroupExample = `
  <form>
      <div ngModelGroup="person">
        <input [(ngModel)]="person.name" name="firstName">
      </div>
  </form>`;
var ngModelWithFormGroupExample = `
  <div [formGroup]="myGroup">
      <input formControlName="firstName">
      <input [(ngModel)]="showMoreControls" [ngModelOptions]="{standalone: true}">
  </div>
`;
var VERSION = /* @__PURE__ */ new Version("21.2.26");
function controlParentException(nameOrIndex) {
  return new RuntimeError(1050, `formControlName must be used with a parent formGroup or formArray directive. You'll want to add a formGroup/formArray
      directive and pass it an existing FormGroup/FormArray instance (you can create one in your class).

      ${describeFormControl(nameOrIndex)}

    Example:

    ${formControlNameExample}`);
}
function describeFormControl(nameOrIndex) {
  if (nameOrIndex == null || nameOrIndex === "") {
    return "";
  }
  const valueType = typeof nameOrIndex === "string" ? "name" : "index";
  return `Affected Form Control ${valueType}: "${nameOrIndex}"`;
}
function ngModelGroupException() {
  return new RuntimeError(1051, `formControlName cannot be used with an ngModelGroup parent. It is only compatible with parents
      that also have a "form" prefix: formGroupName, formArrayName, or formGroup.

      Option 1:  Update the parent to be formGroupName (reactive form strategy)

      ${formGroupNameExample}

      Option 2: Use ngModel instead of formControlName (template-driven strategy)

      ${ngModelGroupExample}`);
}
function missingFormException() {
  return new RuntimeError(1052, `formGroup expects a FormGroup instance. Please pass one in.

      Example:

      ${formControlNameExample}`);
}
function groupParentException() {
  return new RuntimeError(1053, `formGroupName must be used with a parent formGroup directive.  You'll want to add a formGroup
    directive and pass it an existing FormGroup instance (you can create one in your class).

    Example:

    ${formGroupNameExample}`);
}
function arrayParentException() {
  return new RuntimeError(1054, `formArrayName must be used with a parent formGroup directive.  You'll want to add a formGroup
      directive and pass it an existing FormGroup instance (you can create one in your class).

      Example:

      ${formArrayNameExample}`);
}
var disabledAttrWarning = `
  It looks like you're using the disabled attribute with a reactive form directive. If you set disabled to true
  when you set up this control in your component class, the disabled attribute will actually be set in the DOM for
  you. We recommend using this approach to avoid 'changed after checked' errors.

  Example:
  // Specify the \`disabled\` property at control creation time:
  form = new FormGroup({
    first: new FormControl({value: 'Nancy', disabled: true}, Validators.required),
    last: new FormControl('Drew', Validators.required)
  });

  // Controls can also be enabled/disabled after creation:
  form.get('first')?.enable();
  form.get('last')?.disable();
`;
var asyncValidatorsDroppedWithOptsWarning = `
  It looks like you're constructing using a FormControl with both an options argument and an
  async validators argument. Mixing these arguments will cause your async validators to be dropped.
  You should either put all your validators in the options object, or in separate validators
  arguments. For example:

  // Using validators arguments
  fc = new FormControl(42, Validators.required, myAsyncValidator);

  // Using AbstractControlOptions
  fc = new FormControl(42, {validators: Validators.required, asyncValidators: myAV});

  // Do NOT mix them: async validators will be dropped!
  fc = new FormControl(42, {validators: Validators.required}, /* Oops! */ myAsyncValidator);
`;
function ngModelWarning(directiveName) {
  const versionSubDomain = VERSION.major !== "0" ? `v${VERSION.major}.` : "";
  return `
  It looks like you're using ngModel on the same form field as ${directiveName}.
  Support for using the ngModel input property and ngModelChange event with
  reactive form directives has been deprecated in Angular v6 and will be removed
  in a future version of Angular.

  For more information on this, see our API docs here:
  https://${versionSubDomain}angular.dev/api/forms/${directiveName === "formControl" ? "FormControlDirective" : "FormControlName"}
  `;
}
function describeKey(isFormGroup, key) {
  return isFormGroup ? `with name: '${key}'` : `at index: ${key}`;
}
function noControlsError(isFormGroup) {
  return `
    There are no form controls registered with this ${isFormGroup ? "group" : "array"} yet. If you're using ngModel,
    you may want to check next tick (e.g. use setTimeout).
  `;
}
function missingControlError(isFormGroup, key) {
  return `Cannot find form control ${describeKey(isFormGroup, key)}`;
}
function missingControlValueError(isFormGroup, key) {
  return `Must supply a value for form control ${describeKey(isFormGroup, key)}`;
}
var VALID = "VALID";
var INVALID = "INVALID";
var PENDING = "PENDING";
var DISABLED = "DISABLED";
var ControlEvent = class {
};
var ValueChangeEvent = class extends ControlEvent {
  value;
  source;
  constructor(value, source) {
    super();
    this.value = value;
    this.source = source;
  }
};
var PristineChangeEvent = class extends ControlEvent {
  pristine;
  source;
  constructor(pristine, source) {
    super();
    this.pristine = pristine;
    this.source = source;
  }
};
var TouchedChangeEvent = class extends ControlEvent {
  touched;
  source;
  constructor(touched, source) {
    super();
    this.touched = touched;
    this.source = source;
  }
};
var StatusChangeEvent = class extends ControlEvent {
  status;
  source;
  constructor(status, source) {
    super();
    this.status = status;
    this.source = source;
  }
};
var FormSubmittedEvent = class extends ControlEvent {
  source;
  constructor(source) {
    super();
    this.source = source;
  }
};
var FormResetEvent = class extends ControlEvent {
  source;
  constructor(source) {
    super();
    this.source = source;
  }
};
function pickValidators(validatorOrOpts) {
  return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.validators : validatorOrOpts) || null;
}
function coerceToValidator(validator) {
  return Array.isArray(validator) ? composeValidators(validator) : validator || null;
}
function pickAsyncValidators(asyncValidator, validatorOrOpts) {
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    if (isOptionsObj(validatorOrOpts) && asyncValidator) {
      console.warn(asyncValidatorsDroppedWithOptsWarning);
    }
  }
  return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.asyncValidators : asyncValidator) || null;
}
function coerceToAsyncValidator(asyncValidator) {
  return Array.isArray(asyncValidator) ? composeAsyncValidators(asyncValidator) : asyncValidator || null;
}
function isOptionsObj(validatorOrOpts) {
  return validatorOrOpts != null && !Array.isArray(validatorOrOpts) && typeof validatorOrOpts === "object";
}
function assertControlPresent(parent, isGroup, key) {
  const controls = parent.controls;
  const collection = isGroup ? Object.keys(controls) : controls;
  if (!collection.length) {
    throw new RuntimeError(1e3, typeof ngDevMode === "undefined" || ngDevMode ? noControlsError(isGroup) : "");
  }
  if (!controls[key]) {
    throw new RuntimeError(1001, typeof ngDevMode === "undefined" || ngDevMode ? missingControlError(isGroup, key) : "");
  }
}
function assertAllValuesPresent(control, isGroup, value) {
  control._forEachChild((_, key) => {
    if (value[key] === void 0) {
      throw new RuntimeError(-1002, typeof ngDevMode === "undefined" || ngDevMode ? missingControlValueError(isGroup, key) : "");
    }
  });
}
var AbstractControl = class {
  _pendingDirty = false;
  _hasOwnPendingAsyncValidator = null;
  _pendingTouched = false;
  _onCollectionChange = () => {
  };
  _updateOn;
  _parent = null;
  _asyncValidationSubscription;
  _composedValidatorFn;
  _composedAsyncValidatorFn;
  _rawValidators;
  _rawAsyncValidators;
  value;
  constructor(validators, asyncValidators) {
    this._assignValidators(validators);
    this._assignAsyncValidators(asyncValidators);
  }
  get validator() {
    return this._composedValidatorFn;
  }
  set validator(validatorFn) {
    this._rawValidators = this._composedValidatorFn = validatorFn;
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn;
  }
  set asyncValidator(asyncValidatorFn) {
    this._rawAsyncValidators = this._composedAsyncValidatorFn = asyncValidatorFn;
  }
  get parent() {
    return this._parent;
  }
  get status() {
    return untracked(this.statusReactive);
  }
  set status(v) {
    untracked(() => this.statusReactive.set(v));
  }
  _status = computed(() => this.statusReactive(), ...ngDevMode ? [{
    debugName: "_status"
  }] : []);
  statusReactive = signal(void 0, ...ngDevMode ? [{
    debugName: "statusReactive"
  }] : []);
  get valid() {
    return this.status === VALID;
  }
  get invalid() {
    return this.status === INVALID;
  }
  get pending() {
    return this.status === PENDING;
  }
  get disabled() {
    return this.status === DISABLED;
  }
  get enabled() {
    return this.status !== DISABLED;
  }
  errors;
  get pristine() {
    return untracked(this.pristineReactive);
  }
  set pristine(v) {
    untracked(() => this.pristineReactive.set(v));
  }
  _pristine = computed(() => this.pristineReactive(), ...ngDevMode ? [{
    debugName: "_pristine"
  }] : []);
  pristineReactive = signal(true, ...ngDevMode ? [{
    debugName: "pristineReactive"
  }] : []);
  get dirty() {
    return !this.pristine;
  }
  get touched() {
    return untracked(this.touchedReactive);
  }
  set touched(v) {
    untracked(() => this.touchedReactive.set(v));
  }
  _touched = computed(() => this.touchedReactive(), ...ngDevMode ? [{
    debugName: "_touched"
  }] : []);
  touchedReactive = signal(false, ...ngDevMode ? [{
    debugName: "touchedReactive"
  }] : []);
  get untouched() {
    return !this.touched;
  }
  _events = new Subject();
  events = this._events.asObservable();
  valueChanges;
  statusChanges;
  get updateOn() {
    return this._updateOn ? this._updateOn : this.parent ? this.parent.updateOn : "change";
  }
  setValidators(validators) {
    this._assignValidators(validators);
  }
  setAsyncValidators(validators) {
    this._assignAsyncValidators(validators);
  }
  addValidators(validators) {
    this.setValidators(addValidators(validators, this._rawValidators));
  }
  addAsyncValidators(validators) {
    this.setAsyncValidators(addValidators(validators, this._rawAsyncValidators));
  }
  removeValidators(validators) {
    this.setValidators(removeValidators(validators, this._rawValidators));
  }
  removeAsyncValidators(validators) {
    this.setAsyncValidators(removeValidators(validators, this._rawAsyncValidators));
  }
  hasValidator(validator) {
    return hasValidator(this._rawValidators, validator);
  }
  hasAsyncValidator(validator) {
    return hasValidator(this._rawAsyncValidators, validator);
  }
  clearValidators() {
    this.validator = null;
  }
  clearAsyncValidators() {
    this.asyncValidator = null;
  }
  markAsTouched(opts = {}) {
    const changed = this.touched === false;
    this.touched = true;
    const sourceControl = opts.sourceControl ?? this;
    if (!opts.onlySelf) {
      this._parent?.markAsTouched(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new TouchedChangeEvent(true, sourceControl));
    }
  }
  markAllAsDirty(opts = {}) {
    this.markAsDirty({
      onlySelf: true,
      emitEvent: opts.emitEvent,
      sourceControl: this
    });
    this._forEachChild((control) => control.markAllAsDirty(opts));
  }
  markAllAsTouched(opts = {}) {
    this.markAsTouched({
      onlySelf: true,
      emitEvent: opts.emitEvent,
      sourceControl: this
    });
    this._forEachChild((control) => control.markAllAsTouched(opts));
  }
  markAsUntouched(opts = {}) {
    const changed = this.touched === true;
    this.touched = false;
    this._pendingTouched = false;
    const sourceControl = opts.sourceControl ?? this;
    this._forEachChild((control) => {
      control.markAsUntouched({
        onlySelf: true,
        emitEvent: opts.emitEvent,
        sourceControl
      });
    });
    if (!opts.onlySelf) {
      this._parent?._updateTouched(opts, sourceControl);
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new TouchedChangeEvent(false, sourceControl));
    }
  }
  markAsDirty(opts = {}) {
    const changed = this.pristine === true;
    this.pristine = false;
    const sourceControl = opts.sourceControl ?? this;
    if (!opts.onlySelf) {
      this._parent?.markAsDirty(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new PristineChangeEvent(false, sourceControl));
    }
  }
  markAsPristine(opts = {}) {
    const changed = this.pristine === false;
    this.pristine = true;
    this._pendingDirty = false;
    const sourceControl = opts.sourceControl ?? this;
    this._forEachChild((control) => {
      control.markAsPristine({
        onlySelf: true,
        emitEvent: opts.emitEvent
      });
    });
    if (!opts.onlySelf) {
      this._parent?._updatePristine(opts, sourceControl);
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new PristineChangeEvent(true, sourceControl));
    }
  }
  markAsPending(opts = {}) {
    this.status = PENDING;
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.statusChanges.emit(this.status);
    }
    if (!opts.onlySelf) {
      this._parent?.markAsPending(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
  }
  disable(opts = {}) {
    const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
    this.status = DISABLED;
    this.errors = null;
    this._forEachChild((control) => {
      control.disable(__spreadProps(__spreadValues({}, opts), {
        onlySelf: true
      }));
    });
    this._updateValue();
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new ValueChangeEvent(this.value, sourceControl));
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.valueChanges.emit(this.value);
      this.statusChanges.emit(this.status);
    }
    this._updateAncestors(__spreadProps(__spreadValues({}, opts), {
      skipPristineCheck
    }), this);
    this._onDisabledChange.forEach((changeFn) => changeFn(true));
  }
  enable(opts = {}) {
    const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
    this.status = VALID;
    this._forEachChild((control) => {
      control.enable(__spreadProps(__spreadValues({}, opts), {
        onlySelf: true
      }));
    });
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: opts.emitEvent
    });
    this._updateAncestors(__spreadProps(__spreadValues({}, opts), {
      skipPristineCheck
    }), this);
    this._onDisabledChange.forEach((changeFn) => changeFn(false));
  }
  _updateAncestors(opts, sourceControl) {
    if (!opts.onlySelf) {
      this._parent?.updateValueAndValidity(opts);
      if (!opts.skipPristineCheck) {
        this._parent?._updatePristine({}, sourceControl);
      }
      this._parent?._updateTouched({}, sourceControl);
    }
  }
  setParent(parent) {
    this._parent = parent;
  }
  getRawValue() {
    return this.value;
  }
  updateValueAndValidity(opts = {}) {
    this._setInitialStatus();
    this._updateValue();
    if (this.enabled) {
      const shouldHaveEmitted = this._cancelExistingSubscription();
      this.errors = this._runValidator();
      this.status = this._calculateStatus();
      if (this.status === VALID || this.status === PENDING) {
        this._runAsyncValidator(shouldHaveEmitted, opts.emitEvent);
      }
    }
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new ValueChangeEvent(this.value, sourceControl));
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.valueChanges.emit(this.value);
      this.statusChanges.emit(this.status);
    }
    if (!opts.onlySelf) {
      this._parent?.updateValueAndValidity(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
  }
  _updateTreeValidity(opts = {
    emitEvent: true
  }) {
    this._forEachChild((ctrl) => ctrl._updateTreeValidity(opts));
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: opts.emitEvent
    });
  }
  _setInitialStatus() {
    this.status = this._allControlsDisabled() ? DISABLED : VALID;
  }
  _runValidator() {
    return this.validator ? this.validator(this) : null;
  }
  _runAsyncValidator(shouldHaveEmitted, emitEvent) {
    if (this.asyncValidator) {
      this.status = PENDING;
      this._hasOwnPendingAsyncValidator = {
        emitEvent: emitEvent !== false,
        shouldHaveEmitted: shouldHaveEmitted !== false
      };
      const obs = toObservable(this.asyncValidator(this));
      this._asyncValidationSubscription = obs.subscribe((errors) => {
        this._hasOwnPendingAsyncValidator = null;
        this.setErrors(errors, {
          emitEvent,
          shouldHaveEmitted
        });
      });
    }
  }
  _cancelExistingSubscription() {
    if (this._asyncValidationSubscription) {
      this._asyncValidationSubscription.unsubscribe();
      const shouldHaveEmitted = (this._hasOwnPendingAsyncValidator?.emitEvent || this._hasOwnPendingAsyncValidator?.shouldHaveEmitted) ?? false;
      this._hasOwnPendingAsyncValidator = null;
      return shouldHaveEmitted;
    }
    return false;
  }
  setErrors(errors, opts = {}) {
    this.errors = errors;
    this._updateControlsErrors(opts.emitEvent !== false, this, opts.shouldHaveEmitted);
  }
  get(path) {
    let currPath = path;
    if (currPath == null) return null;
    if (!Array.isArray(currPath)) currPath = currPath.split(".");
    if (currPath.length === 0) return null;
    return currPath.reduce((control, name) => control && control._find(name), this);
  }
  getError(errorCode, path) {
    const control = path ? this.get(path) : this;
    return control?.errors ? control.errors[errorCode] : null;
  }
  hasError(errorCode, path) {
    return !!this.getError(errorCode, path);
  }
  get root() {
    let x = this;
    while (x._parent) {
      x = x._parent;
    }
    return x;
  }
  _updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted) {
    this.status = this._calculateStatus();
    if (emitEvent) {
      this.statusChanges.emit(this.status);
    }
    if (emitEvent || shouldHaveEmitted) {
      this._events.next(new StatusChangeEvent(this.status, changedControl));
    }
    if (this._parent) {
      this._parent._updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted);
    }
  }
  _initObservables() {
    this.valueChanges = new EventEmitter();
    this.statusChanges = new EventEmitter();
  }
  _calculateStatus() {
    if (this._allControlsDisabled()) return DISABLED;
    if (this.errors) return INVALID;
    if (this._hasOwnPendingAsyncValidator || this._anyControlsHaveStatus(PENDING)) return PENDING;
    if (this._anyControlsHaveStatus(INVALID)) return INVALID;
    return VALID;
  }
  _anyControlsHaveStatus(status) {
    return this._anyControls((control) => control.status === status);
  }
  _anyControlsDirty() {
    return this._anyControls((control) => control.dirty);
  }
  _anyControlsTouched() {
    return this._anyControls((control) => control.touched);
  }
  _updatePristine(opts, changedControl) {
    const newPristine = !this._anyControlsDirty();
    const changed = this.pristine !== newPristine;
    this.pristine = newPristine;
    if (!opts.onlySelf) {
      this._parent?._updatePristine(opts, changedControl);
    }
    if (changed) {
      this._events.next(new PristineChangeEvent(this.pristine, changedControl));
    }
  }
  _updateTouched(opts = {}, changedControl) {
    this.touched = this._anyControlsTouched();
    this._events.next(new TouchedChangeEvent(this.touched, changedControl));
    if (!opts.onlySelf) {
      this._parent?._updateTouched(opts, changedControl);
    }
  }
  _onDisabledChange = [];
  _registerOnCollectionChange(fn) {
    this._onCollectionChange = fn;
  }
  _setUpdateStrategy(opts) {
    if (isOptionsObj(opts) && opts.updateOn != null) {
      this._updateOn = opts.updateOn;
    }
  }
  _parentMarkedDirty(onlySelf) {
    return !onlySelf && !!this._parent?.dirty && !this._parent._anyControlsDirty();
  }
  _find(name) {
    return null;
  }
  _assignValidators(validators) {
    this._rawValidators = Array.isArray(validators) ? validators.slice() : validators;
    this._composedValidatorFn = coerceToValidator(this._rawValidators);
  }
  _assignAsyncValidators(validators) {
    this._rawAsyncValidators = Array.isArray(validators) ? validators.slice() : validators;
    this._composedAsyncValidatorFn = coerceToAsyncValidator(this._rawAsyncValidators);
  }
};
var FormGroup = class extends AbstractControl {
  constructor(controls, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    (typeof ngDevMode === "undefined" || ngDevMode) && validateFormGroupControls(controls);
    this.controls = controls;
    this._initObservables();
    this._setUpdateStrategy(validatorOrOpts);
    this._setUpControls();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
  }
  controls;
  registerControl(name, control) {
    if (this.controls[name]) return this.controls[name];
    this.controls[name] = control;
    control.setParent(this);
    control._registerOnCollectionChange(this._onCollectionChange);
    return control;
  }
  addControl(name, control, options = {}) {
    this.registerControl(name, control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  removeControl(name, options = {}) {
    if (this.controls[name]) this.controls[name]._registerOnCollectionChange(() => {
    });
    delete this.controls[name];
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  setControl(name, control, options = {}) {
    if (this.controls[name]) this.controls[name]._registerOnCollectionChange(() => {
    });
    delete this.controls[name];
    if (control) this.registerControl(name, control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  contains(controlName) {
    return this.controls.hasOwnProperty(controlName) && this.controls[controlName].enabled;
  }
  setValue(value, options = {}) {
    assertAllValuesPresent(this, true, value);
    Object.keys(value).forEach((name) => {
      assertControlPresent(this, true, name);
      this.controls[name].setValue(value[name], {
        onlySelf: true,
        emitEvent: options.emitEvent
      });
    });
    this.updateValueAndValidity(options);
  }
  patchValue(value, options = {}) {
    if (value == null) return;
    Object.keys(value).forEach((name) => {
      const control = this.controls[name];
      if (control) {
        control.patchValue(value[name], {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      }
    });
    this.updateValueAndValidity(options);
  }
  reset(value = {}, options = {}) {
    this._forEachChild((control, name) => {
      control.reset(value ? value[name] : null, __spreadProps(__spreadValues({}, options), {
        onlySelf: true
      }));
    });
    this._updatePristine(options, this);
    this._updateTouched(options, this);
    this.updateValueAndValidity(options);
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  getRawValue() {
    return this._reduceChildren({}, (acc, control, name) => {
      acc[name] = control.getRawValue();
      return acc;
    });
  }
  _syncPendingControls() {
    let subtreeUpdated = this._reduceChildren(false, (updated, child) => {
      return child._syncPendingControls() ? true : updated;
    });
    if (subtreeUpdated) this.updateValueAndValidity({
      onlySelf: true
    });
    return subtreeUpdated;
  }
  _forEachChild(cb) {
    Object.keys(this.controls).forEach((key) => {
      const control = this.controls[key];
      control && cb(control, key);
    });
  }
  _setUpControls() {
    this._forEachChild((control) => {
      control.setParent(this);
      control._registerOnCollectionChange(this._onCollectionChange);
    });
  }
  _updateValue() {
    this.value = this._reduceValue();
  }
  _anyControls(condition) {
    for (const [controlName, control] of Object.entries(this.controls)) {
      if (this.contains(controlName) && condition(control)) {
        return true;
      }
    }
    return false;
  }
  _reduceValue() {
    let acc = {};
    return this._reduceChildren(acc, (acc2, control, name) => {
      if (control.enabled || this.disabled) {
        acc2[name] = control.value;
      }
      return acc2;
    });
  }
  _reduceChildren(initValue, fn) {
    let res = initValue;
    this._forEachChild((control, name) => {
      res = fn(res, control, name);
    });
    return res;
  }
  _allControlsDisabled() {
    for (const controlName of Object.keys(this.controls)) {
      if (this.controls[controlName].enabled) {
        return false;
      }
    }
    return Object.keys(this.controls).length > 0 || this.disabled;
  }
  _find(name) {
    return this.controls.hasOwnProperty(name) ? this.controls[name] : null;
  }
};
function validateFormGroupControls(controls) {
  const invalidKeys = Object.keys(controls).filter((key) => key.includes("."));
  if (invalidKeys.length > 0) {
    console.warn(`FormGroup keys cannot include \`.\`, please replace the keys for: ${invalidKeys.join(",")}.`);
  }
}
var FormRecord = class extends FormGroup {
};
var CALL_SET_DISABLED_STATE = new InjectionToken(typeof ngDevMode === "undefined" || ngDevMode ? "CallSetDisabledState" : "", {
  factory: () => setDisabledStateDefault
});
var setDisabledStateDefault = "always";
function controlPath(name, parent) {
  return [...parent.path, name];
}
function setUpControl(control, dir, callSetDisabledState = setDisabledStateDefault) {
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    if (!control) _throwError(dir, "Cannot find control with");
    if (!dir.valueAccessor) _throwMissingValueAccessorError(dir);
  }
  setUpValidators(control, dir);
  dir.valueAccessor.writeValue(control.value);
  if (control.disabled || callSetDisabledState === "always") {
    dir.valueAccessor.setDisabledState?.(control.disabled);
  }
  setUpViewChangePipeline(control, dir);
  setUpModelChangePipeline(control, dir);
  setUpBlurPipeline(control, dir);
  setUpDisabledChangeHandler(control, dir);
}
function cleanUpControl(control, dir, validateControlPresenceOnChange = true) {
  const noop = () => {
    if (validateControlPresenceOnChange && (typeof ngDevMode === "undefined" || ngDevMode)) {
      _noControlError(dir);
    }
  };
  dir?.valueAccessor?.registerOnChange(noop);
  dir?.valueAccessor?.registerOnTouched(noop);
  cleanUpValidators(control, dir);
  if (control) {
    dir._invokeOnDestroyCallbacks();
    control._registerOnCollectionChange(() => {
    });
  }
}
function registerOnValidatorChange(validators, onChange) {
  validators.forEach((validator) => {
    if (validator.registerOnValidatorChange) validator.registerOnValidatorChange(onChange);
  });
}
function setUpDisabledChangeHandler(control, dir) {
  if (dir.valueAccessor.setDisabledState) {
    const onDisabledChange = (isDisabled) => {
      dir.valueAccessor.setDisabledState(isDisabled);
    };
    control.registerOnDisabledChange(onDisabledChange);
    dir._registerOnDestroy(() => {
      control._unregisterOnDisabledChange(onDisabledChange);
    });
  }
}
function setUpValidators(control, dir) {
  const validators = getControlValidators(control);
  if (dir.validator !== null) {
    control.setValidators(mergeValidators(validators, dir.validator));
  } else if (typeof validators === "function") {
    control.setValidators([validators]);
  }
  const asyncValidators = getControlAsyncValidators(control);
  if (dir.asyncValidator !== null) {
    control.setAsyncValidators(mergeValidators(asyncValidators, dir.asyncValidator));
  } else if (typeof asyncValidators === "function") {
    control.setAsyncValidators([asyncValidators]);
  }
  const onValidatorChange = () => control.updateValueAndValidity();
  registerOnValidatorChange(dir._rawValidators, onValidatorChange);
  registerOnValidatorChange(dir._rawAsyncValidators, onValidatorChange);
}
function cleanUpValidators(control, dir) {
  let isControlUpdated = false;
  if (control !== null) {
    if (dir.validator !== null) {
      const validators = getControlValidators(control);
      if (Array.isArray(validators) && validators.length > 0) {
        const updatedValidators = validators.filter((validator) => validator !== dir.validator);
        if (updatedValidators.length !== validators.length) {
          isControlUpdated = true;
          control.setValidators(updatedValidators);
        }
      }
    }
    if (dir.asyncValidator !== null) {
      const asyncValidators = getControlAsyncValidators(control);
      if (Array.isArray(asyncValidators) && asyncValidators.length > 0) {
        const updatedAsyncValidators = asyncValidators.filter((asyncValidator) => asyncValidator !== dir.asyncValidator);
        if (updatedAsyncValidators.length !== asyncValidators.length) {
          isControlUpdated = true;
          control.setAsyncValidators(updatedAsyncValidators);
        }
      }
    }
  }
  const noop = () => {
  };
  registerOnValidatorChange(dir._rawValidators, noop);
  registerOnValidatorChange(dir._rawAsyncValidators, noop);
  return isControlUpdated;
}
function setUpViewChangePipeline(control, dir) {
  dir.valueAccessor.registerOnChange((newValue) => {
    control._pendingValue = newValue;
    control._pendingChange = true;
    control._pendingDirty = true;
    if (control.updateOn === "change") updateControl(control, dir);
  });
}
function setUpBlurPipeline(control, dir) {
  dir.valueAccessor.registerOnTouched(() => {
    control._pendingTouched = true;
    if (control.updateOn === "blur" && control._pendingChange) updateControl(control, dir);
    if (control.updateOn !== "submit") control.markAsTouched();
  });
}
function updateControl(control, dir) {
  if (control._pendingDirty) control.markAsDirty();
  control.setValue(control._pendingValue, {
    emitModelToViewChange: false
  });
  dir.viewToModelUpdate(control._pendingValue);
  control._pendingChange = false;
}
function setUpModelChangePipeline(control, dir) {
  const onChange = (newValue, emitModelEvent) => {
    dir.valueAccessor.writeValue(newValue);
    if (emitModelEvent) dir.viewToModelUpdate(newValue);
  };
  control.registerOnChange(onChange);
  dir._registerOnDestroy(() => {
    control._unregisterOnChange(onChange);
  });
}
function setUpFormContainer(control, dir) {
  if (control == null && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "Cannot find control with");
  setUpValidators(control, dir);
}
function cleanUpFormContainer(control, dir) {
  return cleanUpValidators(control, dir);
}
function _noControlError(dir) {
  return _throwError(dir, "There is no FormControl instance attached to form control element with");
}
function _throwError(dir, message) {
  const messageEnd = _describeControlLocation(dir);
  throw new Error(`${message} ${messageEnd}`);
}
function _describeControlLocation(dir) {
  const path = dir.path;
  if (path && path.length > 1) return `path: '${path.join(" -> ")}'`;
  if (path?.[0]) return `name: '${path}'`;
  return "unspecified name attribute";
}
function _throwMissingValueAccessorError(dir) {
  const loc = _describeControlLocation(dir);
  throw new RuntimeError(-1203, `No value accessor for form control ${loc}.`);
}
function _throwInvalidValueAccessorError(dir) {
  const loc = _describeControlLocation(dir);
  throw new RuntimeError(1200, `Value accessor was not provided as an array for form control with ${loc}. Check that the \`NG_VALUE_ACCESSOR\` token is configured as a \`multi: true\` provider.`);
}
function isPropertyUpdated(changes, viewModel) {
  if (!changes.hasOwnProperty("model")) return false;
  const change = changes["model"];
  if (change.isFirstChange()) return true;
  return !Object.is(viewModel, change.currentValue);
}
function isBuiltInAccessor(valueAccessor) {
  return Object.getPrototypeOf(valueAccessor.constructor) === BuiltInControlValueAccessor;
}
function syncPendingControls(form, directives) {
  form._syncPendingControls();
  directives.forEach((dir) => {
    const control = dir.control;
    if (control.updateOn === "submit" && control._pendingChange) {
      dir.viewToModelUpdate(control._pendingValue);
      control._pendingChange = false;
    }
  });
}
function selectValueAccessor(dir, valueAccessors) {
  if (!valueAccessors) return null;
  if (!Array.isArray(valueAccessors) && (typeof ngDevMode === "undefined" || ngDevMode)) _throwInvalidValueAccessorError(dir);
  let defaultAccessor = void 0;
  let builtinAccessor = void 0;
  let customAccessor = void 0;
  valueAccessors.forEach((v) => {
    if (v.constructor === DefaultValueAccessor) {
      defaultAccessor = v;
    } else if (isBuiltInAccessor(v)) {
      if (builtinAccessor && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "More than one built-in value accessor matches form control with");
      builtinAccessor = v;
    } else {
      if (customAccessor && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "More than one custom value accessor matches form control with");
      customAccessor = v;
    }
  });
  if (customAccessor) return customAccessor;
  if (builtinAccessor) return builtinAccessor;
  if (defaultAccessor) return defaultAccessor;
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    _throwError(dir, "No valid value accessor for form control with");
  }
  return null;
}
function removeListItem$1(list, el) {
  const index = list.indexOf(el);
  if (index > -1) list.splice(index, 1);
}
function _ngModelWarning(name, type, instance, warningConfig) {
  if (warningConfig === "never") return;
  if ((warningConfig === null || warningConfig === "once") && !type._ngModelWarningSentOnce || warningConfig === "always" && !instance._ngModelWarningSent) {
    console.warn(ngModelWarning(name));
    type._ngModelWarningSentOnce = true;
    instance._ngModelWarningSent = true;
  }
}
var formDirectiveProvider$2 = {
  provide: ControlContainer,
  useExisting: forwardRef(() => NgForm)
};
var resolvedPromise$1 = (() => Promise.resolve())();
var NgForm = class _NgForm extends ControlContainer {
  callSetDisabledState;
  get submitted() {
    return untracked(this.submittedReactive);
  }
  _submitted = computed(() => this.submittedReactive(), ...ngDevMode ? [{
    debugName: "_submitted"
  }] : []);
  submittedReactive = signal(false, ...ngDevMode ? [{
    debugName: "submittedReactive"
  }] : []);
  _directives = /* @__PURE__ */ new Set();
  form;
  ngSubmit = new EventEmitter();
  options;
  constructor(validators, asyncValidators, callSetDisabledState) {
    super();
    this.callSetDisabledState = callSetDisabledState;
    this.form = new FormGroup({}, composeValidators(validators), composeAsyncValidators(asyncValidators));
  }
  ngAfterViewInit() {
    this._setUpdateStrategy();
  }
  get formDirective() {
    return this;
  }
  get control() {
    return this.form;
  }
  get path() {
    return [];
  }
  get controls() {
    return this.form.controls;
  }
  addControl(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      dir.control = container.registerControl(dir.name, dir.control);
      setUpControl(dir.control, dir, this.callSetDisabledState);
      dir.control.updateValueAndValidity({
        emitEvent: false
      });
      this._directives.add(dir);
    });
  }
  getControl(dir) {
    return this.form.get(dir.path);
  }
  removeControl(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      container?.removeControl(dir.name);
      this._directives.delete(dir);
    });
  }
  addFormGroup(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      const group = new FormGroup({});
      setUpFormContainer(group, dir);
      container.registerControl(dir.name, group);
      group.updateValueAndValidity({
        emitEvent: false
      });
    });
  }
  removeFormGroup(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      container?.removeControl?.(dir.name);
    });
  }
  getFormGroup(dir) {
    return this.form.get(dir.path);
  }
  updateModel(dir, value) {
    resolvedPromise$1.then(() => {
      const ctrl = this.form.get(dir.path);
      ctrl.setValue(value);
    });
  }
  setValue(value) {
    this.control.setValue(value);
  }
  onSubmit($event) {
    this.submittedReactive.set(true);
    syncPendingControls(this.form, this._directives);
    this.ngSubmit.emit($event);
    this.form._events.next(new FormSubmittedEvent(this.control));
    return $event?.target?.method === "dialog";
  }
  onReset() {
    this.resetForm();
  }
  resetForm(value = void 0) {
    this.form.reset(value);
    this.submittedReactive.set(false);
  }
  _setUpdateStrategy() {
    if (this.options && this.options.updateOn != null) {
      this.form._updateOn = this.options.updateOn;
    }
  }
  _findContainer(path) {
    path.pop();
    return path.length ? this.form.get(path) : this.form;
  }
  static \u0275fac = function NgForm_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgForm)(\u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgForm,
    selectors: [["form", 3, "ngNoForm", "", 3, "formGroup", "", 3, "formArray", ""], ["ng-form"], ["", "ngForm", ""]],
    hostBindings: function NgForm_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("submit", function NgForm_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function NgForm_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      options: [0, "ngFormOptions", "options"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formDirectiveProvider$2]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgForm, [{
    type: Directive,
    args: [{
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      providers: [formDirectiveProvider$2],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      outputs: ["ngSubmit"],
      exportAs: "ngForm",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    options: [{
      type: Input,
      args: ["ngFormOptions"]
    }]
  });
})();
function removeListItem(list, el) {
  const index = list.indexOf(el);
  if (index > -1) list.splice(index, 1);
}
function isFormControlState(formState) {
  return typeof formState === "object" && formState !== null && Object.keys(formState).length === 2 && "value" in formState && "disabled" in formState;
}
var FormControl = class FormControl2 extends AbstractControl {
  defaultValue = null;
  _onChange = [];
  _pendingValue;
  _pendingChange = false;
  constructor(formState = null, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    this._applyFormState(formState);
    this._setUpdateStrategy(validatorOrOpts);
    this._initObservables();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
    if (isOptionsObj(validatorOrOpts) && (validatorOrOpts.nonNullable || validatorOrOpts.initialValueIsDefault)) {
      if (isFormControlState(formState)) {
        this.defaultValue = formState.value;
      } else {
        this.defaultValue = formState;
      }
    }
  }
  setValue(value, options = {}) {
    this.value = this._pendingValue = value;
    if (this._onChange.length && options.emitModelToViewChange !== false) {
      this._onChange.forEach((changeFn) => changeFn(this.value, options.emitViewToModelChange !== false));
    }
    this.updateValueAndValidity(options);
  }
  patchValue(value, options = {}) {
    this.setValue(value, options);
  }
  reset(formState = this.defaultValue, options = {}) {
    this._applyFormState(formState);
    this.markAsPristine(options);
    this.markAsUntouched(options);
    this.setValue(this.value, options);
    if (options.overwriteDefaultValue) {
      this.defaultValue = this.value;
    }
    this._pendingChange = false;
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  _updateValue() {
  }
  _anyControls(condition) {
    return false;
  }
  _allControlsDisabled() {
    return this.disabled;
  }
  registerOnChange(fn) {
    this._onChange.push(fn);
  }
  _unregisterOnChange(fn) {
    removeListItem(this._onChange, fn);
  }
  registerOnDisabledChange(fn) {
    this._onDisabledChange.push(fn);
  }
  _unregisterOnDisabledChange(fn) {
    removeListItem(this._onDisabledChange, fn);
  }
  _forEachChild(cb) {
  }
  _syncPendingControls() {
    if (this.updateOn === "submit") {
      if (this._pendingDirty) this.markAsDirty();
      if (this._pendingTouched) this.markAsTouched();
      if (this._pendingChange) {
        this.setValue(this._pendingValue, {
          onlySelf: true,
          emitModelToViewChange: false
        });
        return true;
      }
    }
    return false;
  }
  _applyFormState(formState) {
    if (isFormControlState(formState)) {
      this.value = this._pendingValue = formState.value;
      formState.disabled ? this.disable({
        onlySelf: true,
        emitEvent: false
      }) : this.enable({
        onlySelf: true,
        emitEvent: false
      });
    } else {
      this.value = this._pendingValue = formState;
    }
  }
};
var isFormControl = (control) => control instanceof FormControl;
var AbstractFormGroupDirective = class _AbstractFormGroupDirective extends ControlContainer {
  _parent;
  ngOnInit() {
    this._checkParentType();
    this.formDirective.addFormGroup(this);
  }
  ngOnDestroy() {
    this.formDirective?.removeFormGroup(this);
  }
  get control() {
    return this.formDirective.getFormGroup(this);
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  _checkParentType() {
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AbstractFormGroupDirective_BaseFactory;
    return function AbstractFormGroupDirective_Factory(__ngFactoryType__) {
      return (\u0275AbstractFormGroupDirective_BaseFactory || (\u0275AbstractFormGroupDirective_BaseFactory = \u0275\u0275getInheritedFactory(_AbstractFormGroupDirective)))(__ngFactoryType__ || _AbstractFormGroupDirective);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AbstractFormGroupDirective,
    standalone: false,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractFormGroupDirective, [{
    type: Directive,
    args: [{
      standalone: false
    }]
  }], null, null);
})();
function modelParentException() {
  return new RuntimeError(1350, `
    ngModel cannot be used to register form controls with a parent formGroup directive.  Try using
    formGroup's partner directive "formControlName" instead.  Example:

    ${formControlNameExample}

    Or, if you'd like to avoid registering this form control, indicate that it's standalone in ngModelOptions:

    Example:

    ${ngModelWithFormGroupExample}`);
}
function formGroupNameException() {
  return new RuntimeError(1351, `
    ngModel cannot be used to register form controls with a parent formGroupName or formArrayName directive.

    Option 1: Use formControlName instead of ngModel (reactive strategy):

    ${formGroupNameExample}

    Option 2:  Update ngModel's parent be ngModelGroup (template-driven strategy):

    ${ngModelGroupExample}`);
}
function missingNameException() {
  return new RuntimeError(1352, `If ngModel is used within a form tag, either the name attribute must be set or the form
    control must be defined as 'standalone' in ngModelOptions.

    Example 1: <input [(ngModel)]="person.firstName" name="first">
    Example 2: <input [(ngModel)]="person.firstName" [ngModelOptions]="{standalone: true}">`);
}
function modelGroupParentException() {
  return new RuntimeError(1353, `
    ngModelGroup cannot be used with a parent formGroup directive.

    Option 1: Use formGroupName instead of ngModelGroup (reactive strategy):

    ${formGroupNameExample}

    Option 2:  Use a regular form tag instead of the formGroup directive (template-driven strategy):

    ${ngModelGroupExample}`);
}
var modelGroupProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => NgModelGroup)
};
var NgModelGroup = class _NgModelGroup extends AbstractFormGroupDirective {
  name = "";
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _checkParentType() {
    if (!(this._parent instanceof _NgModelGroup) && !(this._parent instanceof NgForm) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw modelGroupParentException();
    }
  }
  static \u0275fac = function NgModelGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgModelGroup)(\u0275\u0275directiveInject(ControlContainer, 5), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgModelGroup,
    selectors: [["", "ngModelGroup", ""]],
    inputs: {
      name: [0, "ngModelGroup", "name"]
    },
    exportAs: ["ngModelGroup"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([modelGroupProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModelGroup, [{
    type: Directive,
    args: [{
      selector: "[ngModelGroup]",
      providers: [modelGroupProvider],
      exportAs: "ngModelGroup",
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["ngModelGroup"]
    }]
  });
})();
var formControlBinding$1 = {
  provide: NgControl,
  useExisting: forwardRef(() => NgModel)
};
var resolvedPromise = (() => Promise.resolve())();
var NgModel = class _NgModel extends NgControl {
  _changeDetectorRef;
  callSetDisabledState;
  control = new FormControl();
  static ngAcceptInputType_isDisabled;
  _registered = false;
  viewModel;
  name = "";
  isDisabled;
  model;
  options;
  update = new EventEmitter();
  constructor(parent, validators, asyncValidators, valueAccessors, _changeDetectorRef, callSetDisabledState) {
    super();
    this._changeDetectorRef = _changeDetectorRef;
    this.callSetDisabledState = callSetDisabledState;
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
    this.valueAccessor = selectValueAccessor(this, valueAccessors);
  }
  ngOnChanges(changes) {
    this._checkForErrors();
    if (!this._registered || "name" in changes) {
      if (this._registered) {
        this._checkName();
        if (this.formDirective) {
          const oldName = changes["name"].previousValue;
          this.formDirective.removeControl({
            name: oldName,
            path: this._getPath(oldName)
          });
        }
      }
      this._setUpControl();
    }
    if ("isDisabled" in changes) {
      this._updateDisabled(changes);
    }
    if (isPropertyUpdated(changes, this.viewModel)) {
      this._updateValue(this.model);
      this.viewModel = this.model;
    }
  }
  ngOnDestroy() {
    this.formDirective?.removeControl(this);
  }
  get path() {
    return this._getPath(this.name);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  _setUpControl() {
    this._setUpdateStrategy();
    this._isStandalone() ? this._setUpStandalone() : this.formDirective.addControl(this);
    this._registered = true;
  }
  _setUpdateStrategy() {
    if (this.options && this.options.updateOn != null) {
      this.control._updateOn = this.options.updateOn;
    }
  }
  _isStandalone() {
    return !this._parent || !!(this.options && this.options.standalone);
  }
  _setUpStandalone() {
    setUpControl(this.control, this, this.callSetDisabledState);
    this.control.updateValueAndValidity({
      emitEvent: false
    });
  }
  _checkForErrors() {
    if ((typeof ngDevMode === "undefined" || ngDevMode) && !this._isStandalone()) {
      checkParentType$1(this._parent);
    }
    this._checkName();
  }
  _checkName() {
    if (this.options && this.options.name) this.name = this.options.name;
    if (!this._isStandalone() && !this.name && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw missingNameException();
    }
  }
  _updateValue(value) {
    resolvedPromise.then(() => {
      this.control.setValue(value, {
        emitViewToModelChange: false
      });
      this._changeDetectorRef?.markForCheck();
    });
  }
  _updateDisabled(changes) {
    const disabledValue = changes["isDisabled"].currentValue;
    const isDisabled = disabledValue !== 0 && booleanAttribute(disabledValue);
    resolvedPromise.then(() => {
      if (isDisabled && !this.control.disabled) {
        this.control.disable();
      } else if (!isDisabled && this.control.disabled) {
        this.control.enable();
      }
      this._changeDetectorRef?.markForCheck();
    });
  }
  _getPath(controlName) {
    return this._parent ? controlPath(controlName, this._parent) : [controlName];
  }
  static \u0275fac = function NgModel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgModel)(\u0275\u0275directiveInject(ControlContainer, 9), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(NG_VALUE_ACCESSOR, 10), \u0275\u0275directiveInject(ChangeDetectorRef, 8), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgModel,
    selectors: [["", "ngModel", "", 3, "formControlName", "", 3, "formControl", ""]],
    inputs: {
      name: "name",
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"],
      options: [0, "ngModelOptions", "options"]
    },
    outputs: {
      update: "ngModelChange"
    },
    exportAs: ["ngModel"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formControlBinding$1]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModel, [{
    type: Directive,
    args: [{
      selector: "[ngModel]:not([formControlName]):not([formControl])",
      providers: [formControlBinding$1],
      exportAs: "ngModel",
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: ChangeDetectorRef,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [ChangeDetectorRef]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    name: [{
      type: Input
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    options: [{
      type: Input,
      args: ["ngModelOptions"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
function checkParentType$1(parent) {
  if (!(parent instanceof NgModelGroup) && parent instanceof AbstractFormGroupDirective) {
    throw formGroupNameException();
  } else if (!(parent instanceof NgModelGroup) && !(parent instanceof NgForm)) {
    throw modelParentException();
  }
}
var \u0275NgNoValidate = class _\u0275NgNoValidate {
  static \u0275fac = function \u0275NgNoValidate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _\u0275NgNoValidate)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _\u0275NgNoValidate,
    selectors: [["form", 3, "ngNoForm", "", 3, "ngNativeValidate", ""]],
    hostAttrs: ["novalidate", ""],
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(\u0275NgNoValidate, [{
    type: Directive,
    args: [{
      selector: "form:not([ngNoForm]):not([ngNativeValidate])",
      host: {
        "novalidate": ""
      },
      standalone: false
    }]
  }], null, null);
})();
var NUMBER_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => NumberValueAccessor),
  multi: true
};
var NumberValueAccessor = class _NumberValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    const normalizedValue = value == null ? "" : value;
    this.setProperty("value", normalizedValue);
  }
  registerOnChange(fn) {
    this.onChange = (value) => {
      fn(value == "" ? null : parseFloat(value));
    };
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275NumberValueAccessor_BaseFactory;
    return function NumberValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275NumberValueAccessor_BaseFactory || (\u0275NumberValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_NumberValueAccessor)))(__ngFactoryType__ || _NumberValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NumberValueAccessor,
    selectors: [["input", "type", "number", "formControlName", ""], ["input", "type", "number", "formControl", ""], ["input", "type", "number", "ngModel", ""]],
    hostBindings: function NumberValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("input", function NumberValueAccessor_input_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function NumberValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([NUMBER_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NumberValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=number][formControlName],input[type=number][formControl],input[type=number][ngModel]",
      host: {
        "(input)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [NUMBER_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var RADIO_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RadioControlValueAccessor),
  multi: true
};
function throwNameError() {
  throw new RuntimeError(1202, `
      If you define both a name and a formControlName attribute on your radio button, their values
      must match. Ex: <input type="radio" formControlName="food" name="food">
    `);
}
var RadioControlRegistry = class _RadioControlRegistry {
  _accessors = [];
  add(control, accessor) {
    this._accessors.push([control, accessor]);
  }
  remove(accessor) {
    for (let i = this._accessors.length - 1; i >= 0; --i) {
      if (this._accessors[i][1] === accessor) {
        this._accessors.splice(i, 1);
        return;
      }
    }
  }
  select(accessor) {
    this._accessors.forEach((c) => {
      if (this._isSameGroup(c, accessor) && c[1] !== accessor) {
        c[1].fireUncheck(accessor.value);
      }
    });
  }
  _isSameGroup(controlPair, accessor) {
    if (!controlPair[0].control) return false;
    return controlPair[0]._parent === accessor._control._parent && controlPair[1].name === accessor.name;
  }
  static \u0275fac = function RadioControlRegistry_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RadioControlRegistry)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _RadioControlRegistry,
    factory: _RadioControlRegistry.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RadioControlRegistry, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var RadioControlValueAccessor = class _RadioControlValueAccessor extends BuiltInControlValueAccessor {
  _registry;
  _injector;
  _state;
  _control;
  _fn;
  setDisabledStateFired = false;
  onChange = () => {
  };
  name;
  formControlName;
  value;
  callSetDisabledState = inject(CALL_SET_DISABLED_STATE, {
    optional: true
  }) ?? setDisabledStateDefault;
  constructor(renderer, elementRef, _registry, _injector) {
    super(renderer, elementRef);
    this._registry = _registry;
    this._injector = _injector;
  }
  ngOnInit() {
    this._control = this._injector.get(NgControl);
    this._checkName();
    this._registry.add(this._control, this);
  }
  ngOnDestroy() {
    this._registry.remove(this);
  }
  writeValue(value) {
    this._state = value === this.value;
    this.setProperty("checked", this._state);
  }
  registerOnChange(fn) {
    this._fn = fn;
    this.onChange = () => {
      fn(this.value);
      this._registry.select(this);
    };
  }
  setDisabledState(isDisabled) {
    if (this.setDisabledStateFired || isDisabled || this.callSetDisabledState === "whenDisabledForLegacyCode") {
      this.setProperty("disabled", isDisabled);
    }
    this.setDisabledStateFired = true;
  }
  fireUncheck(value) {
    this.writeValue(value);
  }
  _checkName() {
    if (this.name && this.formControlName && this.name !== this.formControlName && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwNameError();
    }
    if (!this.name && this.formControlName) this.name = this.formControlName;
  }
  static \u0275fac = function RadioControlValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RadioControlValueAccessor)(\u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(RadioControlRegistry), \u0275\u0275directiveInject(Injector));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _RadioControlValueAccessor,
    selectors: [["input", "type", "radio", "formControlName", ""], ["input", "type", "radio", "formControl", ""], ["input", "type", "radio", "ngModel", ""]],
    hostBindings: function RadioControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function RadioControlValueAccessor_change_HostBindingHandler() {
          return ctx.onChange();
        })("blur", function RadioControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      name: "name",
      formControlName: "formControlName",
      value: "value"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([RADIO_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RadioControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=radio][formControlName],input[type=radio][formControl],input[type=radio][ngModel]",
      host: {
        "(change)": "onChange()",
        "(blur)": "onTouched()"
      },
      providers: [RADIO_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: RadioControlRegistry
  }, {
    type: Injector
  }], {
    name: [{
      type: Input
    }],
    formControlName: [{
      type: Input
    }],
    value: [{
      type: Input
    }]
  });
})();
var RANGE_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RangeValueAccessor),
  multi: true
};
var RangeValueAccessor = class _RangeValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    this.setProperty("value", parseFloat(value));
  }
  registerOnChange(fn) {
    this.onChange = (value) => {
      fn(value == "" ? null : parseFloat(value));
    };
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275RangeValueAccessor_BaseFactory;
    return function RangeValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275RangeValueAccessor_BaseFactory || (\u0275RangeValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_RangeValueAccessor)))(__ngFactoryType__ || _RangeValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _RangeValueAccessor,
    selectors: [["input", "type", "range", "formControlName", ""], ["input", "type", "range", "formControl", ""], ["input", "type", "range", "ngModel", ""]],
    hostBindings: function RangeValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function RangeValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("input", function RangeValueAccessor_input_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function RangeValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([RANGE_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RangeValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=range][formControlName],input[type=range][formControl],input[type=range][ngModel]",
      host: {
        "(change)": "onChange($any($event.target).value)",
        "(input)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [RANGE_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var FormArray = class extends AbstractControl {
  constructor(controls, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    this.controls = controls;
    this._initObservables();
    this._setUpdateStrategy(validatorOrOpts);
    this._setUpControls();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
  }
  controls;
  at(index) {
    return this.controls[this._adjustIndex(index)];
  }
  push(control, options = {}) {
    if (Array.isArray(control)) {
      control.forEach((ctrl) => {
        this.controls.push(ctrl);
        this._registerControl(ctrl);
      });
    } else {
      this.controls.push(control);
      this._registerControl(control);
    }
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  insert(index, control, options = {}) {
    this.controls.splice(index, 0, control);
    this._registerControl(control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  removeAt(index, options = {}) {
    let adjustedIndex = this._adjustIndex(index);
    if (adjustedIndex < 0) adjustedIndex = 0;
    if (this.controls[adjustedIndex]) this.controls[adjustedIndex]._registerOnCollectionChange(() => {
    });
    this.controls.splice(adjustedIndex, 1);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  setControl(index, control, options = {}) {
    let adjustedIndex = this._adjustIndex(index);
    if (adjustedIndex < 0) adjustedIndex = 0;
    if (this.controls[adjustedIndex]) this.controls[adjustedIndex]._registerOnCollectionChange(() => {
    });
    this.controls.splice(adjustedIndex, 1);
    if (control) {
      this.controls.splice(adjustedIndex, 0, control);
      this._registerControl(control);
    }
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  get length() {
    return this.controls.length;
  }
  setValue(value, options = {}) {
    assertAllValuesPresent(this, false, value);
    value.forEach((newValue, index) => {
      assertControlPresent(this, false, index);
      this.at(index).setValue(newValue, {
        onlySelf: true,
        emitEvent: options.emitEvent
      });
    });
    this.updateValueAndValidity(options);
  }
  patchValue(value, options = {}) {
    if (value == null) return;
    value.forEach((newValue, index) => {
      if (this.at(index)) {
        this.at(index).patchValue(newValue, {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      }
    });
    this.updateValueAndValidity(options);
  }
  reset(value = [], options = {}) {
    this._forEachChild((control, index) => {
      control.reset(value[index], __spreadProps(__spreadValues({}, options), {
        onlySelf: true
      }));
    });
    this._updatePristine(options, this);
    this._updateTouched(options, this);
    this.updateValueAndValidity(options);
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  getRawValue() {
    return this.controls.map((control) => control.getRawValue());
  }
  clear(options = {}) {
    if (this.controls.length < 1) return;
    this._forEachChild((control) => control._registerOnCollectionChange(() => {
    }));
    this.controls.splice(0);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  _adjustIndex(index) {
    return index < 0 ? index + this.length : index;
  }
  _syncPendingControls() {
    let subtreeUpdated = this.controls.reduce((updated, child) => {
      return child._syncPendingControls() ? true : updated;
    }, false);
    if (subtreeUpdated) this.updateValueAndValidity({
      onlySelf: true
    });
    return subtreeUpdated;
  }
  _forEachChild(cb) {
    this.controls.forEach((control, index) => {
      cb(control, index);
    });
  }
  _updateValue() {
    this.value = this.controls.filter((control) => control.enabled || this.disabled).map((control) => control.value);
  }
  _anyControls(condition) {
    return this.controls.some((control) => control.enabled && condition(control));
  }
  _setUpControls() {
    this._forEachChild((control) => this._registerControl(control));
  }
  _allControlsDisabled() {
    for (const control of this.controls) {
      if (control.enabled) return false;
    }
    return this.controls.length > 0 || this.disabled;
  }
  _registerControl(control) {
    control.setParent(this);
    control._registerOnCollectionChange(this._onCollectionChange);
  }
  _find(name) {
    return this.at(name) ?? null;
  }
};
var AbstractFormDirective = class _AbstractFormDirective extends ControlContainer {
  callSetDisabledState;
  get submitted() {
    return untracked(this._submittedReactive);
  }
  set submitted(value) {
    this._submittedReactive.set(value);
  }
  _submitted = computed(() => this._submittedReactive(), ...ngDevMode ? [{
    debugName: "_submitted"
  }] : []);
  _submittedReactive = signal(false, ...ngDevMode ? [{
    debugName: "_submittedReactive"
  }] : []);
  _oldForm;
  _onCollectionChange = () => this._updateDomValue();
  directives = [];
  constructor(validators, asyncValidators, callSetDisabledState) {
    super();
    this.callSetDisabledState = callSetDisabledState;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnChanges(changes) {
    this.onChanges(changes);
  }
  ngOnDestroy() {
    this.onDestroy();
  }
  onChanges(changes) {
    this._checkFormPresent();
    if (changes.hasOwnProperty("form")) {
      this._updateValidators();
      this._updateDomValue();
      this._updateRegistrations();
      this._oldForm = this.form;
    }
  }
  onDestroy() {
    if (this.form) {
      cleanUpValidators(this.form, this);
      if (this.form._onCollectionChange === this._onCollectionChange) {
        this.form._registerOnCollectionChange(() => {
        });
      }
    }
  }
  get formDirective() {
    return this;
  }
  get path() {
    return [];
  }
  addControl(dir) {
    const ctrl = this.form.get(dir.path);
    setUpControl(ctrl, dir, this.callSetDisabledState);
    ctrl.updateValueAndValidity({
      emitEvent: false
    });
    this.directives.push(dir);
    return ctrl;
  }
  getControl(dir) {
    return this.form.get(dir.path);
  }
  removeControl(dir) {
    cleanUpControl(dir.control || null, dir, false);
    removeListItem$1(this.directives, dir);
  }
  addFormGroup(dir) {
    this._setUpFormContainer(dir);
  }
  removeFormGroup(dir) {
    this._cleanUpFormContainer(dir);
  }
  getFormGroup(dir) {
    return this.form.get(dir.path);
  }
  getFormArray(dir) {
    return this.form.get(dir.path);
  }
  addFormArray(dir) {
    this._setUpFormContainer(dir);
  }
  removeFormArray(dir) {
    this._cleanUpFormContainer(dir);
  }
  updateModel(dir, value) {
    const ctrl = this.form.get(dir.path);
    ctrl.setValue(value);
  }
  onReset() {
    this.resetForm();
  }
  resetForm(value = void 0, options = {}) {
    this.form.reset(value, options);
    this._submittedReactive.set(false);
  }
  onSubmit($event) {
    this.submitted = true;
    syncPendingControls(this.form, this.directives);
    this.ngSubmit.emit($event);
    this.form._events.next(new FormSubmittedEvent(this.control));
    return $event?.target?.method === "dialog";
  }
  _updateDomValue() {
    this.directives.forEach((dir) => {
      const oldCtrl = dir.control;
      const newCtrl = this.form.get(dir.path);
      if (oldCtrl !== newCtrl) {
        cleanUpControl(oldCtrl || null, dir);
        if (isFormControl(newCtrl)) {
          setUpControl(newCtrl, dir, this.callSetDisabledState);
          dir.control = newCtrl;
        }
      }
    });
    this.form._updateTreeValidity({
      emitEvent: false
    });
  }
  _setUpFormContainer(dir) {
    const ctrl = this.form.get(dir.path);
    setUpFormContainer(ctrl, dir);
    ctrl.updateValueAndValidity({
      emitEvent: false
    });
  }
  _cleanUpFormContainer(dir) {
    const ctrl = this.form?.get(dir.path);
    if (ctrl) {
      const isControlUpdated = cleanUpFormContainer(ctrl, dir);
      if (isControlUpdated) {
        ctrl.updateValueAndValidity({
          emitEvent: false
        });
      }
    }
  }
  _updateRegistrations() {
    this.form._registerOnCollectionChange(this._onCollectionChange);
    this._oldForm?._registerOnCollectionChange(() => {
    });
  }
  _updateValidators() {
    setUpValidators(this.form, this);
    if (this._oldForm) {
      cleanUpValidators(this._oldForm, this);
    }
  }
  _checkFormPresent() {
    if (!this.form && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw missingFormException();
    }
  }
  static \u0275fac = function AbstractFormDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AbstractFormDirective)(\u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AbstractFormDirective,
    features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractFormDirective, [{
    type: Directive
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], null);
})();
var formDirectiveProvider$1 = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormArrayDirective)
};
var FormArrayDirective = class _FormArrayDirective extends AbstractFormDirective {
  form = null;
  ngSubmit = new EventEmitter();
  get control() {
    return this.form;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FormArrayDirective_BaseFactory;
    return function FormArrayDirective_Factory(__ngFactoryType__) {
      return (\u0275FormArrayDirective_BaseFactory || (\u0275FormArrayDirective_BaseFactory = \u0275\u0275getInheritedFactory(_FormArrayDirective)))(__ngFactoryType__ || _FormArrayDirective);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormArrayDirective,
    selectors: [["", "formArray", ""]],
    hostBindings: function FormArrayDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("submit", function FormArrayDirective_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function FormArrayDirective_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      form: [0, "formArray", "form"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formDirectiveProvider$1]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormArrayDirective, [{
    type: Directive,
    args: [{
      selector: "[formArray]",
      providers: [formDirectiveProvider$1],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      exportAs: "ngForm",
      standalone: false
    }]
  }], null, {
    form: [{
      type: Input,
      args: ["formArray"]
    }],
    ngSubmit: [{
      type: Output
    }]
  });
})();
var NG_MODEL_WITH_FORM_CONTROL_WARNING = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgModelWithFormControlWarning" : "");
var formControlBinding = {
  provide: NgControl,
  useExisting: forwardRef(() => FormControlDirective)
};
var FormControlDirective = class _FormControlDirective extends NgControl {
  _ngModelWarningConfig;
  callSetDisabledState;
  viewModel;
  form;
  set isDisabled(isDisabled) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      console.warn(disabledAttrWarning);
    }
  }
  model;
  update = new EventEmitter();
  static _ngModelWarningSentOnce = false;
  _ngModelWarningSent = false;
  constructor(validators, asyncValidators, valueAccessors, _ngModelWarningConfig, callSetDisabledState) {
    super();
    this._ngModelWarningConfig = _ngModelWarningConfig;
    this.callSetDisabledState = callSetDisabledState;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
    this.valueAccessor = selectValueAccessor(this, valueAccessors);
  }
  ngOnChanges(changes) {
    if (this._isControlChanged(changes)) {
      const previousForm = changes["form"].previousValue;
      if (previousForm) {
        cleanUpControl(previousForm, this, false);
      }
      setUpControl(this.form, this, this.callSetDisabledState);
      this.form.updateValueAndValidity({
        emitEvent: false
      });
    }
    if (isPropertyUpdated(changes, this.viewModel)) {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        _ngModelWarning("formControl", _FormControlDirective, this, this._ngModelWarningConfig);
      }
      this.form.setValue(this.model);
      this.viewModel = this.model;
    }
  }
  ngOnDestroy() {
    if (this.form) {
      cleanUpControl(this.form, this, false);
    }
  }
  get path() {
    return [];
  }
  get control() {
    return this.form;
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  _isControlChanged(changes) {
    return changes.hasOwnProperty("form");
  }
  static \u0275fac = function FormControlDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlDirective)(\u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(NG_VALUE_ACCESSOR, 10), \u0275\u0275directiveInject(NG_MODEL_WITH_FORM_CONTROL_WARNING, 8), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormControlDirective,
    selectors: [["", "formControl", ""]],
    inputs: {
      form: [0, "formControl", "form"],
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"]
    },
    outputs: {
      update: "ngModelChange"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formControlBinding]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlDirective, [{
    type: Directive,
    args: [{
      selector: "[formControl]",
      providers: [formControlBinding],
      exportAs: "ngForm",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [NG_MODEL_WITH_FORM_CONTROL_WARNING]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    form: [{
      type: Input,
      args: ["formControl"]
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
var formGroupNameProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormGroupName)
};
var FormGroupName = class _FormGroupName extends AbstractFormGroupDirective {
  name = null;
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _checkParentType() {
    if (hasInvalidParent(this._parent) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw groupParentException();
    }
  }
  static \u0275fac = function FormGroupName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormGroupName)(\u0275\u0275directiveInject(ControlContainer, 13), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormGroupName,
    selectors: [["", "formGroupName", ""]],
    inputs: {
      name: [0, "formGroupName", "name"]
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formGroupNameProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormGroupName, [{
    type: Directive,
    args: [{
      selector: "[formGroupName]",
      providers: [formGroupNameProvider],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formGroupName"]
    }]
  });
})();
var formArrayNameProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormArrayName)
};
var FormArrayName = class _FormArrayName extends ControlContainer {
  _parent;
  name = null;
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnInit() {
    if (hasInvalidParent(this._parent) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw arrayParentException();
    }
    this.formDirective.addFormArray(this);
  }
  ngOnDestroy() {
    this.formDirective?.removeFormArray(this);
  }
  get control() {
    return this.formDirective.getFormArray(this);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  static \u0275fac = function FormArrayName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormArrayName)(\u0275\u0275directiveInject(ControlContainer, 13), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormArrayName,
    selectors: [["", "formArrayName", ""]],
    inputs: {
      name: [0, "formArrayName", "name"]
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formArrayNameProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormArrayName, [{
    type: Directive,
    args: [{
      selector: "[formArrayName]",
      providers: [formArrayNameProvider],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formArrayName"]
    }]
  });
})();
function hasInvalidParent(parent) {
  return !(parent instanceof FormGroupName) && !(parent instanceof AbstractFormDirective) && !(parent instanceof FormArrayName);
}
var controlNameBinding = {
  provide: NgControl,
  useExisting: forwardRef(() => FormControlName)
};
var FormControlName = class _FormControlName extends NgControl {
  _ngModelWarningConfig;
  _added = false;
  viewModel;
  control;
  name = null;
  set isDisabled(isDisabled) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      console.warn(disabledAttrWarning);
    }
  }
  model;
  update = new EventEmitter();
  static _ngModelWarningSentOnce = false;
  _ngModelWarningSent = false;
  constructor(parent, validators, asyncValidators, valueAccessors, _ngModelWarningConfig) {
    super();
    this._ngModelWarningConfig = _ngModelWarningConfig;
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
    this.valueAccessor = selectValueAccessor(this, valueAccessors);
  }
  ngOnChanges(changes) {
    if (!this._added) this._setUpControl();
    if (isPropertyUpdated(changes, this.viewModel)) {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        _ngModelWarning("formControlName", _FormControlName, this, this._ngModelWarningConfig);
      }
      this.viewModel = this.model;
      this.formDirective.updateModel(this, this.model);
    }
  }
  ngOnDestroy() {
    this.formDirective?.removeControl(this);
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  _setUpControl() {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      checkParentType(this._parent, this.name);
    }
    this.control = this.formDirective.addControl(this);
    this._added = true;
  }
  static \u0275fac = function FormControlName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlName)(\u0275\u0275directiveInject(ControlContainer, 13), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(NG_VALUE_ACCESSOR, 10), \u0275\u0275directiveInject(NG_MODEL_WITH_FORM_CONTROL_WARNING, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormControlName,
    selectors: [["", "formControlName", ""]],
    inputs: {
      name: [0, "formControlName", "name"],
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"]
    },
    outputs: {
      update: "ngModelChange"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([controlNameBinding]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlName, [{
    type: Directive,
    args: [{
      selector: "[formControlName]",
      providers: [controlNameBinding],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [NG_MODEL_WITH_FORM_CONTROL_WARNING]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formControlName"]
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
function checkParentType(parent, name) {
  if (!(parent instanceof FormGroupName) && parent instanceof AbstractFormGroupDirective) {
    throw ngModelGroupException();
  } else if (!(parent instanceof FormGroupName) && !(parent instanceof AbstractFormDirective) && !(parent instanceof FormArrayName)) {
    throw controlParentException(name);
  }
}
var formDirectiveProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormGroupDirective)
};
var FormGroupDirective = class _FormGroupDirective extends AbstractFormDirective {
  form = null;
  ngSubmit = new EventEmitter();
  get control() {
    return this.form;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FormGroupDirective_BaseFactory;
    return function FormGroupDirective_Factory(__ngFactoryType__) {
      return (\u0275FormGroupDirective_BaseFactory || (\u0275FormGroupDirective_BaseFactory = \u0275\u0275getInheritedFactory(_FormGroupDirective)))(__ngFactoryType__ || _FormGroupDirective);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormGroupDirective,
    selectors: [["", "formGroup", ""]],
    hostBindings: function FormGroupDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("submit", function FormGroupDirective_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function FormGroupDirective_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      form: [0, "formGroup", "form"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formDirectiveProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormGroupDirective, [{
    type: Directive,
    args: [{
      selector: "[formGroup]",
      providers: [formDirectiveProvider],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      exportAs: "ngForm",
      standalone: false
    }]
  }], null, {
    form: [{
      type: Input,
      args: ["formGroup"]
    }],
    ngSubmit: [{
      type: Output
    }]
  });
})();
var SELECT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SelectControlValueAccessor),
  multi: true
};
function _buildValueString$1(id, value) {
  if (id == null) return `${value}`;
  if (value && typeof value === "object") value = "Object";
  return `${id}: ${value}`.slice(0, 50);
}
function _extractId$1(valueString) {
  return valueString.split(":")[0];
}
var SelectControlValueAccessor = class _SelectControlValueAccessor extends BuiltInControlValueAccessor {
  value;
  _optionMap = /* @__PURE__ */ new Map();
  _idCounter = 0;
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new RuntimeError(1201, `compareWith must be a function, but received ${JSON.stringify(fn)}`);
    }
    this._compareWith = fn;
  }
  _compareWith = Object.is;
  appRefInjector = inject(ApplicationRef).injector;
  destroyRef = inject(DestroyRef);
  cdr = inject(ChangeDetectorRef);
  _queuedWrite = false;
  _writeValueAfterRender() {
    if (this._queuedWrite || this.appRefInjector.destroyed) {
      return;
    }
    this._queuedWrite = true;
    afterNextRender({
      write: () => {
        if (this.destroyRef.destroyed) {
          return;
        }
        this._queuedWrite = false;
        this.writeValue(this.value);
      }
    }, {
      injector: this.appRefInjector
    });
  }
  writeValue(value) {
    this.cdr.markForCheck();
    this.value = value;
    const id = this._getOptionId(value);
    const valueString = _buildValueString$1(id, value);
    this.setProperty("value", valueString);
  }
  registerOnChange(fn) {
    this.onChange = (valueString) => {
      this.value = this._getOptionValue(valueString);
      fn(this.value);
    };
  }
  _registerOption() {
    return (this._idCounter++).toString();
  }
  _getOptionId(value) {
    for (const id of this._optionMap.keys()) {
      if (this._compareWith(this._optionMap.get(id), value)) return id;
    }
    return null;
  }
  _getOptionValue(valueString) {
    const id = _extractId$1(valueString);
    return this._optionMap.has(id) ? this._optionMap.get(id) : valueString;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SelectControlValueAccessor_BaseFactory;
    return function SelectControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275SelectControlValueAccessor_BaseFactory || (\u0275SelectControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_SelectControlValueAccessor)))(__ngFactoryType__ || _SelectControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _SelectControlValueAccessor,
    selectors: [["select", "formControlName", "", 3, "multiple", ""], ["select", "formControl", "", 3, "multiple", ""], ["select", "ngModel", "", 3, "multiple", ""]],
    hostBindings: function SelectControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function SelectControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function SelectControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      compareWith: "compareWith"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([SELECT_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]",
      host: {
        "(change)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [SELECT_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, {
    compareWith: [{
      type: Input
    }]
  });
})();
var NgSelectOption = class _NgSelectOption {
  _element;
  _renderer;
  _select;
  id;
  constructor(_element, _renderer, _select) {
    this._element = _element;
    this._renderer = _renderer;
    this._select = _select;
    if (this._select) this.id = this._select._registerOption();
  }
  set ngValue(value) {
    if (this._select == null) return;
    this._select._optionMap.set(this.id, value);
    this._setElementValue(_buildValueString$1(this.id, value));
    this._select._writeValueAfterRender();
  }
  set value(value) {
    this._setElementValue(value);
    this._select?._writeValueAfterRender();
  }
  _setElementValue(value) {
    this._renderer.setProperty(this._element.nativeElement, "value", value);
  }
  ngOnDestroy() {
    this._select?._optionMap.delete(this.id);
    this._select?._writeValueAfterRender();
  }
  static \u0275fac = function NgSelectOption_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgSelectOption)(\u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(SelectControlValueAccessor, 9));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgSelectOption,
    selectors: [["option"]],
    inputs: {
      ngValue: "ngValue",
      value: "value"
    },
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgSelectOption, [{
    type: Directive,
    args: [{
      selector: "option",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: SelectControlValueAccessor,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }], {
    ngValue: [{
      type: Input,
      args: ["ngValue"]
    }],
    value: [{
      type: Input,
      args: ["value"]
    }]
  });
})();
var SELECT_MULTIPLE_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SelectMultipleControlValueAccessor),
  multi: true
};
function _buildValueString(id, value) {
  if (id == null) return `${value}`;
  if (typeof value === "string") value = `'${value}'`;
  if (value && typeof value === "object") value = "Object";
  return `${id}: ${value}`.slice(0, 50);
}
function _extractId(valueString) {
  return valueString.split(":")[0];
}
var SelectMultipleControlValueAccessor = class _SelectMultipleControlValueAccessor extends BuiltInControlValueAccessor {
  value;
  _optionMap = /* @__PURE__ */ new Map();
  _idCounter = 0;
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new RuntimeError(1201, `compareWith must be a function, but received ${JSON.stringify(fn)}`);
    }
    this._compareWith = fn;
  }
  _compareWith = Object.is;
  writeValue(value) {
    this.value = value;
    let optionSelectedStateSetter;
    if (Array.isArray(value)) {
      const ids = value.map((v) => this._getOptionId(v));
      optionSelectedStateSetter = (opt, id) => {
        opt._setSelected(ids.indexOf(id) > -1);
      };
    } else {
      optionSelectedStateSetter = (opt) => {
        opt._setSelected(false);
      };
    }
    this._optionMap.forEach(optionSelectedStateSetter);
  }
  registerOnChange(fn) {
    this.onChange = (element) => {
      const selected = [];
      const selectedOptions = element.selectedOptions;
      if (selectedOptions !== void 0) {
        const options = selectedOptions;
        for (let i = 0; i < options.length; i++) {
          const opt = options[i];
          const val = this._getOptionValue(opt.value);
          selected.push(val);
        }
      } else {
        const options = element.options;
        for (let i = 0; i < options.length; i++) {
          const opt = options[i];
          if (opt.selected) {
            const val = this._getOptionValue(opt.value);
            selected.push(val);
          }
        }
      }
      this.value = selected;
      fn(selected);
    };
  }
  _registerOption(value) {
    const id = (this._idCounter++).toString();
    this._optionMap.set(id, value);
    return id;
  }
  _getOptionId(value) {
    for (const id of this._optionMap.keys()) {
      if (this._compareWith(this._optionMap.get(id)._value, value)) return id;
    }
    return null;
  }
  _getOptionValue(valueString) {
    const id = _extractId(valueString);
    return this._optionMap.has(id) ? this._optionMap.get(id)._value : valueString;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SelectMultipleControlValueAccessor_BaseFactory;
    return function SelectMultipleControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275SelectMultipleControlValueAccessor_BaseFactory || (\u0275SelectMultipleControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_SelectMultipleControlValueAccessor)))(__ngFactoryType__ || _SelectMultipleControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _SelectMultipleControlValueAccessor,
    selectors: [["select", "multiple", "", "formControlName", ""], ["select", "multiple", "", "formControl", ""], ["select", "multiple", "", "ngModel", ""]],
    hostBindings: function SelectMultipleControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function SelectMultipleControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target);
        })("blur", function SelectMultipleControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      compareWith: "compareWith"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([SELECT_MULTIPLE_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectMultipleControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "select[multiple][formControlName],select[multiple][formControl],select[multiple][ngModel]",
      host: {
        "(change)": "onChange($event.target)",
        "(blur)": "onTouched()"
      },
      providers: [SELECT_MULTIPLE_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, {
    compareWith: [{
      type: Input
    }]
  });
})();
var \u0275NgSelectMultipleOption = class _\u0275NgSelectMultipleOption {
  _element;
  _renderer;
  _select;
  id;
  _value;
  constructor(_element, _renderer, _select) {
    this._element = _element;
    this._renderer = _renderer;
    this._select = _select;
    if (this._select) {
      this.id = this._select._registerOption(this);
    }
  }
  set ngValue(value) {
    if (this._select == null) return;
    this._value = value;
    this._setElementValue(_buildValueString(this.id, value));
    this._select.writeValue(this._select.value);
  }
  set value(value) {
    if (this._select) {
      this._value = value;
      this._setElementValue(_buildValueString(this.id, value));
      this._select.writeValue(this._select.value);
    } else {
      this._setElementValue(value);
    }
  }
  _setElementValue(value) {
    this._renderer.setProperty(this._element.nativeElement, "value", value);
  }
  _setSelected(selected) {
    this._renderer.setProperty(this._element.nativeElement, "selected", selected);
  }
  ngOnDestroy() {
    if (this._select) {
      this._select._optionMap.delete(this.id);
      this._select.writeValue(this._select.value);
    }
  }
  static \u0275fac = function \u0275NgSelectMultipleOption_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _\u0275NgSelectMultipleOption)(\u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(SelectMultipleControlValueAccessor, 9));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _\u0275NgSelectMultipleOption,
    selectors: [["option"]],
    inputs: {
      ngValue: "ngValue",
      value: "value"
    },
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(\u0275NgSelectMultipleOption, [{
    type: Directive,
    args: [{
      selector: "option",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: SelectMultipleControlValueAccessor,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }], {
    ngValue: [{
      type: Input,
      args: ["ngValue"]
    }],
    value: [{
      type: Input,
      args: ["value"]
    }]
  });
})();
function toInteger(value) {
  return typeof value === "number" ? value : parseInt(value, 10);
}
function toFloat(value) {
  return typeof value === "number" ? value : parseFloat(value);
}
var AbstractValidatorDirective = class _AbstractValidatorDirective {
  _validator = nullValidator;
  _onChange;
  _enabled;
  ngOnChanges(changes) {
    if (this.inputName in changes) {
      const input = this.normalizeInput(changes[this.inputName].currentValue);
      this._enabled = this.enabled(input);
      this._validator = this._enabled ? this.createValidator(input) : nullValidator;
      this._onChange?.();
    }
  }
  validate(control) {
    return this._validator(control);
  }
  registerOnValidatorChange(fn) {
    this._onChange = fn;
  }
  enabled(input) {
    return input != null;
  }
  static \u0275fac = function AbstractValidatorDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AbstractValidatorDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AbstractValidatorDirective,
    features: [\u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractValidatorDirective, [{
    type: Directive
  }], null, null);
})();
var MAX_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxValidator),
  multi: true
};
var MaxValidator = class _MaxValidator extends AbstractValidatorDirective {
  max;
  inputName = "max";
  normalizeInput = (input) => toFloat(input);
  createValidator = (max) => maxValidator(max);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MaxValidator_BaseFactory;
    return function MaxValidator_Factory(__ngFactoryType__) {
      return (\u0275MaxValidator_BaseFactory || (\u0275MaxValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MaxValidator)))(__ngFactoryType__ || _MaxValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MaxValidator,
    selectors: [["input", "type", "number", "max", "", "formControlName", ""], ["input", "type", "number", "max", "", "formControl", ""], ["input", "type", "number", "max", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MaxValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("max", ctx._enabled ? ctx.max : null);
      }
    },
    inputs: {
      max: "max"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MAX_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=number][max][formControlName],input[type=number][max][formControl],input[type=number][max][ngModel]",
      providers: [MAX_VALIDATOR],
      host: {
        "[attr.max]": "_enabled ? max : null"
      },
      standalone: false
    }]
  }], null, {
    max: [{
      type: Input
    }]
  });
})();
var MIN_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinValidator),
  multi: true
};
var MinValidator = class _MinValidator extends AbstractValidatorDirective {
  min;
  inputName = "min";
  normalizeInput = (input) => toFloat(input);
  createValidator = (min) => minValidator(min);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MinValidator_BaseFactory;
    return function MinValidator_Factory(__ngFactoryType__) {
      return (\u0275MinValidator_BaseFactory || (\u0275MinValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MinValidator)))(__ngFactoryType__ || _MinValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MinValidator,
    selectors: [["input", "type", "number", "min", "", "formControlName", ""], ["input", "type", "number", "min", "", "formControl", ""], ["input", "type", "number", "min", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MinValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("min", ctx._enabled ? ctx.min : null);
      }
    },
    inputs: {
      min: "min"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MIN_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MinValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=number][min][formControlName],input[type=number][min][formControl],input[type=number][min][ngModel]",
      providers: [MIN_VALIDATOR],
      host: {
        "[attr.min]": "_enabled ? min : null"
      },
      standalone: false
    }]
  }], null, {
    min: [{
      type: Input
    }]
  });
})();
var REQUIRED_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => RequiredValidator),
  multi: true
};
var CHECKBOX_REQUIRED_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => CheckboxRequiredValidator),
  multi: true
};
var RequiredValidator = class _RequiredValidator extends AbstractValidatorDirective {
  required;
  inputName = "required";
  normalizeInput = booleanAttribute;
  createValidator = (input) => requiredValidator;
  enabled(input) {
    return input;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275RequiredValidator_BaseFactory;
    return function RequiredValidator_Factory(__ngFactoryType__) {
      return (\u0275RequiredValidator_BaseFactory || (\u0275RequiredValidator_BaseFactory = \u0275\u0275getInheritedFactory(_RequiredValidator)))(__ngFactoryType__ || _RequiredValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _RequiredValidator,
    selectors: [["", "required", "", "formControlName", "", 3, "type", "checkbox"], ["", "required", "", "formControl", "", 3, "type", "checkbox"], ["", "required", "", "ngModel", "", 3, "type", "checkbox"]],
    hostVars: 1,
    hostBindings: function RequiredValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("required", ctx._enabled ? "" : null);
      }
    },
    inputs: {
      required: "required"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([REQUIRED_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RequiredValidator, [{
    type: Directive,
    args: [{
      selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]",
      providers: [REQUIRED_VALIDATOR],
      host: {
        "[attr.required]": '_enabled ? "" : null'
      },
      standalone: false
    }]
  }], null, {
    required: [{
      type: Input
    }]
  });
})();
var CheckboxRequiredValidator = class _CheckboxRequiredValidator extends RequiredValidator {
  createValidator = (input) => requiredTrueValidator;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275CheckboxRequiredValidator_BaseFactory;
    return function CheckboxRequiredValidator_Factory(__ngFactoryType__) {
      return (\u0275CheckboxRequiredValidator_BaseFactory || (\u0275CheckboxRequiredValidator_BaseFactory = \u0275\u0275getInheritedFactory(_CheckboxRequiredValidator)))(__ngFactoryType__ || _CheckboxRequiredValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CheckboxRequiredValidator,
    selectors: [["input", "type", "checkbox", "required", "", "formControlName", ""], ["input", "type", "checkbox", "required", "", "formControl", ""], ["input", "type", "checkbox", "required", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function CheckboxRequiredValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("required", ctx._enabled ? "" : null);
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([CHECKBOX_REQUIRED_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckboxRequiredValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=checkbox][required][formControlName],input[type=checkbox][required][formControl],input[type=checkbox][required][ngModel]",
      providers: [CHECKBOX_REQUIRED_VALIDATOR],
      host: {
        "[attr.required]": '_enabled ? "" : null'
      },
      standalone: false
    }]
  }], null, null);
})();
var EMAIL_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => EmailValidator),
  multi: true
};
var EmailValidator = class _EmailValidator extends AbstractValidatorDirective {
  email;
  inputName = "email";
  normalizeInput = booleanAttribute;
  createValidator = (input) => emailValidator;
  enabled(input) {
    return input;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275EmailValidator_BaseFactory;
    return function EmailValidator_Factory(__ngFactoryType__) {
      return (\u0275EmailValidator_BaseFactory || (\u0275EmailValidator_BaseFactory = \u0275\u0275getInheritedFactory(_EmailValidator)))(__ngFactoryType__ || _EmailValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _EmailValidator,
    selectors: [["", "email", "", "formControlName", ""], ["", "email", "", "formControl", ""], ["", "email", "", "ngModel", ""]],
    inputs: {
      email: "email"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([EMAIL_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailValidator, [{
    type: Directive,
    args: [{
      selector: "[email][formControlName],[email][formControl],[email][ngModel]",
      providers: [EMAIL_VALIDATOR],
      standalone: false
    }]
  }], null, {
    email: [{
      type: Input
    }]
  });
})();
var MIN_LENGTH_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinLengthValidator),
  multi: true
};
var MinLengthValidator = class _MinLengthValidator extends AbstractValidatorDirective {
  minlength;
  inputName = "minlength";
  normalizeInput = (input) => toInteger(input);
  createValidator = (minlength) => minLengthValidator(minlength);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MinLengthValidator_BaseFactory;
    return function MinLengthValidator_Factory(__ngFactoryType__) {
      return (\u0275MinLengthValidator_BaseFactory || (\u0275MinLengthValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MinLengthValidator)))(__ngFactoryType__ || _MinLengthValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MinLengthValidator,
    selectors: [["", "minlength", "", "formControlName", ""], ["", "minlength", "", "formControl", ""], ["", "minlength", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MinLengthValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("minlength", ctx._enabled ? ctx.minlength : null);
      }
    },
    inputs: {
      minlength: "minlength"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MIN_LENGTH_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MinLengthValidator, [{
    type: Directive,
    args: [{
      selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]",
      providers: [MIN_LENGTH_VALIDATOR],
      host: {
        "[attr.minlength]": "_enabled ? minlength : null"
      },
      standalone: false
    }]
  }], null, {
    minlength: [{
      type: Input
    }]
  });
})();
var MAX_LENGTH_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxLengthValidator),
  multi: true
};
var MaxLengthValidator = class _MaxLengthValidator extends AbstractValidatorDirective {
  maxlength;
  inputName = "maxlength";
  normalizeInput = (input) => toInteger(input);
  createValidator = (maxlength) => maxLengthValidator(maxlength);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MaxLengthValidator_BaseFactory;
    return function MaxLengthValidator_Factory(__ngFactoryType__) {
      return (\u0275MaxLengthValidator_BaseFactory || (\u0275MaxLengthValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MaxLengthValidator)))(__ngFactoryType__ || _MaxLengthValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MaxLengthValidator,
    selectors: [["", "maxlength", "", "formControlName", ""], ["", "maxlength", "", "formControl", ""], ["", "maxlength", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MaxLengthValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("maxlength", ctx._enabled ? ctx.maxlength : null);
      }
    },
    inputs: {
      maxlength: "maxlength"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MAX_LENGTH_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxLengthValidator, [{
    type: Directive,
    args: [{
      selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]",
      providers: [MAX_LENGTH_VALIDATOR],
      host: {
        "[attr.maxlength]": "_enabled ? maxlength : null"
      },
      standalone: false
    }]
  }], null, {
    maxlength: [{
      type: Input
    }]
  });
})();
var PATTERN_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => PatternValidator),
  multi: true
};
var PatternValidator = class _PatternValidator extends AbstractValidatorDirective {
  pattern;
  inputName = "pattern";
  normalizeInput = (input) => input;
  createValidator = (input) => patternValidator(input);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275PatternValidator_BaseFactory;
    return function PatternValidator_Factory(__ngFactoryType__) {
      return (\u0275PatternValidator_BaseFactory || (\u0275PatternValidator_BaseFactory = \u0275\u0275getInheritedFactory(_PatternValidator)))(__ngFactoryType__ || _PatternValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _PatternValidator,
    selectors: [["", "pattern", "", "formControlName", ""], ["", "pattern", "", "formControl", ""], ["", "pattern", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function PatternValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("pattern", ctx._enabled ? ctx.pattern : null);
      }
    },
    inputs: {
      pattern: "pattern"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([PATTERN_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatternValidator, [{
    type: Directive,
    args: [{
      selector: "[pattern][formControlName],[pattern][formControl],[pattern][ngModel]",
      providers: [PATTERN_VALIDATOR],
      host: {
        "[attr.pattern]": "_enabled ? pattern : null"
      },
      standalone: false
    }]
  }], null, {
    pattern: [{
      type: Input
    }]
  });
})();
var SHARED_FORM_DIRECTIVES = [\u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator];
var TEMPLATE_DRIVEN_DIRECTIVES = [NgModel, NgModelGroup, NgForm];
var REACTIVE_DRIVEN_DIRECTIVES = [FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName];
var \u0275InternalFormsSharedModule = class _\u0275InternalFormsSharedModule {
  static \u0275fac = function \u0275InternalFormsSharedModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _\u0275InternalFormsSharedModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _\u0275InternalFormsSharedModule,
    declarations: [\u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator],
    exports: [\u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(\u0275InternalFormsSharedModule, [{
    type: NgModule,
    args: [{
      declarations: SHARED_FORM_DIRECTIVES,
      exports: SHARED_FORM_DIRECTIVES
    }]
  }], null, null);
})();
function isAbstractControlOptions(options) {
  return !!options && (options.asyncValidators !== void 0 || options.validators !== void 0 || options.updateOn !== void 0);
}
var FormBuilder = class _FormBuilder {
  useNonNullable = false;
  get nonNullable() {
    const nnfb = new _FormBuilder();
    nnfb.useNonNullable = true;
    return nnfb;
  }
  group(controls, options = null) {
    const reducedControls = this._reduceControls(controls);
    let newOptions = {};
    if (isAbstractControlOptions(options)) {
      newOptions = options;
    } else if (options !== null) {
      newOptions.validators = options.validator;
      newOptions.asyncValidators = options.asyncValidator;
    }
    return new FormGroup(reducedControls, newOptions);
  }
  record(controls, options = null) {
    const reducedControls = this._reduceControls(controls);
    return new FormRecord(reducedControls, options);
  }
  control(formState, validatorOrOpts, asyncValidator) {
    let newOptions = {};
    if (!this.useNonNullable) {
      return new FormControl(formState, validatorOrOpts, asyncValidator);
    }
    if (isAbstractControlOptions(validatorOrOpts)) {
      newOptions = validatorOrOpts;
    } else {
      newOptions.validators = validatorOrOpts;
      newOptions.asyncValidators = asyncValidator;
    }
    return new FormControl(formState, __spreadProps(__spreadValues({}, newOptions), {
      nonNullable: true
    }));
  }
  array(controls, validatorOrOpts, asyncValidator) {
    const createdControls = controls.map((c) => this._createControl(c));
    return new FormArray(createdControls, validatorOrOpts, asyncValidator);
  }
  _reduceControls(controls) {
    const createdControls = {};
    Object.keys(controls).forEach((controlName) => {
      createdControls[controlName] = this._createControl(controls[controlName]);
    });
    return createdControls;
  }
  _createControl(controls) {
    if (controls instanceof FormControl) {
      return controls;
    } else if (controls instanceof AbstractControl) {
      return controls;
    } else if (Array.isArray(controls)) {
      const value = controls[0];
      const validator = controls.length > 1 ? controls[1] : null;
      const asyncValidator = controls.length > 2 ? controls[2] : null;
      return this.control(value, validator, asyncValidator);
    } else {
      return this.control(controls);
    }
  }
  static \u0275fac = function FormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormBuilder)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _FormBuilder,
    factory: _FormBuilder.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormBuilder, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var NonNullableFormBuilder = class _NonNullableFormBuilder {
  static \u0275fac = function NonNullableFormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NonNullableFormBuilder)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _NonNullableFormBuilder,
    factory: () => (() => inject(FormBuilder).nonNullable)(),
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NonNullableFormBuilder, [{
    type: Injectable,
    args: [{
      providedIn: "root",
      useFactory: () => inject(FormBuilder).nonNullable
    }]
  }], null, null);
})();
var UntypedFormBuilder = class _UntypedFormBuilder extends FormBuilder {
  group(controlsConfig, options = null) {
    return super.group(controlsConfig, options);
  }
  control(formState, validatorOrOpts, asyncValidator) {
    return super.control(formState, validatorOrOpts, asyncValidator);
  }
  array(controlsConfig, validatorOrOpts, asyncValidator) {
    return super.array(controlsConfig, validatorOrOpts, asyncValidator);
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275UntypedFormBuilder_BaseFactory;
    return function UntypedFormBuilder_Factory(__ngFactoryType__) {
      return (\u0275UntypedFormBuilder_BaseFactory || (\u0275UntypedFormBuilder_BaseFactory = \u0275\u0275getInheritedFactory(_UntypedFormBuilder)))(__ngFactoryType__ || _UntypedFormBuilder);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _UntypedFormBuilder,
    factory: _UntypedFormBuilder.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UntypedFormBuilder, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var FormsModule = class _FormsModule {
  static withConfig(opts) {
    return {
      ngModule: _FormsModule,
      providers: [{
        provide: CALL_SET_DISABLED_STATE,
        useValue: opts.callSetDisabledState ?? setDisabledStateDefault
      }]
    };
  }
  static \u0275fac = function FormsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _FormsModule,
    declarations: [NgModel, NgModelGroup, NgForm],
    exports: [\u0275InternalFormsSharedModule, NgModel, NgModelGroup, NgForm]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [\u0275InternalFormsSharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormsModule, [{
    type: NgModule,
    args: [{
      declarations: TEMPLATE_DRIVEN_DIRECTIVES,
      exports: [\u0275InternalFormsSharedModule, TEMPLATE_DRIVEN_DIRECTIVES]
    }]
  }], null, null);
})();
var ReactiveFormsModule = class _ReactiveFormsModule {
  static withConfig(opts) {
    return {
      ngModule: _ReactiveFormsModule,
      providers: [{
        provide: NG_MODEL_WITH_FORM_CONTROL_WARNING,
        useValue: opts.warnOnNgModelWithFormControl ?? "always"
      }, {
        provide: CALL_SET_DISABLED_STATE,
        useValue: opts.callSetDisabledState ?? setDisabledStateDefault
      }]
    };
  }
  static \u0275fac = function ReactiveFormsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactiveFormsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ReactiveFormsModule,
    declarations: [FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName],
    exports: [\u0275InternalFormsSharedModule, FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [\u0275InternalFormsSharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReactiveFormsModule, [{
    type: NgModule,
    args: [{
      declarations: [REACTIVE_DRIVEN_DIRECTIVES],
      exports: [\u0275InternalFormsSharedModule, REACTIVE_DRIVEN_DIRECTIVES]
    }]
  }], null, null);
})();

// src/app/shared/ui/badge/badge.component.ts
var _c0 = ["*"];
var BadgeComponent = class _BadgeComponent {
  constructor() {
    this.tone = "neutral";
  }
  static {
    this.\u0275fac = function BadgeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BadgeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BadgeComponent, selectors: [["app-badge"]], inputs: { tone: "tone" }, ngContentSelectors: _c0, decls: 2, vars: 10, consts: [[1, "ui-badge"]], template: function BadgeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275domElementStart(0, "span", 0);
        \u0275\u0275projection(1);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("ui-badge--neutral", ctx.tone === "neutral")("ui-badge--positive", ctx.tone === "positive")("ui-badge--warning", ctx.tone === "warning")("ui-badge--danger", ctx.tone === "danger")("ui-badge--accent", ctx.tone === "accent");
      }
    }, dependencies: [CommonModule], styles: ["\n.ui-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  padding: 2px var(--space-2);\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.4;\n  white-space: nowrap;\n}\n.ui-badge--neutral[_ngcontent-%COMP%] {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  border-color: var(--color-border);\n}\n.ui-badge--positive[_ngcontent-%COMP%] {\n  background-color: rgba(47, 125, 79, 0.1);\n  color: var(--color-positive);\n  border-color: rgba(47, 125, 79, 0.28);\n}\n.ui-badge--warning[_ngcontent-%COMP%] {\n  background-color: rgba(183, 121, 31, 0.1);\n  color: var(--color-warning);\n  border-color: rgba(183, 121, 31, 0.28);\n}\n.ui-badge--danger[_ngcontent-%COMP%] {\n  background-color: rgba(176, 58, 46, 0.1);\n  color: var(--color-danger);\n  border-color: rgba(176, 58, 46, 0.28);\n}\n.ui-badge--accent[_ngcontent-%COMP%] {\n  background-color: rgba(31, 95, 91, 0.1);\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.28);\n}\n/*# sourceMappingURL=badge.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BadgeComponent, [{
    type: Component,
    args: [{ selector: "app-badge", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <span
      class="ui-badge"
      [class.ui-badge--neutral]="tone === 'neutral'"
      [class.ui-badge--positive]="tone === 'positive'"
      [class.ui-badge--warning]="tone === 'warning'"
      [class.ui-badge--danger]="tone === 'danger'"
      [class.ui-badge--accent]="tone === 'accent'"
    >
      <ng-content />
    </span>
  `, styles: ["/* angular:styles/component:scss;a3f8eca21234067dae488e547a489ccff8c6159892f5399303016b2c53da70b5;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/badge/badge.component.ts */\n.ui-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  padding: 2px var(--space-2);\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.4;\n  white-space: nowrap;\n}\n.ui-badge--neutral {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  border-color: var(--color-border);\n}\n.ui-badge--positive {\n  background-color: rgba(47, 125, 79, 0.1);\n  color: var(--color-positive);\n  border-color: rgba(47, 125, 79, 0.28);\n}\n.ui-badge--warning {\n  background-color: rgba(183, 121, 31, 0.1);\n  color: var(--color-warning);\n  border-color: rgba(183, 121, 31, 0.28);\n}\n.ui-badge--danger {\n  background-color: rgba(176, 58, 46, 0.1);\n  color: var(--color-danger);\n  border-color: rgba(176, 58, 46, 0.28);\n}\n.ui-badge--accent {\n  background-color: rgba(31, 95, 91, 0.1);\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.28);\n}\n/*# sourceMappingURL=badge.component.css.map */\n"] }]
  }], null, { tone: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BadgeComponent, { className: "BadgeComponent", filePath: "src/app/shared/ui/badge/badge.component.ts", lineNumber: 68 });
})();

// src/app/shared/ui/barcode-scanner/barcode-scanner.component.ts
var _c02 = ["videoEl"];
function BarcodeScannerComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.engineLabel());
  }
}
function BarcodeScannerComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 10);
  }
}
function BarcodeScannerComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Camera paused");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-button", 17);
    \u0275\u0275listener("clicked", function BarcodeScannerComponent_Conditional_13_Template_app_button_clicked_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startCamera());
    });
    \u0275\u0275text(5, " Start camera ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CameraIcon)("size", 28);
  }
}
function BarcodeScannerComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CameraOffIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function BarcodeScannerComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 17);
    \u0275\u0275listener("clicked", function BarcodeScannerComponent_Conditional_21_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startCamera());
    });
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Camera");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CameraIcon)("size", 15);
  }
}
var DEFAULT_FORMATS = [
  "code_128",
  "code_39",
  "ean_13",
  "ean_8",
  "qr_code",
  "upc_a",
  "upc_e",
  "data_matrix"
];
var BarcodeScannerComponent = class _BarcodeScannerComponent {
  constructor() {
    this.title = "Scan barcode or QR";
    this.autoStart = true;
    this.stopOnScan = true;
    this.scanned = new EventEmitter();
    this.closed = new EventEmitter();
    this.CameraIcon = Camera;
    this.CameraOffIcon = CameraOff;
    this.QrCodeIcon = QrCode;
    this.SearchIcon = Search;
    this.XIcon = X;
    this.scanning = signal(false, ...ngDevMode ? [{ debugName: "scanning" }] : (
      /* istanbul ignore next */
      []
    ));
    this.errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.engineLabel = signal("", ...ngDevMode ? [{ debugName: "engineLabel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.manualCode = "";
    this.stream = null;
    this.rafId = null;
    this.zxingControls = null;
    this.lastScannedCode = "";
    this.lastScannedAt = 0;
    this.destroyed = false;
  }
  ngAfterViewInit() {
    if (this.autoStart) {
      void this.startCamera();
    }
  }
  ngOnDestroy() {
    this.destroyed = true;
    this.stopCamera();
  }
  startCamera() {
    return __async(this, null, function* () {
      this.stopCamera();
      this.errorMessage.set("");
      if (typeof navigator === "undefined" || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.errorMessage.set("Camera access is not available in this browser. Enter the barcode manually below.");
        return;
      }
      try {
        this.stream = yield navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false
        });
        if (this.destroyed) {
          this.stopCamera();
          return;
        }
        const video = this.videoRef?.nativeElement;
        if (!video) {
          return;
        }
        video.srcObject = this.stream;
        yield video.play();
        this.scanning.set(true);
        const detectorCtor = window.BarcodeDetector;
        if (detectorCtor) {
          yield this.startNativeDetector(video, detectorCtor);
        } else {
          yield this.startZxingFallback(video);
        }
      } catch (e) {
        this.stopCamera();
        this.errorMessage.set("Could not open camera. Check camera permissions or enter the barcode manually below.");
      }
    });
  }
  stopCamera() {
    this.scanning.set(false);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.zxingControls) {
      try {
        this.zxingControls.stop();
      } catch (e) {
      }
      this.zxingControls = null;
    }
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    const video = this.videoRef?.nativeElement;
    if (video) {
      video.srcObject = null;
    }
  }
  submitManualCode() {
    const trimmed = this.manualCode.trim();
    if (!trimmed) {
      return;
    }
    this.manualCode = "";
    this.emitCode(trimmed);
  }
  close() {
    this.stopCamera();
    this.closed.emit();
  }
  startNativeDetector(video, DetectorCtor) {
    return __async(this, null, function* () {
      this.engineLabel.set("Native BarcodeDetector");
      let formats = DEFAULT_FORMATS;
      if (DetectorCtor.getSupportedFormats) {
        try {
          const supported = yield DetectorCtor.getSupportedFormats();
          if (supported.length > 0) {
            formats = DEFAULT_FORMATS.filter((f) => supported.includes(f));
            if (formats.length === 0) {
              formats = supported;
            }
          }
        } catch (e) {
          formats = DEFAULT_FORMATS;
        }
      }
      const detector = new DetectorCtor({ formats });
      const tick = () => __async(this, null, function* () {
        if (!this.scanning() || this.destroyed) {
          return;
        }
        if (video.readyState >= 2) {
          try {
            const barcodes = yield detector.detect(video);
            const first = barcodes.find((b) => Boolean(b.rawValue?.trim()));
            if (first?.rawValue) {
              this.emitCode(first.rawValue.trim());
              if (!this.scanning()) {
                return;
              }
            }
          } catch (e) {
          }
        }
        this.rafId = requestAnimationFrame(() => {
          void tick();
        });
      });
      this.rafId = requestAnimationFrame(() => {
        void tick();
      });
    });
  }
  startZxingFallback(video) {
    return __async(this, null, function* () {
      try {
        const zxingPackage = "@zxing/browser";
        const mod = yield import(
          /* @vite-ignore */
          zxingPackage
        );
        if (!mod.BrowserMultiFormatReader) {
          throw new Error("BrowserMultiFormatReader unavailable");
        }
        this.engineLabel.set("ZXing scanner");
        const reader = new mod.BrowserMultiFormatReader();
        this.zxingControls = yield reader.decodeFromVideoElement(video, (result) => {
          const text = result?.getText()?.trim();
          if (text) {
            this.emitCode(text);
          }
        });
      } catch (e) {
        this.stopCamera();
        this.errorMessage.set("Camera barcode decoding is not supported in this browser. Enter the barcode manually below.");
      }
    });
  }
  emitCode(code) {
    const now = Date.now();
    if (code === this.lastScannedCode && now - this.lastScannedAt < 1500) {
      return;
    }
    this.lastScannedCode = code;
    this.lastScannedAt = now;
    if (this.stopOnScan) {
      this.stopCamera();
    }
    this.scanned.emit(code);
  }
  static {
    this.\u0275fac = function BarcodeScannerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BarcodeScannerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BarcodeScannerComponent, selectors: [["app-barcode-scanner"]], viewQuery: function BarcodeScannerComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.videoRef = _t.first);
      }
    }, inputs: { title: "title", autoStart: "autoStart", stopOnScan: "stopOnScan" }, outputs: { scanned: "scanned", closed: "closed" }, decls: 22, vars: 12, consts: [["videoEl", ""], [1, "barcode-scanner"], [1, "barcode-scanner__header"], [1, "barcode-scanner__title-wrap"], [3, "img", "size"], [1, "barcode-scanner__title"], [1, "barcode-scanner__engine"], ["type", "button", "aria-label", "Close scanner", 1, "barcode-scanner__close", 3, "click"], [1, "barcode-scanner__viewport"], ["autoplay", "", "playsinline", "", "muted", "", 1, "barcode-scanner__video"], ["aria-hidden", "true", 1, "barcode-scanner__reticle"], [1, "barcode-scanner__placeholder"], [1, "barcode-scanner__error"], [1, "barcode-scanner__manual", 3, "ngSubmit"], ["type", "text", "name", "manualCode", "placeholder", "Or type / scan barcode with USB scanner...", "autocomplete", "off", 1, "barcode-scanner__input", 3, "ngModelChange", "ngModel"], ["variant", "primary", "size", "sm", "type", "submit"], ["variant", "secondary", "size", "sm"], ["variant", "secondary", "size", "sm", 3, "clicked"]], template: function BarcodeScannerComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3);
        \u0275\u0275element(3, "lucide-icon", 4);
        \u0275\u0275elementStart(4, "span", 5);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, BarcodeScannerComponent_Conditional_6_Template, 2, 1, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 7);
        \u0275\u0275listener("click", function BarcodeScannerComponent_Template_button_click_7_listener() {
          return ctx.close();
        });
        \u0275\u0275element(8, "lucide-icon", 4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 8);
        \u0275\u0275element(10, "video", 9, 0);
        \u0275\u0275conditionalCreate(12, BarcodeScannerComponent_Conditional_12_Template, 1, 0, "div", 10)(13, BarcodeScannerComponent_Conditional_13_Template, 6, 2, "div", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, BarcodeScannerComponent_Conditional_14_Template, 4, 3, "div", 12);
        \u0275\u0275elementStart(15, "form", 13);
        \u0275\u0275listener("ngSubmit", function BarcodeScannerComponent_Template_form_ngSubmit_15_listener() {
          return ctx.submitManualCode();
        });
        \u0275\u0275elementStart(16, "input", 14);
        \u0275\u0275twoWayListener("ngModelChange", function BarcodeScannerComponent_Template_input_ngModelChange_16_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.manualCode, $event) || (ctx.manualCode = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "app-button", 15);
        \u0275\u0275element(18, "lucide-icon", 4);
        \u0275\u0275elementStart(19, "span");
        \u0275\u0275text(20, "Find lot");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(21, BarcodeScannerComponent_Conditional_21_Template, 4, 2, "app-button", 16);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.QrCodeIcon)("size", 18);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.engineLabel() ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.XIcon)("size", 18);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.scanning() ? 12 : !ctx.errorMessage() ? 13 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.errorMessage() ? 14 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.manualCode);
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.SearchIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.scanning() && !ctx.errorMessage() ? 21 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, LucideAngularModule, LucideAngularComponent, ButtonComponent], styles: ["\n.barcode-scanner[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.barcode-scanner__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.barcode-scanner__title-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  color: var(--color-ink);\n  font-weight: 600;\n  font-size: var(--font-size-body);\n}\n.barcode-scanner__engine[_ngcontent-%COMP%] {\n  font-size: var(--font-size-caption);\n  font-weight: 500;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 2px 6px;\n}\n.barcode-scanner__close[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  color: var(--color-muted);\n  cursor: pointer;\n  padding: var(--space-1);\n  border-radius: var(--radius-sm);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.barcode-scanner__close[_ngcontent-%COMP%]:hover {\n  color: var(--color-ink);\n  background-color: var(--color-page);\n}\n.barcode-scanner__viewport[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-height: 260px;\n  aspect-ratio: 16/9;\n  background-color: #111827;\n  border-radius: var(--radius-sm);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.barcode-scanner__video[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.barcode-scanner__reticle[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 68%;\n  height: 52%;\n  border: 2px solid var(--color-accent);\n  border-radius: var(--radius-sm);\n  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.25);\n  pointer-events: none;\n}\n.barcode-scanner__placeholder[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  color: #e5e7eb;\n  font-size: var(--font-size-caption);\n}\n.barcode-scanner__error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius-sm);\n  background-color: #fef3c7;\n  color: #92400e;\n  font-size: var(--font-size-caption);\n}\n.barcode-scanner__manual[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.barcode-scanner__input[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n  height: 36px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n}\n.barcode-scanner__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n/*# sourceMappingURL=barcode-scanner.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BarcodeScannerComponent, [{
    type: Component,
    args: [{ selector: "app-barcode-scanner", standalone: true, imports: [CommonModule, FormsModule, LucideAngularModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="barcode-scanner">\n  <div class="barcode-scanner__header">\n    <div class="barcode-scanner__title-wrap">\n      <lucide-icon [img]="QrCodeIcon" [size]="18"></lucide-icon>\n      <span class="barcode-scanner__title">{{ title }}</span>\n      @if (engineLabel()) {\n        <span class="barcode-scanner__engine">{{ engineLabel() }}</span>\n      }\n    </div>\n    <button\n      type="button"\n      class="barcode-scanner__close"\n      aria-label="Close scanner"\n      (click)="close()"\n    >\n      <lucide-icon [img]="XIcon" [size]="18"></lucide-icon>\n    </button>\n  </div>\n\n  <div class="barcode-scanner__viewport">\n    <video\n      #videoEl\n      class="barcode-scanner__video"\n      autoplay\n      playsinline\n      muted\n    ></video>\n\n    @if (scanning()) {\n      <div class="barcode-scanner__reticle" aria-hidden="true"></div>\n    } @else if (!errorMessage()) {\n      <div class="barcode-scanner__placeholder">\n        <lucide-icon [img]="CameraIcon" [size]="28"></lucide-icon>\n        <span>Camera paused</span>\n        <app-button variant="secondary" size="sm" (clicked)="startCamera()">\n          Start camera\n        </app-button>\n      </div>\n    }\n  </div>\n\n  @if (errorMessage()) {\n    <div class="barcode-scanner__error">\n      <lucide-icon [img]="CameraOffIcon" [size]="16"></lucide-icon>\n      <span>{{ errorMessage() }}</span>\n    </div>\n  }\n\n  <form class="barcode-scanner__manual" (ngSubmit)="submitManualCode()">\n    <input\n      type="text"\n      class="barcode-scanner__input"\n      name="manualCode"\n      [(ngModel)]="manualCode"\n      placeholder="Or type / scan barcode with USB scanner..."\n      autocomplete="off"\n    />\n    <app-button variant="primary" size="sm" type="submit">\n      <lucide-icon [img]="SearchIcon" [size]="15"></lucide-icon>\n      <span>Find lot</span>\n    </app-button>\n    @if (!scanning() && !errorMessage()) {\n      <app-button variant="secondary" size="sm" (clicked)="startCamera()">\n        <lucide-icon [img]="CameraIcon" [size]="15"></lucide-icon>\n        <span>Camera</span>\n      </app-button>\n    }\n  </form>\n</div>\n', styles: ["/* src/app/shared/ui/barcode-scanner/barcode-scanner.component.scss */\n.barcode-scanner {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  padding: var(--space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.barcode-scanner__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.barcode-scanner__title-wrap {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  color: var(--color-ink);\n  font-weight: 600;\n  font-size: var(--font-size-body);\n}\n.barcode-scanner__engine {\n  font-size: var(--font-size-caption);\n  font-weight: 500;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 2px 6px;\n}\n.barcode-scanner__close {\n  border: none;\n  background: transparent;\n  color: var(--color-muted);\n  cursor: pointer;\n  padding: var(--space-1);\n  border-radius: var(--radius-sm);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.barcode-scanner__close:hover {\n  color: var(--color-ink);\n  background-color: var(--color-page);\n}\n.barcode-scanner__viewport {\n  position: relative;\n  width: 100%;\n  max-height: 260px;\n  aspect-ratio: 16/9;\n  background-color: #111827;\n  border-radius: var(--radius-sm);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.barcode-scanner__video {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.barcode-scanner__reticle {\n  position: absolute;\n  width: 68%;\n  height: 52%;\n  border: 2px solid var(--color-accent);\n  border-radius: var(--radius-sm);\n  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.25);\n  pointer-events: none;\n}\n.barcode-scanner__placeholder {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  color: #e5e7eb;\n  font-size: var(--font-size-caption);\n}\n.barcode-scanner__error {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius-sm);\n  background-color: #fef3c7;\n  color: #92400e;\n  font-size: var(--font-size-caption);\n}\n.barcode-scanner__manual {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-wrap: wrap;\n}\n.barcode-scanner__input {\n  flex: 1 1 200px;\n  height: 36px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n}\n.barcode-scanner__input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n/*# sourceMappingURL=barcode-scanner.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], autoStart: [{
    type: Input
  }], stopOnScan: [{
    type: Input
  }], scanned: [{
    type: Output
  }], closed: [{
    type: Output
  }], videoRef: [{
    type: ViewChild,
    args: ["videoEl"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BarcodeScannerComponent, { className: "BarcodeScannerComponent", filePath: "src/app/shared/ui/barcode-scanner/barcode-scanner.component.ts", lineNumber: 71 });
})();

// src/app/shared/ui/data-table/data-table.component.ts
var _c03 = (a0, a1, a2, a3) => ({ $implicit: a0, row: a1, column: a2, value: a3 });
var _forTrack0 = ($index, $item) => $item.key;
function DataTableComponent_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("width", col_r1.width ?? null);
    \u0275\u0275classProp("ui-table__th--right", ctx_r1.getAlign(col_r1) === "right")("ui-table__th--center", ctx_r1.getAlign(col_r1) === "center");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", col_r1.label, " ");
  }
}
function DataTableComponent_Conditional_0_For_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275element(1, "span", 7);
    \u0275\u0275elementEnd();
  }
}
function DataTableComponent_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 4);
    \u0275\u0275repeaterCreate(1, DataTableComponent_Conditional_0_For_8_For_2_Template, 2, 0, "td", null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.columns);
  }
}
function DataTableComponent_Conditional_0_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "span", 7)(2, "span", 8);
    \u0275\u0275elementEnd();
  }
}
function DataTableComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "table", 2)(2, "thead")(3, "tr");
    \u0275\u0275repeaterCreate(4, DataTableComponent_Conditional_0_For_5_Template, 2, 7, "th", 3, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "tbody");
    \u0275\u0275repeaterCreate(7, DataTableComponent_Conditional_0_For_8_Template, 3, 0, "tr", 4, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 5);
    \u0275\u0275repeaterCreate(10, DataTableComponent_Conditional_0_For_11_Template, 3, 0, "div", 6, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.columns);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.skeletonIndices);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.skeletonIndices);
  }
}
function DataTableComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-empty-state", 9);
    \u0275\u0275listener("actionClick", function DataTableComponent_Conditional_1_Template_app_empty_state_actionClick_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.emptyActionClick.emit());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.emptyTitle)("message", ctx_r1.emptyMessage)("actionLabel", ctx_r1.emptyActionLabel);
  }
}
function DataTableComponent_Conditional_2_For_5_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2191 ");
  }
}
function DataTableComponent_Conditional_2_For_5_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2193 ");
  }
}
function DataTableComponent_Conditional_2_For_5_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2195 ");
  }
}
function DataTableComponent_Conditional_2_For_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275conditionalCreate(1, DataTableComponent_Conditional_2_For_5_Conditional_4_Conditional_1_Template, 1, 0)(2, DataTableComponent_Conditional_2_For_5_Conditional_4_Conditional_2_Template, 1, 0)(3, DataTableComponent_Conditional_2_For_5_Conditional_4_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sortActive === col_r5.key && ctx_r1.sortDirection === "asc" ? 1 : ctx_r1.sortActive === col_r5.key && ctx_r1.sortDirection === "desc" ? 2 : 3);
  }
}
function DataTableComponent_Conditional_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 15);
    \u0275\u0275listener("click", function DataTableComponent_Conditional_2_For_5_Template_th_click_0_listener() {
      const col_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onHeaderClick(col_r5));
    });
    \u0275\u0275elementStart(1, "span", 16)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, DataTableComponent_Conditional_2_For_5_Conditional_4_Template, 4, 1, "span", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const col_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("width", col_r5.width ?? null);
    \u0275\u0275classProp("ui-table__th--right", ctx_r1.getAlign(col_r5) === "right")("ui-table__th--center", ctx_r1.getAlign(col_r5) === "center")("ui-table__th--sortable", !!col_r5.sortable);
    \u0275\u0275attribute("aria-sort", ctx_r1.sortActive === col_r5.key ? ctx_r1.sortDirection === "asc" ? "ascending" : "descending" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(col_r5.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(col_r5.sortable ? 4 : -1);
  }
}
function DataTableComponent_Conditional_2_For_8_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 20);
  }
  if (rf & 2) {
    const col_r8 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngTemplateOutlet", col_r8.cellTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction4(2, _c03, row_r7, row_r7, col_r8, ctx_r1.getRawValue(row_r7, col_r8.key)));
  }
}
function DataTableComponent_Conditional_2_For_8_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const col_r8 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatCell(row_r7, col_r8), " ");
  }
}
function DataTableComponent_Conditional_2_For_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275conditionalCreate(1, DataTableComponent_Conditional_2_For_8_For_2_Conditional_1_Template, 1, 7, "ng-container", 20)(2, DataTableComponent_Conditional_2_For_8_For_2_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("ui-table__td--right", ctx_r1.getAlign(col_r8) === "right")("ui-table__td--center", ctx_r1.getAlign(col_r8) === "center")("ui-table__td--num", ctx_r1.isNumeric(col_r8));
    \u0275\u0275advance();
    \u0275\u0275conditional(col_r8.cellTemplate ? 1 : 2);
  }
}
function DataTableComponent_Conditional_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 18);
    \u0275\u0275listener("click", function DataTableComponent_Conditional_2_For_8_Template_tr_click_0_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRowClick(row_r7));
    });
    \u0275\u0275repeaterCreate(1, DataTableComponent_Conditional_2_For_8_For_2_Template, 3, 7, "td", 19, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ui-table__row--clickable", ctx_r1.clickable || ctx_r1.rowClick.observed);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.columns);
  }
}
function DataTableComponent_Conditional_2_For_11_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 20);
  }
  if (rf & 2) {
    const col_r11 = \u0275\u0275nextContext().$implicit;
    const row_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngTemplateOutlet", col_r11.cellTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction4(2, _c03, row_r10, row_r10, col_r11, ctx_r1.getRawValue(row_r10, col_r11.key)));
  }
}
function DataTableComponent_Conditional_2_For_11_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const col_r11 = \u0275\u0275nextContext().$implicit;
    const row_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatCell(row_r10, col_r11), " ");
  }
}
function DataTableComponent_Conditional_2_For_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 24);
    \u0275\u0275conditionalCreate(4, DataTableComponent_Conditional_2_For_11_For_2_Conditional_4_Template, 1, 7, "ng-container", 20)(5, DataTableComponent_Conditional_2_For_11_For_2_Conditional_5_Template, 1, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const col_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(col_r11.label);
    \u0275\u0275advance();
    \u0275\u0275classProp("ui-mobile-card__value--num", ctx_r1.isNumeric(col_r11));
    \u0275\u0275advance();
    \u0275\u0275conditional(col_r11.cellTemplate ? 4 : 5);
  }
}
function DataTableComponent_Conditional_2_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275listener("click", function DataTableComponent_Conditional_2_For_11_Template_div_click_0_listener() {
      const row_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRowClick(row_r10));
    });
    \u0275\u0275repeaterCreate(1, DataTableComponent_Conditional_2_For_11_For_2_Template, 6, 4, "div", 22, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ui-mobile-card--clickable", ctx_r1.clickable || ctx_r1.rowClick.observed);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.mobileColumns);
  }
}
function DataTableComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "table", 2)(2, "thead")(3, "tr");
    \u0275\u0275repeaterCreate(4, DataTableComponent_Conditional_2_For_5_Template, 5, 11, "th", 11, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "tbody");
    \u0275\u0275repeaterCreate(7, DataTableComponent_Conditional_2_For_8_Template, 3, 2, "tr", 12, \u0275\u0275componentInstance().trackRow, true);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 13);
    \u0275\u0275repeaterCreate(10, DataTableComponent_Conditional_2_For_11_Template, 3, 2, "div", 14, \u0275\u0275componentInstance().trackRow, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.columns);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.rows);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.rows);
  }
}
var DataTableComponent = class _DataTableComponent {
  constructor() {
    this.columns = [];
    this.rows = [];
    this.loading = false;
    this.skeletonRows = 5;
    this.sortActive = "";
    this.sortDirection = "";
    this.clickable = false;
    this.emptyTitle = "";
    this.emptyMessage = "No records match the current filter.";
    this.emptyActionLabel = "";
    this.trackByKey = "_id";
    this.sortChange = new EventEmitter();
    this.rowClick = new EventEmitter();
    this.emptyActionClick = new EventEmitter();
  }
  set clickableRows(value) {
    this.clickable = Boolean(value);
  }
  get skeletonIndices() {
    return Array.from({ length: Math.max(1, this.skeletonRows) }, (_, i) => i);
  }
  get mobileColumns() {
    return this.columns.filter((col) => !col.hideOnMobile);
  }
  trackRow(index, row) {
    if (row && typeof row === "object" && this.trackByKey in row) {
      return row[this.trackByKey];
    }
    return index;
  }
  isNumeric(col) {
    return col.type === "number" || col.type === "money";
  }
  getAlign(col) {
    if (col.align) {
      return col.align;
    }
    return this.isNumeric(col) ? "right" : "left";
  }
  getRawValue(row, key) {
    if (!row || typeof row !== "object") {
      return void 0;
    }
    if (!key.includes(".")) {
      return row[key];
    }
    return key.split(".").reduce((acc, part) => {
      if (acc && typeof acc === "object") {
        return acc[part];
      }
      return void 0;
    }, row);
  }
  formatCell(row, col) {
    const raw = this.getRawValue(row, col.key);
    if (col.formatter) {
      return col.formatter(row, raw);
    }
    if (col.type === "money") {
      return formatTaka(typeof raw === "number" ? raw : Number(raw ?? 0));
    }
    if (col.type === "number") {
      if (raw === null || raw === void 0 || raw === "") {
        return "0";
      }
      const num = Number(raw);
      return Number.isNaN(num) ? String(raw) : new Intl.NumberFormat("en-IN").format(num);
    }
    if (col.type === "date") {
      return formatDateDMY(raw) || "\u2014";
    }
    if (raw === null || raw === void 0 || raw === "") {
      return "\u2014";
    }
    return String(raw);
  }
  onHeaderClick(col) {
    if (!col.sortable || this.loading) {
      return;
    }
    let nextDirection = "asc";
    if (this.sortActive === col.key) {
      nextDirection = this.sortDirection === "asc" ? "desc" : this.sortDirection === "desc" ? "" : "asc";
    }
    this.sortActive = nextDirection ? col.key : "";
    this.sortDirection = nextDirection;
    this.sortChange.emit({
      active: this.sortActive,
      direction: this.sortDirection
    });
  }
  onRowClick(row) {
    if (!this.clickable && this.rowClick.observed === false) {
      return;
    }
    this.rowClick.emit(row);
  }
  static {
    this.\u0275fac = function DataTableComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DataTableComponent, selectors: [["app-data-table"]], inputs: { columns: "columns", rows: "rows", loading: "loading", skeletonRows: "skeletonRows", sortActive: "sortActive", sortDirection: "sortDirection", clickable: "clickable", clickableRows: "clickableRows", emptyTitle: "emptyTitle", emptyMessage: "emptyMessage", emptyActionLabel: "emptyActionLabel", trackByKey: "trackByKey" }, outputs: { sortChange: "sortChange", rowClick: "rowClick", emptyActionClick: "emptyActionClick" }, decls: 3, vars: 1, consts: [[3, "title", "message", "actionLabel"], ["aria-busy", "true", 1, "ui-table-wrap"], [1, "ui-table"], [3, "width", "ui-table__th--right", "ui-table__th--center"], [1, "ui-table__skeleton-row"], ["aria-busy", "true", 1, "ui-mobile-list"], [1, "ui-mobile-card"], [1, "ui-table__skeleton-bar"], [1, "ui-table__skeleton-bar", "ui-table__skeleton-bar--short"], [3, "actionClick", "title", "message", "actionLabel"], [1, "ui-table-wrap"], [3, "width", "ui-table__th--right", "ui-table__th--center", "ui-table__th--sortable"], [1, "ui-table__row", 3, "ui-table__row--clickable"], [1, "ui-mobile-list"], [1, "ui-mobile-card", 3, "ui-mobile-card--clickable"], [3, "click"], [1, "ui-table__th-inner"], ["aria-hidden", "true", 1, "ui-table__sort"], [1, "ui-table__row", 3, "click"], [3, "ui-table__td--right", "ui-table__td--center", "ui-table__td--num"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "ui-mobile-card", 3, "click"], [1, "ui-mobile-card__row"], [1, "ui-mobile-card__label"], [1, "ui-mobile-card__value"]], template: function DataTableComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, DataTableComponent_Conditional_0_Template, 12, 0)(1, DataTableComponent_Conditional_1_Template, 1, 3, "app-empty-state", 0)(2, DataTableComponent_Conditional_2_Template, 12, 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.loading ? 0 : ctx.rows.length === 0 ? 1 : 2);
      }
    }, dependencies: [CommonModule, NgTemplateOutlet, EmptyStateComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.ui-table-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ui-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.ui-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  background-color: var(--color-surface);\n  border-bottom: var(--border-width) solid var(--color-border);\n  padding: var(--space-2) var(--space-3);\n  text-align: left;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.ui-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.ui-table__th--right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.ui-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.ui-table__th--center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.ui-table__th--sortable[_ngcontent-%COMP%] {\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.ui-table__th--sortable[_ngcontent-%COMP%]:hover {\n  color: var(--color-ink);\n}\n.ui-table__th-inner[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.ui-table__sort[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.ui-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  vertical-align: middle;\n}\n.ui-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.ui-table__row[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.ui-table__row--clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.ui-table__td--right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.ui-table__td--center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.ui-table__td--num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.ui-table__skeleton-bar[_ngcontent-%COMP%] {\n  display: block;\n  height: 14px;\n  width: 100%;\n  border-radius: var(--radius);\n  background-color: var(--color-row-hover);\n  animation: _ngcontent-%COMP%_ui-skeleton-pulse 1.2s ease-in-out infinite;\n}\n.ui-table__skeleton-bar--short[_ngcontent-%COMP%] {\n  width: 55%;\n}\n@keyframes _ngcontent-%COMP%_ui-skeleton-pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.45;\n  }\n}\n.ui-mobile-list[_ngcontent-%COMP%] {\n  display: none;\n}\n.ui-mobile-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ui-mobile-card--clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.ui-mobile-card--clickable[_ngcontent-%COMP%]:active {\n  background-color: var(--color-row-hover);\n}\n.ui-mobile-card__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.ui-mobile-card__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.ui-mobile-card__value[_ngcontent-%COMP%] {\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  text-align: right;\n  word-break: break-word;\n}\n.ui-mobile-card__value--num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .ui-table-wrap[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .ui-mobile-list[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n}\n/*# sourceMappingURL=data-table.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableComponent, [{
    type: Component,
    args: [{ selector: "app-data-table", standalone: true, imports: [CommonModule, EmptyStateComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (loading) {
  <div class="ui-table-wrap" aria-busy="true">
    <table class="ui-table">
      <thead>
        <tr>
          @for (col of columns; track col.key) {
            <th
              [style.width]="col.width ?? null"
              [class.ui-table__th--right]="getAlign(col) === 'right'"
              [class.ui-table__th--center]="getAlign(col) === 'center'"
            >
              {{ col.label }}
            </th>
          }
        </tr>
      </thead>
      <tbody>
        @for (idx of skeletonIndices; track idx) {
          <tr class="ui-table__skeleton-row">
            @for (col of columns; track col.key) {
              <td>
                <span class="ui-table__skeleton-bar"></span>
              </td>
            }
          </tr>
        }
      </tbody>
    </table>
  </div>

  <div class="ui-mobile-list" aria-busy="true">
    @for (idx of skeletonIndices; track idx) {
      <div class="ui-mobile-card">
        <span class="ui-table__skeleton-bar"></span>
        <span class="ui-table__skeleton-bar ui-table__skeleton-bar--short"></span>
      </div>
    }
  </div>
} @else if (rows.length === 0) {
  <app-empty-state
    [title]="emptyTitle"
    [message]="emptyMessage"
    [actionLabel]="emptyActionLabel"
    (actionClick)="emptyActionClick.emit()"
  />
} @else {
  <div class="ui-table-wrap">
    <table class="ui-table">
      <thead>
        <tr>
          @for (col of columns; track col.key) {
            <th
              [style.width]="col.width ?? null"
              [class.ui-table__th--right]="getAlign(col) === 'right'"
              [class.ui-table__th--center]="getAlign(col) === 'center'"
              [class.ui-table__th--sortable]="!!col.sortable"
              [attr.aria-sort]="sortActive === col.key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : null"
              (click)="onHeaderClick(col)"
            >
              <span class="ui-table__th-inner">
                <span>{{ col.label }}</span>
                @if (col.sortable) {
                  <span class="ui-table__sort" aria-hidden="true">
                    @if (sortActive === col.key && sortDirection === 'asc') {
                      \u2191
                    } @else if (sortActive === col.key && sortDirection === 'desc') {
                      \u2193
                    } @else {
                      \u2195
                    }
                  </span>
                }
              </span>
            </th>
          }
        </tr>
      </thead>

      <tbody>
        @for (row of rows; track trackRow($index, row)) {
          <tr
            class="ui-table__row"
            [class.ui-table__row--clickable]="clickable || rowClick.observed"
            (click)="onRowClick(row)"
          >
            @for (col of columns; track col.key) {
              <td
                [class.ui-table__td--right]="getAlign(col) === 'right'"
                [class.ui-table__td--center]="getAlign(col) === 'center'"
                [class.ui-table__td--num]="isNumeric(col)"
              >
                @if (col.cellTemplate) {
                  <ng-container
                    [ngTemplateOutlet]="col.cellTemplate"
                    [ngTemplateOutletContext]="{
                      $implicit: row,
                      row: row,
                      column: col,
                      value: getRawValue(row, col.key)
                    }"
                  />
                } @else {
                  {{ formatCell(row, col) }}
                }
              </td>
            }
          </tr>
        }
      </tbody>
    </table>
  </div>

  <div class="ui-mobile-list">
    @for (row of rows; track trackRow($index, row)) {
      <div
        class="ui-mobile-card"
        [class.ui-mobile-card--clickable]="clickable || rowClick.observed"
        (click)="onRowClick(row)"
      >
        @for (col of mobileColumns; track col.key) {
          <div class="ui-mobile-card__row">
            <span class="ui-mobile-card__label">{{ col.label }}</span>
            <span
              class="ui-mobile-card__value"
              [class.ui-mobile-card__value--num]="isNumeric(col)"
            >
              @if (col.cellTemplate) {
                <ng-container
                  [ngTemplateOutlet]="col.cellTemplate"
                  [ngTemplateOutletContext]="{
                    $implicit: row,
                    row: row,
                    column: col,
                    value: getRawValue(row, col.key)
                  }"
                />
              } @else {
                {{ formatCell(row, col) }}
              }
            </span>
          </div>
        }
      </div>
    }
  </div>
}
`, styles: ["/* src/app/shared/ui/data-table/data-table.component.scss */\n:host {\n  display: block;\n}\n.ui-table-wrap {\n  width: 100%;\n  overflow-x: auto;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ui-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.ui-table thead th {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  background-color: var(--color-surface);\n  border-bottom: var(--border-width) solid var(--color-border);\n  padding: var(--space-2) var(--space-3);\n  text-align: left;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.ui-table thead th.ui-table__th--right {\n  text-align: right;\n}\n.ui-table thead th.ui-table__th--center {\n  text-align: center;\n}\n.ui-table__th--sortable {\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.ui-table__th--sortable:hover {\n  color: var(--color-ink);\n}\n.ui-table__th-inner {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.ui-table__sort {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.ui-table tbody td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  vertical-align: middle;\n}\n.ui-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.ui-table__row:hover {\n  background-color: var(--color-row-hover);\n}\n.ui-table__row--clickable {\n  cursor: pointer;\n}\n.ui-table__td--right {\n  text-align: right;\n}\n.ui-table__td--center {\n  text-align: center;\n}\n.ui-table__td--num {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.ui-table__skeleton-bar {\n  display: block;\n  height: 14px;\n  width: 100%;\n  border-radius: var(--radius);\n  background-color: var(--color-row-hover);\n  animation: ui-skeleton-pulse 1.2s ease-in-out infinite;\n}\n.ui-table__skeleton-bar--short {\n  width: 55%;\n}\n@keyframes ui-skeleton-pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.45;\n  }\n}\n.ui-mobile-list {\n  display: none;\n}\n.ui-mobile-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.ui-mobile-card--clickable {\n  cursor: pointer;\n}\n.ui-mobile-card--clickable:active {\n  background-color: var(--color-row-hover);\n}\n.ui-mobile-card__row {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.ui-mobile-card__label {\n  font-size: 13px;\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.ui-mobile-card__value {\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  text-align: right;\n  word-break: break-word;\n}\n.ui-mobile-card__value--num {\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .ui-table-wrap {\n    display: none;\n  }\n  .ui-mobile-list {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n}\n/*# sourceMappingURL=data-table.component.css.map */\n"] }]
  }], null, { columns: [{
    type: Input
  }], rows: [{
    type: Input
  }], loading: [{
    type: Input
  }], skeletonRows: [{
    type: Input
  }], sortActive: [{
    type: Input
  }], sortDirection: [{
    type: Input
  }], clickable: [{
    type: Input
  }], clickableRows: [{
    type: Input
  }], emptyTitle: [{
    type: Input
  }], emptyMessage: [{
    type: Input
  }], emptyActionLabel: [{
    type: Input
  }], trackByKey: [{
    type: Input
  }], sortChange: [{
    type: Output
  }], rowClick: [{
    type: Output
  }], emptyActionClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DataTableComponent, { className: "DataTableComponent", filePath: "src/app/shared/ui/data-table/data-table.component.ts", lineNumber: 45 });
})();

// src/app/shared/ui/date-input/date-input.component.ts
function DateInputComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 5);
    \u0275\u0275text(1, "*");
    \u0275\u0275domElementEnd();
  }
}
function DateInputComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "label", 1);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, DateInputComponent_Conditional_1_Conditional_2_Template, 2, 0, "span", 5);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("htmlFor", ctx_r0.inputId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.required ? 2 : -1);
  }
}
function DateInputComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r0.errorId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function DateInputComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r0.helperId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.helperText);
  }
}
var nextDateId = 0;
var DateInputComponent = class _DateInputComponent {
  constructor() {
    this.cdr = inject(ChangeDetectorRef);
    this.inputId = `ui-date-${++nextDateId}`;
    this.label = "";
    this.required = false;
    this.disabled = false;
    this.error = "";
    this.helperText = "";
    this.value = "";
    this.valueChange = new EventEmitter();
    this.onChange = () => {
    };
    this.onTouched = () => {
    };
  }
  get errorId() {
    return `${this.inputId}-error`;
  }
  get helperId() {
    return `${this.inputId}-helper`;
  }
  get describedBy() {
    if (this.error) {
      return this.errorId;
    }
    if (this.helperText) {
      return this.helperId;
    }
    return null;
  }
  writeValue(val) {
    if (val instanceof Date && !Number.isNaN(val.getTime())) {
      const yyyy = val.getFullYear();
      const mm = String(val.getMonth() + 1).padStart(2, "0");
      const dd = String(val.getDate()).padStart(2, "0");
      this.value = `${yyyy}-${mm}-${dd}`;
    } else {
      this.value = val ? String(val).slice(0, 10) : "";
    }
    this.cdr.markForCheck();
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }
  onInput(event) {
    const next = event.target.value;
    this.value = next;
    this.onChange(next);
    this.valueChange.emit(next);
  }
  onBlur() {
    this.onTouched();
  }
  static {
    this.\u0275fac = function DateInputComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DateInputComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DateInputComponent, selectors: [["app-date-input"]], inputs: { inputId: "inputId", label: "label", required: "required", disabled: "disabled", error: "error", helperText: "helperText", min: "min", max: "max", value: "value" }, outputs: { valueChange: "valueChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _DateInputComponent),
        multi: true
      }
    ])], decls: 5, vars: 12, consts: [[1, "ui-field"], [1, "ui-field__label", 3, "for"], ["type", "date", 1, "ui-field__control", 3, "input", "blur", "id", "disabled", "required", "value"], ["role", "alert", 1, "ui-field__error", 3, "id"], [1, "ui-field__helper", 3, "id"], ["aria-hidden", "true", 1, "ui-field__required"]], template: function DateInputComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, DateInputComponent_Conditional_1_Template, 3, 3, "label", 1);
        \u0275\u0275domElementStart(2, "input", 2);
        \u0275\u0275domListener("input", function DateInputComponent_Template_input_input_2_listener($event) {
          return ctx.onInput($event);
        })("blur", function DateInputComponent_Template_input_blur_2_listener() {
          return ctx.onBlur();
        });
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(3, DateInputComponent_Conditional_3_Template, 2, 2, "p", 3)(4, DateInputComponent_Conditional_4_Template, 2, 2, "p", 4);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.label ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("ui-field__control--error", !!ctx.error);
        \u0275\u0275domProperty("id", ctx.inputId)("disabled", ctx.disabled)("required", ctx.required)("value", ctx.value);
        \u0275\u0275attribute("min", ctx.min ?? null)("max", ctx.max ?? null)("aria-invalid", ctx.error ? "true" : null)("aria-describedby", ctx.describedBy);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error ? 3 : ctx.helperText ? 4 : -1);
      }
    }, dependencies: [CommonModule], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.ui-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.ui-field__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.ui-field__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-field__control[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.ui-field__control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-field__control[_ngcontent-%COMP%]:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.ui-field__control--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-field__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.ui-field__helper[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n@media (max-width: 767px) {\n  .ui-field__control[_ngcontent-%COMP%] {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=date-input.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateInputComponent, [{
    type: Component,
    args: [{ selector: "app-date-input", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => DateInputComponent),
        multi: true
      }
    ], template: `
    <div class="ui-field">
      @if (label) {
        <label class="ui-field__label" [for]="inputId">
          {{ label }}
          @if (required) {
            <span class="ui-field__required" aria-hidden="true">*</span>
          }
        </label>
      }

      <input
        [id]="inputId"
        class="ui-field__control"
        [class.ui-field__control--error]="!!error"
        type="date"
        [disabled]="disabled"
        [required]="required"
        [attr.min]="min ?? null"
        [attr.max]="max ?? null"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
        [value]="value"
        (input)="onInput($event)"
        (blur)="onBlur()"
      />

      @if (error) {
        <p class="ui-field__error" [id]="errorId" role="alert">{{ error }}</p>
      } @else if (helperText) {
        <p class="ui-field__helper" [id]="helperId">{{ helperText }}</p>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;c1798b5602e02b855bde1e05f24f9b6a77dcc43943bbe2222f154a2393fd156e;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/date-input/date-input.component.ts */\n:host {\n  display: block;\n}\n.ui-field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.ui-field__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.ui-field__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-field__control {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.ui-field__control:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-field__control:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.ui-field__control--error {\n  border-color: var(--color-danger);\n}\n.ui-field__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.ui-field__helper {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n@media (max-width: 767px) {\n  .ui-field__control {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=date-input.component.css.map */\n"] }]
  }], null, { inputId: [{
    type: Input
  }], label: [{
    type: Input
  }], required: [{
    type: Input
  }], disabled: [{
    type: Input
  }], error: [{
    type: Input
  }], helperText: [{
    type: Input
  }], min: [{
    type: Input
  }], max: [{
    type: Input
  }], value: [{
    type: Input
  }], valueChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DateInputComponent, { className: "DateInputComponent", filePath: "src/app/shared/ui/date-input/date-input.component.ts", lineNumber: 136 });
})();

// src/app/shared/ui/file-upload/file-upload.component.ts
var _c04 = ["fileInput"];
var _c1 = ["cameraInput"];
var _forTrack02 = ($index, $item) => $item._id || $item.url + $index;
function FileUploadComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.label);
  }
}
function FileUploadComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Uploading... ");
  }
}
function FileUploadComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Replace file ");
  }
}
function FileUploadComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Choose file ");
  }
}
function FileUploadComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function FileUploadComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openCameraPicker());
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Take photo");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.disabled || ctx_r0.uploading());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.CameraIcon)("size", 16)("strokeWidth", 1.75);
  }
}
function FileUploadComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 16, 1);
    \u0275\u0275listener("change", function FileUploadComponent_Conditional_16_Template_input_change_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.disabled || ctx_r0.uploading());
    \u0275\u0275attribute("capture", ctx_r0.captureAttr);
  }
}
function FileUploadComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function FileUploadComponent_Conditional_18_For_2_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formatSize(item_r5.size));
  }
}
function FileUploadComponent_Conditional_18_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "a", 19);
    \u0275\u0275element(2, "img", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21)(4, "span", 22);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, FileUploadComponent_Conditional_18_For_2_Conditional_0_Conditional_6_Template, 2, 1, "span", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 24);
    \u0275\u0275listener("click", function FileUploadComponent_Conditional_18_For_2_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const \u0275$index_48_r6 = \u0275\u0275nextContext().$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.confirmRemove(\u0275$index_48_r6));
    });
    \u0275\u0275element(8, "lucide-icon", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r0.resolveUrl(item_r5.url), \u0275\u0275sanitizeUrl)("title", item_r5.originalName || "View image");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.resolveUrl(item_r5.url), \u0275\u0275sanitizeUrl)("alt", item_r5.originalName || "Uploaded image");
    \u0275\u0275advance(2);
    \u0275\u0275property("title", item_r5.originalName);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r5.originalName || "Image", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formatSize(item_r5.size) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.disabled || ctx_r0.uploading());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.TrashIcon)("size", 15)("strokeWidth", 1.75);
  }
}
function FileUploadComponent_Conditional_18_For_2_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formatSize(item_r5.size));
  }
}
function FileUploadComponent_Conditional_18_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "lucide-icon", 25);
    \u0275\u0275elementStart(2, "a", 26)(3, "span", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "lucide-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, FileUploadComponent_Conditional_18_For_2_Conditional_1_Conditional_6_Template, 2, 1, "span", 23);
    \u0275\u0275elementStart(7, "button", 24);
    \u0275\u0275listener("click", function FileUploadComponent_Conditional_18_For_2_Conditional_1_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const \u0275$index_48_r6 = \u0275\u0275nextContext().$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.confirmRemove(\u0275$index_48_r6));
    });
    \u0275\u0275element(8, "lucide-icon", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.FileTextIcon)("size", 16)("strokeWidth", 1.75);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r0.resolveUrl(item_r5.url), \u0275\u0275sanitizeUrl)("title", item_r5.originalName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.originalName || "Document.pdf");
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.ExternalLinkIcon)("size", 12)("strokeWidth", 1.75);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formatSize(item_r5.size) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.disabled || ctx_r0.uploading());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.TrashIcon)("size", 15)("strokeWidth", 1.75);
  }
}
function FileUploadComponent_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FileUploadComponent_Conditional_18_For_2_Conditional_0_Template, 9, 11, "div", 17)(1, FileUploadComponent_Conditional_18_For_2_Conditional_1_Template, 9, 14, "div", 18);
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.isImage(item_r5) ? 0 : 1);
  }
}
function FileUploadComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, FileUploadComponent_Conditional_18_For_2_Template, 2, 1, null, null, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.attachments());
  }
}
var DEFAULT_ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";
var EXTENSION_TO_MIME = {
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],
  ".pdf": ["application/pdf"]
};
var FileUploadComponent = class _FileUploadComponent {
  constructor() {
    this.attachmentService = inject(AttachmentService);
    this.uiService = inject(UiService);
    this.label = "Attachments";
    this.hint = "";
    this.accept = DEFAULT_ACCEPT;
    this.multiple = false;
    this.maxSizeMb = 10;
    this.existingAttachments = [];
    this.capture = "environment";
    this.disabled = false;
    this.attachmentsChange = new EventEmitter();
    this.UploadIcon = Upload;
    this.CameraIcon = Camera;
    this.FileTextIcon = FileText;
    this.TrashIcon = Trash2;
    this.ExternalLinkIcon = ExternalLink;
    this.attachments = signal([], ...ngDevMode ? [{ debugName: "attachments" }] : (
      /* istanbul ignore next */
      []
    ));
    this.uploading = signal(false, ...ngDevMode ? [{ debugName: "uploading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dragOver = signal(false, ...ngDevMode ? [{ debugName: "dragOver" }] : (
      /* istanbul ignore next */
      []
    ));
    this.errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnChanges(changes) {
    if (changes["existingAttachments"]) {
      const incoming = Array.isArray(this.existingAttachments) ? this.existingAttachments.filter((item) => Boolean(item?.url)) : [];
      this.attachments.set([...incoming]);
    }
  }
  get acceptsImages() {
    const tokens = this.getAcceptTokens();
    return tokens.length === 0 || tokens.some((t) => t.startsWith("image/") || t === ".jpg" || t === ".jpeg" || t === ".png" || t === ".webp");
  }
  get captureAttr() {
    if (this.capture === false || this.capture === "false" || !this.acceptsImages) {
      return null;
    }
    if (this.capture === true || this.capture === "") {
      return "environment";
    }
    return String(this.capture);
  }
  get displayHint() {
    if (this.hint.trim()) {
      return this.hint;
    }
    const typeLabel = this.acceptsPdfOnly() ? "PDF" : this.acceptsImagesOnly() ? "JPG, PNG, or WEBP" : "JPG, PNG, WEBP, or PDF";
    return `${typeLabel} up to ${this.maxSizeMb} MB${this.multiple ? " each" : ""}`;
  }
  openFilePicker() {
    if (this.disabled || this.uploading()) {
      return;
    }
    this.fileInput?.nativeElement.click();
  }
  openCameraPicker() {
    if (this.disabled || this.uploading()) {
      return;
    }
    this.cameraInput?.nativeElement.click();
  }
  onFileSelected(event) {
    const input = event.target;
    const files = input?.files ? Array.from(input.files) : [];
    if (input) {
      input.value = "";
    }
    if (files.length > 0) {
      this.handleFiles(files);
    }
  }
  onDragOver(event) {
    event.preventDefault();
    if (!this.disabled && !this.uploading()) {
      this.dragOver.set(true);
    }
  }
  onDragLeave(event) {
    event.preventDefault();
    this.dragOver.set(false);
  }
  onDrop(event) {
    event.preventDefault();
    this.dragOver.set(false);
    if (this.disabled || this.uploading()) {
      return;
    }
    const files = event.dataTransfer?.files ? Array.from(event.dataTransfer.files) : [];
    if (files.length > 0) {
      this.handleFiles(this.multiple ? files : [files[0]]);
    }
  }
  confirmRemove(index) {
    if (this.disabled || this.uploading()) {
      return;
    }
    const item = this.attachments()[index];
    if (!item) {
      return;
    }
    this.uiService.confirm({
      title: "Remove attachment",
      message: `Remove "${item.originalName || "this file"}"?`,
      confirmLabel: "Remove",
      cancelLabel: "Cancel",
      tone: "danger"
    }).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      const next = this.attachments().filter((_, i) => i !== index);
      this.attachments.set(next);
      this.errorMessage.set("");
      this.attachmentsChange.emit(next);
    });
  }
  isImage(item) {
    const mime = (item.mimeType || "").toLowerCase();
    if (mime.startsWith("image/")) {
      return true;
    }
    const url = (item.url || "").toLowerCase().split("?")[0];
    return /\.(jpg|jpeg|png|webp|gif|svg)$/.test(url);
  }
  resolveUrl(url) {
    return this.attachmentService.resolveUrl(url);
  }
  formatSize(bytes) {
    if (!bytes || bytes <= 0) {
      return "";
    }
    if (bytes < 1024) {
      return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  handleFiles(selected) {
    this.errorMessage.set("");
    const filesToProcess = this.multiple ? selected : [selected[0]];
    const maxBytes = this.maxSizeMb * 1024 * 1024;
    const errors = [];
    const validFiles = [];
    for (const file of filesToProcess) {
      if (!this.isFileTypeAllowed(file)) {
        errors.push(`"${file.name}" is not an allowed file type.`);
        continue;
      }
      if (file.size > maxBytes) {
        errors.push(`"${file.name}" exceeds the ${this.maxSizeMb} MB limit.`);
        continue;
      }
      validFiles.push(file);
    }
    if (errors.length > 0) {
      const msg = errors.join(" ");
      this.errorMessage.set(msg);
      this.uiService.error(msg);
      if (validFiles.length === 0) {
        return;
      }
    }
    this.uploading.set(true);
    this.attachmentService.upload(validFiles, {
      linkedModule: this.linkedModule,
      linkedId: this.linkedId
    }).subscribe({
      next: (res) => {
        const uploaded = Array.isArray(res.data) ? res.data : [];
        const next = this.multiple ? [...this.attachments(), ...uploaded] : uploaded.slice(0, 1);
        this.attachments.set(next);
        this.uploading.set(false);
        this.attachmentsChange.emit(next);
      },
      error: (err) => {
        this.uploading.set(false);
        const msg = err?.error?.message || "Upload failed. Check your connection and try again.";
        this.errorMessage.set(msg);
        this.uiService.error(msg);
      }
    });
  }
  isFileTypeAllowed(file) {
    const tokens = this.getAcceptTokens();
    if (tokens.length === 0) {
      return true;
    }
    const mime = (file.type || "").toLowerCase().trim();
    const ext = this.getFileExtension(file.name);
    for (const token of tokens) {
      if (token.startsWith(".")) {
        if (ext === token) {
          return true;
        }
        const mimesForExt = EXTENSION_TO_MIME[token] || [];
        if (mime && mimesForExt.includes(mime)) {
          return true;
        }
      } else if (token.endsWith("/*")) {
        const prefix = token.slice(0, -1);
        if (mime.startsWith(prefix)) {
          return true;
        }
      } else if (mime === token) {
        return true;
      } else if (!mime && ext) {
        const mimesForExt = EXTENSION_TO_MIME[ext] || [];
        if (mimesForExt.includes(token)) {
          return true;
        }
      }
    }
    return false;
  }
  getAcceptTokens() {
    return (this.accept || "").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
  }
  getFileExtension(name) {
    const idx = name.lastIndexOf(".");
    return idx >= 0 ? name.slice(idx).toLowerCase() : "";
  }
  acceptsImagesOnly() {
    const tokens = this.getAcceptTokens();
    return tokens.length > 0 && tokens.every((t) => t.startsWith("image/") || t === ".jpg" || t === ".jpeg" || t === ".png" || t === ".webp");
  }
  acceptsPdfOnly() {
    const tokens = this.getAcceptTokens();
    return tokens.length > 0 && tokens.every((t) => t === "application/pdf" || t === ".pdf");
  }
  static {
    this.\u0275fac = function FileUploadComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FileUploadComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FileUploadComponent, selectors: [["app-file-upload"]], viewQuery: function FileUploadComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c04, 5)(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.cameraInput = _t.first);
      }
    }, inputs: { label: "label", hint: "hint", accept: "accept", multiple: "multiple", maxSizeMb: "maxSizeMb", existingAttachments: "existingAttachments", linkedModule: "linkedModule", linkedId: "linkedId", capture: "capture", disabled: "disabled" }, outputs: { attachmentsChange: "attachmentsChange" }, features: [\u0275\u0275NgOnChangesFeature], decls: 19, vars: 20, consts: [["fileInput", ""], ["cameraInput", ""], [1, "ui-upload"], [1, "ui-upload__label"], [1, "ui-upload__dropzone", 3, "dragover", "dragleave", "drop"], [1, "ui-upload__prompt"], [1, "ui-upload__hint"], [1, "ui-upload__actions"], ["type", "button", 1, "ui-upload__btn", 3, "click", "disabled"], [3, "img", "size", "strokeWidth"], ["type", "button", 1, "ui-upload__btn", "ui-upload__btn--camera", 3, "disabled"], ["type", "file", 1, "ui-upload__input", 3, "change", "accept", "multiple", "disabled"], ["type", "file", "accept", "image/*", 1, "ui-upload__input", 3, "disabled"], ["role", "alert", 1, "ui-upload__error"], [1, "ui-upload__list"], ["type", "button", 1, "ui-upload__btn", "ui-upload__btn--camera", 3, "click", "disabled"], ["type", "file", "accept", "image/*", 1, "ui-upload__input", 3, "change", "disabled"], [1, "ui-upload__thumb-card"], [1, "ui-upload__chip"], ["target", "_blank", "rel", "noopener noreferrer", 1, "ui-upload__thumb-link", 3, "href", "title"], [1, "ui-upload__thumb-img", 3, "src", "alt"], [1, "ui-upload__thumb-meta"], [1, "ui-upload__file-name", 3, "title"], [1, "ui-upload__file-size"], ["type", "button", "aria-label", "Remove attachment", "title", "Remove", 1, "ui-upload__remove-btn", 3, "click", "disabled"], [1, "ui-upload__chip-icon", 3, "img", "size", "strokeWidth"], ["target", "_blank", "rel", "noopener noreferrer", 1, "ui-upload__chip-link", 3, "href", "title"], [1, "ui-upload__file-name"]], template: function FileUploadComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275conditionalCreate(1, FileUploadComponent_Conditional_1_Template, 2, 1, "span", 3);
        \u0275\u0275elementStart(2, "div", 4);
        \u0275\u0275listener("dragover", function FileUploadComponent_Template_div_dragover_2_listener($event) {
          return ctx.onDragOver($event);
        })("dragleave", function FileUploadComponent_Template_div_dragleave_2_listener($event) {
          return ctx.onDragLeave($event);
        })("drop", function FileUploadComponent_Template_div_drop_2_listener($event) {
          return ctx.onDrop($event);
        });
        \u0275\u0275elementStart(3, "div", 5)(4, "p", 6);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 7)(7, "button", 8);
        \u0275\u0275listener("click", function FileUploadComponent_Template_button_click_7_listener() {
          return ctx.openFilePicker();
        });
        \u0275\u0275element(8, "lucide-icon", 9);
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275conditionalCreate(10, FileUploadComponent_Conditional_10_Template, 1, 0)(11, FileUploadComponent_Conditional_11_Template, 1, 0)(12, FileUploadComponent_Conditional_12_Template, 1, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(13, FileUploadComponent_Conditional_13_Template, 4, 4, "button", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "input", 11, 0);
        \u0275\u0275listener("change", function FileUploadComponent_Template_input_change_14_listener($event) {
          return ctx.onFileSelected($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(16, FileUploadComponent_Conditional_16_Template, 2, 2, "input", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, FileUploadComponent_Conditional_17_Template, 2, 1, "p", 13);
        \u0275\u0275conditionalCreate(18, FileUploadComponent_Conditional_18_Template, 3, 0, "div", 14);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.label ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("ui-upload__dropzone--drag", ctx.dragOver())("ui-upload__dropzone--disabled", ctx.disabled || ctx.uploading())("ui-upload__dropzone--error", !!ctx.errorMessage());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.displayHint);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.disabled || ctx.uploading());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.UploadIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.uploading() ? 10 : ctx.attachments().length > 0 && !ctx.multiple ? 11 : 12);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.captureAttr ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("accept", ctx.accept)("multiple", ctx.multiple)("disabled", ctx.disabled || ctx.uploading());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.captureAttr ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.errorMessage() ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.attachments().length > 0 ? 18 : -1);
      }
    }, dependencies: [CommonModule, LucideAngularModule, LucideAngularComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.ui-upload[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.ui-upload__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-upload__dropzone[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.ui-upload__dropzone--drag[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.ui-upload__dropzone--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-upload__dropzone--disabled[_ngcontent-%COMP%] {\n  opacity: 0.7;\n}\n.ui-upload__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.ui-upload__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.ui-upload__btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.ui-upload__btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--color-accent);\n  color: var(--color-accent);\n}\n.ui-upload__btn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.ui-upload__input[_ngcontent-%COMP%] {\n  display: none;\n}\n.ui-upload__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-upload__list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.ui-upload__thumb-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  max-width: 100%;\n}\n.ui-upload__thumb-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  flex-shrink: 0;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  background-color: var(--color-page);\n  overflow: hidden;\n}\n.ui-upload__thumb-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.ui-upload__thumb-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  max-width: 180px;\n}\n.ui-upload__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-2) 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  max-width: 100%;\n}\n.ui-upload__chip-icon[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  flex-shrink: 0;\n}\n.ui-upload__chip-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  color: var(--color-ink);\n  text-decoration: none;\n  font-size: 13px;\n  min-width: 0;\n  max-width: 220px;\n}\n.ui-upload__chip-link[_ngcontent-%COMP%]:hover {\n  color: var(--color-accent);\n  text-decoration: underline;\n}\n.ui-upload__file-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ui-upload__file-size[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.ui-upload__remove-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-muted);\n  cursor: pointer;\n  transition: color 0.12s ease, background-color 0.12s ease;\n}\n.ui-upload__remove-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: var(--color-danger);\n  background-color: var(--color-page);\n}\n.ui-upload__remove-btn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n@media (max-width: 640px) {\n  .ui-upload__btn[_ngcontent-%COMP%] {\n    min-height: 44px;\n  }\n  .ui-upload__remove-btn[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n  }\n}\n/*# sourceMappingURL=file-upload.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FileUploadComponent, [{
    type: Component,
    args: [{ selector: "app-file-upload", standalone: true, imports: [CommonModule, LucideAngularModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="ui-upload">
  @if (label) {
    <span class="ui-upload__label">{{ label }}</span>
  }

  <div
    class="ui-upload__dropzone"
    [class.ui-upload__dropzone--drag]="dragOver()"
    [class.ui-upload__dropzone--disabled]="disabled || uploading()"
    [class.ui-upload__dropzone--error]="!!errorMessage()"
    (dragover)="onDragOver($event)"
    (dragleave)="onDragLeave($event)"
    (drop)="onDrop($event)"
  >
    <div class="ui-upload__prompt">
      <p class="ui-upload__hint">{{ displayHint }}</p>
    </div>

    <div class="ui-upload__actions">
      <button
        type="button"
        class="ui-upload__btn"
        [disabled]="disabled || uploading()"
        (click)="openFilePicker()"
      >
        <lucide-icon [img]="UploadIcon" [size]="16" [strokeWidth]="1.75" />
        <span>
          @if (uploading()) {
            Uploading...
          } @else if (attachments().length > 0 && !multiple) {
            Replace file
          } @else {
            Choose file
          }
        </span>
      </button>

      @if (captureAttr) {
        <button
          type="button"
          class="ui-upload__btn ui-upload__btn--camera"
          [disabled]="disabled || uploading()"
          (click)="openCameraPicker()"
        >
          <lucide-icon [img]="CameraIcon" [size]="16" [strokeWidth]="1.75" />
          <span>Take photo</span>
        </button>
      }
    </div>

    <input
      #fileInput
      type="file"
      class="ui-upload__input"
      [accept]="accept"
      [multiple]="multiple"
      [disabled]="disabled || uploading()"
      (change)="onFileSelected($event)"
    />

    @if (captureAttr) {
      <input
        #cameraInput
        type="file"
        class="ui-upload__input"
        accept="image/*"
        [attr.capture]="captureAttr"
        [disabled]="disabled || uploading()"
        (change)="onFileSelected($event)"
      />
    }
  </div>

  @if (errorMessage()) {
    <p class="ui-upload__error" role="alert">{{ errorMessage() }}</p>
  }

  @if (attachments().length > 0) {
    <div class="ui-upload__list">
      @for (item of attachments(); track item._id || item.url + $index; let i = $index) {
        @if (isImage(item)) {
          <div class="ui-upload__thumb-card">
            <a
              class="ui-upload__thumb-link"
              [href]="resolveUrl(item.url)"
              target="_blank"
              rel="noopener noreferrer"
              [title]="item.originalName || 'View image'"
            >
              <img
                class="ui-upload__thumb-img"
                [src]="resolveUrl(item.url)"
                [alt]="item.originalName || 'Uploaded image'"
              />
            </a>
            <div class="ui-upload__thumb-meta">
              <span class="ui-upload__file-name" [title]="item.originalName">
                {{ item.originalName || 'Image' }}
              </span>
              @if (formatSize(item.size)) {
                <span class="ui-upload__file-size">{{ formatSize(item.size) }}</span>
              }
            </div>
            <button
              type="button"
              class="ui-upload__remove-btn"
              [disabled]="disabled || uploading()"
              aria-label="Remove attachment"
              title="Remove"
              (click)="confirmRemove(i)"
            >
              <lucide-icon [img]="TrashIcon" [size]="15" [strokeWidth]="1.75" />
            </button>
          </div>
        } @else {
          <div class="ui-upload__chip">
            <lucide-icon [img]="FileTextIcon" [size]="16" [strokeWidth]="1.75" class="ui-upload__chip-icon" />
            <a
              class="ui-upload__chip-link"
              [href]="resolveUrl(item.url)"
              target="_blank"
              rel="noopener noreferrer"
              [title]="item.originalName"
            >
              <span class="ui-upload__file-name">{{ item.originalName || 'Document.pdf' }}</span>
              <lucide-icon [img]="ExternalLinkIcon" [size]="12" [strokeWidth]="1.75" />
            </a>
            @if (formatSize(item.size)) {
              <span class="ui-upload__file-size">{{ formatSize(item.size) }}</span>
            }
            <button
              type="button"
              class="ui-upload__remove-btn"
              [disabled]="disabled || uploading()"
              aria-label="Remove attachment"
              title="Remove"
              (click)="confirmRemove(i)"
            >
              <lucide-icon [img]="TrashIcon" [size]="15" [strokeWidth]="1.75" />
            </button>
          </div>
        }
      }
    </div>
  }
</div>
`, styles: ["/* src/app/shared/ui/file-upload/file-upload.component.scss */\n:host {\n  display: block;\n}\n.ui-upload {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.ui-upload__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-upload__dropzone {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.ui-upload__dropzone--drag {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.ui-upload__dropzone--error {\n  border-color: var(--color-danger);\n}\n.ui-upload__dropzone--disabled {\n  opacity: 0.7;\n}\n.ui-upload__hint {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.ui-upload__actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.ui-upload__btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.ui-upload__btn:hover:not(:disabled) {\n  border-color: var(--color-accent);\n  color: var(--color-accent);\n}\n.ui-upload__btn:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.ui-upload__input {\n  display: none;\n}\n.ui-upload__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-upload__list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.ui-upload__thumb-card {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  max-width: 100%;\n}\n.ui-upload__thumb-link {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  flex-shrink: 0;\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  background-color: var(--color-page);\n  overflow: hidden;\n}\n.ui-upload__thumb-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.ui-upload__thumb-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  max-width: 180px;\n}\n.ui-upload__chip {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  padding: 0 var(--space-2) 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  max-width: 100%;\n}\n.ui-upload__chip-icon {\n  color: var(--color-accent);\n  flex-shrink: 0;\n}\n.ui-upload__chip-link {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n  color: var(--color-ink);\n  text-decoration: none;\n  font-size: 13px;\n  min-width: 0;\n  max-width: 220px;\n}\n.ui-upload__chip-link:hover {\n  color: var(--color-accent);\n  text-decoration: underline;\n}\n.ui-upload__file-name {\n  font-size: 13px;\n  color: var(--color-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ui-upload__file-size {\n  font-size: 11px;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.ui-upload__remove-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-muted);\n  cursor: pointer;\n  transition: color 0.12s ease, background-color 0.12s ease;\n}\n.ui-upload__remove-btn:hover:not(:disabled) {\n  color: var(--color-danger);\n  background-color: var(--color-page);\n}\n.ui-upload__remove-btn:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n@media (max-width: 640px) {\n  .ui-upload__btn {\n    min-height: 44px;\n  }\n  .ui-upload__remove-btn {\n    width: 36px;\n    height: 36px;\n  }\n}\n/*# sourceMappingURL=file-upload.component.css.map */\n"] }]
  }], null, { fileInput: [{
    type: ViewChild,
    args: ["fileInput"]
  }], cameraInput: [{
    type: ViewChild,
    args: ["cameraInput"]
  }], label: [{
    type: Input
  }], hint: [{
    type: Input
  }], accept: [{
    type: Input
  }], multiple: [{
    type: Input
  }], maxSizeMb: [{
    type: Input
  }], existingAttachments: [{
    type: Input
  }], linkedModule: [{
    type: Input
  }], linkedId: [{
    type: Input
  }], capture: [{
    type: Input
  }], disabled: [{
    type: Input
  }], attachmentsChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FileUploadComponent, { className: "FileUploadComponent", filePath: "src/app/shared/ui/file-upload/file-upload.component.ts", lineNumber: 45 });
})();

// src/app/shared/ui/input/input.component.ts
function InputComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 5);
    \u0275\u0275text(1, "*");
    \u0275\u0275domElementEnd();
  }
}
function InputComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "label", 1);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, InputComponent_Conditional_1_Conditional_2_Template, 2, 0, "span", 5);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("htmlFor", ctx_r0.inputId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.required ? 2 : -1);
  }
}
function InputComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r0.errorId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function InputComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r0.helperId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.helperText);
  }
}
var nextInputId = 0;
var InputComponent = class _InputComponent {
  constructor() {
    this.cdr = inject(ChangeDetectorRef);
    this.inputId = `ui-input-${++nextInputId}`;
    this.label = "";
    this.placeholder = "";
    this.type = "text";
    this.align = "left";
    this.required = false;
    this.disabled = false;
    this.readonly = false;
    this.error = "";
    this.helperText = "";
    this.value = "";
    this.valueChange = new EventEmitter();
    this.onChange = () => {
    };
    this.onTouched = () => {
    };
  }
  get errorId() {
    return `${this.inputId}-error`;
  }
  get helperId() {
    return `${this.inputId}-helper`;
  }
  get describedBy() {
    if (this.error) {
      return this.errorId;
    }
    if (this.helperText) {
      return this.helperId;
    }
    return null;
  }
  writeValue(val) {
    this.value = val ?? "";
    this.cdr.markForCheck();
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }
  onInput(event) {
    const next = event.target.value;
    this.value = next;
    this.onChange(next);
    this.valueChange.emit(next);
  }
  onBlur() {
    this.onTouched();
  }
  static {
    this.\u0275fac = function InputComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InputComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InputComponent, selectors: [["app-input"]], inputs: { inputId: "inputId", label: "label", placeholder: "placeholder", type: "type", align: "align", required: "required", disabled: "disabled", readonly: "readonly", error: "error", helperText: "helperText", min: "min", max: "max", step: "step", autocomplete: "autocomplete", value: "value" }, outputs: { valueChange: "valueChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _InputComponent),
        multi: true
      }
    ])], decls: 5, vars: 19, consts: [[1, "ui-field"], [1, "ui-field__label", 3, "for"], [1, "ui-field__control", 3, "input", "blur", "id", "type", "placeholder", "disabled", "readOnly", "required", "value"], ["role", "alert", 1, "ui-field__error", 3, "id"], [1, "ui-field__helper", 3, "id"], ["aria-hidden", "true", 1, "ui-field__required"]], template: function InputComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, InputComponent_Conditional_1_Template, 3, 3, "label", 1);
        \u0275\u0275domElementStart(2, "input", 2);
        \u0275\u0275domListener("input", function InputComponent_Template_input_input_2_listener($event) {
          return ctx.onInput($event);
        })("blur", function InputComponent_Template_input_blur_2_listener() {
          return ctx.onBlur();
        });
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(3, InputComponent_Conditional_3_Template, 2, 2, "p", 3)(4, InputComponent_Conditional_4_Template, 2, 2, "p", 4);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.label ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("ui-field__control--error", !!ctx.error)("ui-field__control--num", ctx.align === "right");
        \u0275\u0275domProperty("id", ctx.inputId)("type", ctx.type)("placeholder", ctx.placeholder)("disabled", ctx.disabled)("readOnly", ctx.readonly)("required", ctx.required)("value", ctx.value ?? "");
        \u0275\u0275attribute("min", ctx.min ?? null)("max", ctx.max ?? null)("step", ctx.step ?? null)("autocomplete", ctx.autocomplete ?? null)("aria-invalid", ctx.error ? "true" : null)("aria-describedby", ctx.describedBy);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error ? 3 : ctx.helperText ? 4 : -1);
      }
    }, dependencies: [CommonModule], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.ui-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.ui-field__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.ui-field__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-field__control[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.ui-field__control[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-muted);\n}\n.ui-field__control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-field__control[_ngcontent-%COMP%]:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.ui-field__control--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-field__control--error[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-danger);\n}\n.ui-field__control--num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  text-align: right;\n}\n.ui-field__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.ui-field__helper[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n@media (max-width: 767px) {\n  .ui-field__control[_ngcontent-%COMP%] {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=input.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InputComponent, [{
    type: Component,
    args: [{ selector: "app-input", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => InputComponent),
        multi: true
      }
    ], template: `
    <div class="ui-field">
      @if (label) {
        <label class="ui-field__label" [for]="inputId">
          {{ label }}
          @if (required) {
            <span class="ui-field__required" aria-hidden="true">*</span>
          }
        </label>
      }

      <input
        [id]="inputId"
        class="ui-field__control"
        [class.ui-field__control--error]="!!error"
        [class.ui-field__control--num]="align === 'right'"
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [readOnly]="readonly"
        [required]="required"
        [attr.min]="min ?? null"
        [attr.max]="max ?? null"
        [attr.step]="step ?? null"
        [attr.autocomplete]="autocomplete ?? null"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
        [value]="value ?? ''"
        (input)="onInput($event)"
        (blur)="onBlur()"
      />

      @if (error) {
        <p class="ui-field__error" [id]="errorId" role="alert">{{ error }}</p>
      } @else if (helperText) {
        <p class="ui-field__helper" [id]="helperId">{{ helperText }}</p>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;bf116ef99d94a42eb93f19465167e932a19e0d5d2f54705ff1e28564621684b3;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/input/input.component.ts */\n:host {\n  display: block;\n}\n.ui-field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.ui-field__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.ui-field__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-field__control {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.ui-field__control::placeholder {\n  color: var(--color-muted);\n}\n.ui-field__control:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-field__control:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.ui-field__control--error {\n  border-color: var(--color-danger);\n}\n.ui-field__control--error:focus {\n  border-color: var(--color-danger);\n}\n.ui-field__control--num {\n  font-variant-numeric: tabular-nums;\n  text-align: right;\n}\n.ui-field__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.ui-field__helper {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n@media (max-width: 767px) {\n  .ui-field__control {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=input.component.css.map */\n"] }]
  }], null, { inputId: [{
    type: Input
  }], label: [{
    type: Input
  }], placeholder: [{
    type: Input
  }], type: [{
    type: Input
  }], align: [{
    type: Input
  }], required: [{
    type: Input
  }], disabled: [{
    type: Input
  }], readonly: [{
    type: Input
  }], error: [{
    type: Input
  }], helperText: [{
    type: Input
  }], min: [{
    type: Input
  }], max: [{
    type: Input
  }], step: [{
    type: Input
  }], autocomplete: [{
    type: Input
  }], value: [{
    type: Input
  }], valueChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InputComponent, { className: "InputComponent", filePath: "src/app/shared/ui/input/input.component.ts", lineNumber: 153 });
})();

// src/app/shared/ui/select/select.component.ts
var _forTrack03 = ($index, $item) => $item.value;
function SelectComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 7);
    \u0275\u0275text(1, "*");
    \u0275\u0275domElementEnd();
  }
}
function SelectComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "label", 1);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, SelectComponent_Conditional_1_Conditional_2_Template, 2, 0, "span", 7);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("htmlFor", ctx_r0.selectId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.required ? 2 : -1);
  }
}
function SelectComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "option", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("disabled", !ctx_r0.allowEmpty);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.placeholder);
  }
}
function SelectComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "option", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const opt_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("value", opt_r2.value)("disabled", !!opt_r2.disabled)("selected", opt_r2.value === ctx_r0.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opt_r2.label, " ");
  }
}
function SelectComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r0.errorId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function SelectComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r0.helperId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.helperText);
  }
}
var nextSelectId = 0;
var SelectComponent = class _SelectComponent {
  constructor() {
    this.cdr = inject(ChangeDetectorRef);
    this.selectId = `ui-select-${++nextSelectId}`;
    this.label = "";
    this.placeholder = "";
    this.allowEmpty = true;
    this.options = [];
    this.required = false;
    this.disabled = false;
    this.error = "";
    this.helperText = "";
    this.value = "";
    this.valueChange = new EventEmitter();
    this.onChange = () => {
    };
    this.onTouched = () => {
    };
  }
  get stringValue() {
    return this.value === null || this.value === void 0 ? "" : String(this.value);
  }
  get errorId() {
    return `${this.selectId}-error`;
  }
  get helperId() {
    return `${this.selectId}-helper`;
  }
  get describedBy() {
    if (this.error) {
      return this.errorId;
    }
    if (this.helperText) {
      return this.helperId;
    }
    return null;
  }
  writeValue(val) {
    this.value = val ?? "";
    this.cdr.markForCheck();
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }
  onSelect(event) {
    const raw = event.target.value;
    const matched = this.options.find((opt) => String(opt.value) === raw);
    const next = matched ? matched.value : "";
    this.value = next;
    this.onChange(next);
    this.valueChange.emit(next);
  }
  onBlur() {
    this.onTouched();
  }
  static {
    this.\u0275fac = function SelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SelectComponent, selectors: [["app-select"]], inputs: { selectId: "selectId", label: "label", placeholder: "placeholder", allowEmpty: "allowEmpty", options: "options", required: "required", disabled: "disabled", error: "error", helperText: "helperText", value: "value" }, outputs: { valueChange: "valueChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _SelectComponent),
        multi: true
      }
    ])], decls: 8, vars: 11, consts: [[1, "ui-field"], [1, "ui-field__label", 3, "for"], [1, "ui-field__control", "ui-field__select", 3, "change", "blur", "id", "disabled", "required", "value"], ["value", "", 3, "disabled"], [3, "value", "disabled", "selected"], ["role", "alert", 1, "ui-field__error", 3, "id"], [1, "ui-field__helper", 3, "id"], ["aria-hidden", "true", 1, "ui-field__required"]], template: function SelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, SelectComponent_Conditional_1_Template, 3, 3, "label", 1);
        \u0275\u0275domElementStart(2, "select", 2);
        \u0275\u0275domListener("change", function SelectComponent_Template_select_change_2_listener($event) {
          return ctx.onSelect($event);
        })("blur", function SelectComponent_Template_select_blur_2_listener() {
          return ctx.onBlur();
        });
        \u0275\u0275conditionalCreate(3, SelectComponent_Conditional_3_Template, 2, 2, "option", 3);
        \u0275\u0275repeaterCreate(4, SelectComponent_For_5_Template, 2, 4, "option", 4, _forTrack03);
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(6, SelectComponent_Conditional_6_Template, 2, 2, "p", 5)(7, SelectComponent_Conditional_7_Template, 2, 2, "p", 6);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.label ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("ui-field__control--error", !!ctx.error);
        \u0275\u0275domProperty("id", ctx.selectId)("disabled", ctx.disabled)("required", ctx.required)("value", ctx.stringValue);
        \u0275\u0275attribute("aria-invalid", ctx.error ? "true" : null)("aria-describedby", ctx.describedBy);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.placeholder ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.options);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error ? 6 : ctx.helperText ? 7 : -1);
      }
    }, dependencies: [CommonModule], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.ui-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.ui-field__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.ui-field__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-field__control[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.ui-field__control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-field__control[_ngcontent-%COMP%]:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.ui-field__control--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-field__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.ui-field__helper[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n@media (max-width: 767px) {\n  .ui-field__control[_ngcontent-%COMP%] {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=select.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectComponent, [{
    type: Component,
    args: [{ selector: "app-select", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => SelectComponent),
        multi: true
      }
    ], template: `
    <div class="ui-field">
      @if (label) {
        <label class="ui-field__label" [for]="selectId">
          {{ label }}
          @if (required) {
            <span class="ui-field__required" aria-hidden="true">*</span>
          }
        </label>
      }

      <select
        [id]="selectId"
        class="ui-field__control ui-field__select"
        [class.ui-field__control--error]="!!error"
        [disabled]="disabled"
        [required]="required"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
        [value]="stringValue"
        (change)="onSelect($event)"
        (blur)="onBlur()"
      >
        @if (placeholder) {
          <option value="" [disabled]="!allowEmpty">{{ placeholder }}</option>
        }
        @for (opt of options; track opt.value) {
          <option [value]="opt.value" [disabled]="!!opt.disabled" [selected]="opt.value === value">
            {{ opt.label }}
          </option>
        }
      </select>

      @if (error) {
        <p class="ui-field__error" [id]="errorId" role="alert">{{ error }}</p>
      } @else if (helperText) {
        <p class="ui-field__helper" [id]="helperId">{{ helperText }}</p>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;08f5cb8e1ab3298110ab33f0f5c126f4ae40ca8f98e211caff5a146ee7021ec7;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/select/select.component.ts */\n:host {\n  display: block;\n}\n.ui-field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.ui-field__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.ui-field__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-field__control {\n  width: 100%;\n  min-height: 36px;\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.ui-field__control:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-field__control:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.ui-field__control--error {\n  border-color: var(--color-danger);\n}\n.ui-field__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.ui-field__helper {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n@media (max-width: 767px) {\n  .ui-field__control {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=select.component.css.map */\n"] }]
  }], null, { selectId: [{
    type: Input
  }], label: [{
    type: Input
  }], placeholder: [{
    type: Input
  }], allowEmpty: [{
    type: Input
  }], options: [{
    type: Input
  }], required: [{
    type: Input
  }], disabled: [{
    type: Input
  }], error: [{
    type: Input
  }], helperText: [{
    type: Input
  }], value: [{
    type: Input
  }], valueChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SelectComponent, { className: "SelectComponent", filePath: "src/app/shared/ui/select/select.component.ts", lineNumber: 147 });
})();

// src/app/shared/ui/saved-filters/saved-filters.component.ts
var _forTrack04 = ($index, $item) => $item._id;
function SavedFiltersComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.filters().length);
  }
}
function SavedFiltersComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "Loading...");
    \u0275\u0275elementEnd();
  }
}
function SavedFiltersComponent_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "No saved filters yet.");
    \u0275\u0275elementEnd();
  }
}
function SavedFiltersComponent_Conditional_8_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "button", 10);
    \u0275\u0275listener("click", function SavedFiltersComponent_Conditional_8_Conditional_3_For_1_Template_button_click_1_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onSelectFilter(item_r3));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 11);
    \u0275\u0275listener("click", function SavedFiltersComponent_Conditional_8_Conditional_3_For_1_Template_button_click_3_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onDeleteFilter(item_r3, $event));
    });
    \u0275\u0275element(4, "lucide-icon", 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r3.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r0.trashIcon)("size", 13)("strokeWidth", 1.75);
  }
}
function SavedFiltersComponent_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SavedFiltersComponent_Conditional_8_Conditional_3_For_1_Template, 5, 4, "div", 9, _forTrack04);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r0.filters());
  }
}
function SavedFiltersComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275conditionalCreate(1, SavedFiltersComponent_Conditional_8_Conditional_1_Template, 2, 0, "div", 8)(2, SavedFiltersComponent_Conditional_8_Conditional_2_Template, 2, 0, "div", 8)(3, SavedFiltersComponent_Conditional_8_Conditional_3_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loading() ? 1 : ctx_r0.filters().length === 0 ? 2 : 3);
  }
}
function SavedFiltersComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function SavedFiltersComponent_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openSaveForm());
    });
    \u0275\u0275text(1, " Save this filter ");
    \u0275\u0275elementEnd();
  }
}
function SavedFiltersComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 13);
    \u0275\u0275listener("submit", function SavedFiltersComponent_Conditional_10_Template_form_submit_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSaveSubmit($event));
    });
    \u0275\u0275elementStart(1, "input", 14);
    \u0275\u0275listener("input", function SavedFiltersComponent_Conditional_10_Template_input_input_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.filterName.set($event.target.value));
    })("keydown.escape", function SavedFiltersComponent_Conditional_10_Template_input_keydown_escape_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelSaveForm());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 16);
    \u0275\u0275listener("click", function SavedFiltersComponent_Conditional_10_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelSaveForm());
    });
    \u0275\u0275text(5, " Cancel ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r0.filterName());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.saving() || !ctx_r0.filterName().trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving() ? "Saving..." : "Save", " ");
  }
}
var SavedFiltersComponent = class _SavedFiltersComponent {
  constructor() {
    this.module = "";
    this.currentState = {};
    this.hasActiveFilters = false;
    this.applyFilter = new EventEmitter();
    this.elementRef = inject(ElementRef);
    this.router = inject(Router, { optional: true });
    this.platformToolsService = inject(PlatformToolsService, {
      optional: true
    });
    this.uiService = inject(UiService, { optional: true });
    this.bookmarkIcon = Bookmark;
    this.chevronIcon = ChevronDown;
    this.trashIcon = Trash2;
    this.filters = signal([], ...ngDevMode ? [{ debugName: "filters" }] : (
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
    this.pickerOpen = signal(false, ...ngDevMode ? [{ debugName: "pickerOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saveFormOpen = signal(false, ...ngDevMode ? [{ debugName: "saveFormOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterName = signal("", ...ngDevMode ? [{ debugName: "filterName" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  get effectiveModule() {
    if (this.module.trim()) {
      return this.module.trim();
    }
    const urlPath = this.router?.url?.split("?")[0]?.replace(/^\/+/, "");
    return urlPath || "default";
  }
  ngOnInit() {
    this.loadFilters();
  }
  ngOnChanges(changes) {
    if (changes["module"] && !changes["module"].firstChange) {
      this.loadFilters();
    }
  }
  onDocumentClick(event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.pickerOpen.set(false);
    }
  }
  togglePicker(event) {
    event.stopPropagation();
    this.pickerOpen.update((v) => !v);
  }
  openSaveForm() {
    this.filterName.set("");
    this.saveFormOpen.set(true);
    this.pickerOpen.set(false);
  }
  cancelSaveForm() {
    this.saveFormOpen.set(false);
    this.filterName.set("");
  }
  onSelectFilter(item) {
    this.pickerOpen.set(false);
    this.applyFilter.emit(item.filter ?? {});
  }
  onDeleteFilter(item, event) {
    event.stopPropagation();
    if (!this.platformToolsService) {
      return;
    }
    this.platformToolsService.deleteSavedFilter(item._id).subscribe({
      next: (res) => {
        if (res.success) {
          this.filters.update((list) => list.filter((f) => f._id !== item._id));
          this.uiService?.success("Saved filter deleted");
        } else {
          this.uiService?.error(res.message || "Could not delete filter");
        }
      },
      error: () => {
        this.uiService?.error("Could not delete filter");
      }
    });
  }
  onSaveSubmit(event) {
    event.preventDefault();
    const name = this.filterName().trim();
    if (!name || !this.platformToolsService) {
      return;
    }
    this.saving.set(true);
    this.platformToolsService.addSavedFilter({
      module: this.effectiveModule,
      name,
      filter: this.currentState
    }).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.filters.update((list) => [res.data, ...list]);
          this.saveFormOpen.set(false);
          this.filterName.set("");
          this.uiService?.success("Filter saved");
        } else {
          this.uiService?.error(res.message || "Could not save filter");
        }
      },
      error: () => {
        this.saving.set(false);
        this.uiService?.error("Could not save filter");
      }
    });
  }
  loadFilters() {
    if (!this.platformToolsService) {
      return;
    }
    this.loading.set(true);
    this.platformToolsService.getSavedFilters(this.effectiveModule).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.filters.set(res.data);
        }
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  static {
    this.\u0275fac = function SavedFiltersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SavedFiltersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SavedFiltersComponent, selectors: [["app-saved-filters"]], hostBindings: function SavedFiltersComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function SavedFiltersComponent_click_HostBindingHandler($event) {
          return ctx.onDocumentClick($event);
        }, \u0275\u0275resolveDocument);
      }
    }, inputs: { module: "module", currentState: "currentState", hasActiveFilters: "hasActiveFilters" }, outputs: { applyFilter: "applyFilter" }, features: [\u0275\u0275NgOnChangesFeature], decls: 11, vars: 11, consts: [[1, "saved-filters"], [1, "saved-filters__picker"], ["type", "button", 1, "saved-filters__btn", 3, "click"], [3, "img", "size", "strokeWidth"], [1, "saved-filters__count"], ["role", "menu", "aria-label", "Saved filters", 1, "saved-filters__menu"], ["type", "button", 1, "saved-filters__save-trigger"], [1, "saved-filters__save-form"], [1, "saved-filters__empty"], [1, "saved-filters__row"], ["type", "button", "role", "menuitem", 1, "saved-filters__apply", 3, "click"], ["type", "button", "aria-label", "Delete saved filter", "title", "Delete", 1, "saved-filters__delete", 3, "click"], ["type", "button", 1, "saved-filters__save-trigger", 3, "click"], [1, "saved-filters__save-form", 3, "submit"], ["type", "text", "placeholder", "Filter name...", "aria-label", "Filter name", 1, "saved-filters__name-input", 3, "input", "keydown.escape", "value"], ["type", "submit", 1, "saved-filters__confirm-btn", 3, "disabled"], ["type", "button", 1, "saved-filters__cancel-btn", 3, "click"]], template: function SavedFiltersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("click", function SavedFiltersComponent_Template_button_click_2_listener($event) {
          return ctx.togglePicker($event);
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Saved filters");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, SavedFiltersComponent_Conditional_6_Template, 2, 1, "span", 4);
        \u0275\u0275element(7, "lucide-icon", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, SavedFiltersComponent_Conditional_8_Template, 4, 1, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(9, SavedFiltersComponent_Conditional_9_Template, 2, 0, "button", 6);
        \u0275\u0275conditionalCreate(10, SavedFiltersComponent_Conditional_10_Template, 6, 3, "form", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-expanded", ctx.pickerOpen());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.bookmarkIcon)("size", 13)("strokeWidth", 1.75);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.filters().length > 0 ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.chevronIcon)("size", 13)("strokeWidth", 1.75);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.pickerOpen() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.hasActiveFilters && !ctx.saveFormOpen() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.saveFormOpen() ? 10 : -1);
      }
    }, dependencies: [CommonModule, LucideAngularModule, LucideAngularComponent], styles: ["\n.saved-filters[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-2);\n}\n.saved-filters__picker[_ngcontent-%COMP%] {\n  position: relative;\n}\n.saved-filters__btn[_ngcontent-%COMP%], \n.saved-filters__save-trigger[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  cursor: pointer;\n}\n.saved-filters__btn[_ngcontent-%COMP%]:hover, \n.saved-filters__save-trigger[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-accent);\n  color: var(--color-accent);\n}\n.saved-filters__count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background-color: var(--color-border);\n  color: var(--color-ink);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n.saved-filters__menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  min-width: 220px;\n  max-width: 300px;\n  max-height: 260px;\n  overflow-y: auto;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);\n  z-index: 40;\n}\n.saved-filters__empty[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.saved-filters__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.saved-filters__row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.saved-filters__row[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.saved-filters__apply[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  background: transparent;\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n.saved-filters__delete[_ngcontent-%COMP%] {\n  padding: var(--space-2);\n  border: none;\n  background: transparent;\n  color: var(--color-muted);\n  display: inline-flex;\n  align-items: center;\n  cursor: pointer;\n}\n.saved-filters__delete[_ngcontent-%COMP%]:hover {\n  color: var(--color-danger);\n}\n.saved-filters__save-form[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.saved-filters__name-input[_ngcontent-%COMP%] {\n  height: 26px;\n  width: 150px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 12px;\n  outline: none;\n}\n.saved-filters__name-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-accent);\n}\n.saved-filters__confirm-btn[_ngcontent-%COMP%], \n.saved-filters__cancel-btn[_ngcontent-%COMP%] {\n  height: 26px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.saved-filters__confirm-btn[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n  border-color: var(--color-accent);\n  color: #fff;\n}\n.saved-filters__confirm-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.saved-filters__cancel-btn[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=saved-filters.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SavedFiltersComponent, [{
    type: Component,
    args: [{ selector: "app-saved-filters", standalone: true, imports: [CommonModule, LucideAngularModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="saved-filters">
      <div class="saved-filters__picker">
        <button
          type="button"
          class="saved-filters__btn"
          [attr.aria-expanded]="pickerOpen()"
          (click)="togglePicker($event)"
        >
          <lucide-icon [img]="bookmarkIcon" [size]="13" [strokeWidth]="1.75" />
          <span>Saved filters</span>
          @if (filters().length > 0) {
            <span class="saved-filters__count">{{ filters().length }}</span>
          }
          <lucide-icon [img]="chevronIcon" [size]="13" [strokeWidth]="1.75" />
        </button>

        @if (pickerOpen()) {
          <div class="saved-filters__menu" role="menu" aria-label="Saved filters">
            @if (loading()) {
              <div class="saved-filters__empty">Loading...</div>
            } @else if (filters().length === 0) {
              <div class="saved-filters__empty">No saved filters yet.</div>
            } @else {
              @for (item of filters(); track item._id) {
                <div class="saved-filters__row">
                  <button
                    type="button"
                    class="saved-filters__apply"
                    role="menuitem"
                    (click)="onSelectFilter(item)"
                  >
                    {{ item.name }}
                  </button>
                  <button
                    type="button"
                    class="saved-filters__delete"
                    aria-label="Delete saved filter"
                    title="Delete"
                    (click)="onDeleteFilter(item, $event)"
                  >
                    <lucide-icon [img]="trashIcon" [size]="13" [strokeWidth]="1.75" />
                  </button>
                </div>
              }
            }
          </div>
        }
      </div>

      @if (hasActiveFilters && !saveFormOpen()) {
        <button
          type="button"
          class="saved-filters__save-trigger"
          (click)="openSaveForm()"
        >
          Save this filter
        </button>
      }

      @if (saveFormOpen()) {
        <form class="saved-filters__save-form" (submit)="onSaveSubmit($event)">
          <input
            type="text"
            class="saved-filters__name-input"
            placeholder="Filter name..."
            aria-label="Filter name"
            [value]="filterName()"
            (input)="filterName.set($any($event.target).value)"
            (keydown.escape)="cancelSaveForm()"
          />
          <button
            type="submit"
            class="saved-filters__confirm-btn"
            [disabled]="saving() || !filterName().trim()"
          >
            {{ saving() ? 'Saving...' : 'Save' }}
          </button>
          <button
            type="button"
            class="saved-filters__cancel-btn"
            (click)="cancelSaveForm()"
          >
            Cancel
          </button>
        </form>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;eb775558b336288b08fc5635607c53f18f75168aa19da15b30934e9b04a6f396;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/saved-filters/saved-filters.component.ts */\n.saved-filters {\n  position: relative;\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-2);\n}\n.saved-filters__picker {\n  position: relative;\n}\n.saved-filters__btn,\n.saved-filters__save-trigger {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  cursor: pointer;\n}\n.saved-filters__btn:hover,\n.saved-filters__save-trigger:hover {\n  border-color: var(--color-accent);\n  color: var(--color-accent);\n}\n.saved-filters__count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background-color: var(--color-border);\n  color: var(--color-ink);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n.saved-filters__menu {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  min-width: 220px;\n  max-width: 300px;\n  max-height: 260px;\n  overflow-y: auto;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);\n  z-index: 40;\n}\n.saved-filters__empty {\n  padding: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.saved-filters__row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.saved-filters__row:last-child {\n  border-bottom: none;\n}\n.saved-filters__row:hover {\n  background-color: var(--color-row-hover);\n}\n.saved-filters__apply {\n  flex: 1;\n  min-width: 0;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  background: transparent;\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n.saved-filters__delete {\n  padding: var(--space-2);\n  border: none;\n  background: transparent;\n  color: var(--color-muted);\n  display: inline-flex;\n  align-items: center;\n  cursor: pointer;\n}\n.saved-filters__delete:hover {\n  color: var(--color-danger);\n}\n.saved-filters__save-form {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.saved-filters__name-input {\n  height: 26px;\n  width: 150px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 12px;\n  outline: none;\n}\n.saved-filters__name-input:focus {\n  border-color: var(--color-accent);\n}\n.saved-filters__confirm-btn,\n.saved-filters__cancel-btn {\n  height: 26px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.saved-filters__confirm-btn {\n  background-color: var(--color-accent);\n  border-color: var(--color-accent);\n  color: #fff;\n}\n.saved-filters__confirm-btn:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.saved-filters__cancel-btn {\n  background-color: var(--color-surface);\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=saved-filters.component.css.map */\n"] }]
  }], null, { module: [{
    type: Input
  }], currentState: [{
    type: Input
  }], hasActiveFilters: [{
    type: Input
  }], applyFilter: [{
    type: Output
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SavedFiltersComponent, { className: "SavedFiltersComponent", filePath: "src/app/shared/ui/saved-filters/saved-filters.component.ts", lineNumber: 284 });
})();

// src/app/shared/ui/filter-row/filter-row.component.ts
var _c05 = ["*"];
var _forTrack05 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.id;
function FilterRowComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "app-input", 5);
    \u0275\u0275listener("valueChange", function FilterRowComponent_Conditional_2_Template_app_input_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSearchChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("label", ctx_r1.searchLabel)("placeholder", ctx_r1.searchPlaceholder)("value", ctx_r1.search);
  }
}
function FilterRowComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "app-date-input", 7);
    \u0275\u0275listener("valueChange", function FilterRowComponent_Conditional_3_Template_app_date_input_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFromDateChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 6)(3, "app-date-input", 8);
    \u0275\u0275listener("valueChange", function FilterRowComponent_Conditional_3_Template_app_date_input_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToDateChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.fromDate);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.toDate);
  }
}
function FilterRowComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-select", 9);
    \u0275\u0275listener("valueChange", function FilterRowComponent_For_5_Template_app_select_valueChange_1_listener($event) {
      const sel_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSelectChange(sel_r5.key, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sel_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("label", sel_r5.label ?? "")("placeholder", sel_r5.placeholder ?? "All")("options", sel_r5.options)("value", ctx_r1.selectValues[sel_r5.key] ?? sel_r5.value ?? "");
  }
}
function FilterRowComponent_Conditional_7_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function FilterRowComponent_Conditional_7_Conditional_2_For_2_Template_button_click_0_listener() {
      const preset_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onPresetClick(preset_r7));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("ui-filter-row__preset-btn--active", ctx_r1.activePresetId === preset_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", preset_r7.label, " ");
  }
}
function FilterRowComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275repeaterCreate(1, FilterRowComponent_Conditional_7_Conditional_2_For_2_Template, 2, 3, "button", 14, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.effectivePresets);
  }
}
function FilterRowComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-saved-filters", 16);
    \u0275\u0275listener("applyFilter", function FilterRowComponent_Conditional_7_Conditional_3_Template_app_saved_filters_applyFilter_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onApplySavedFilter($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("module", ctx_r1.savedFilterModule)("currentState", ctx_r1.currentSavedState)("hasActiveFilters", ctx_r1.hasActiveFilters);
  }
}
function FilterRowComponent_Conditional_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 17);
    \u0275\u0275listener("clicked", function FilterRowComponent_Conditional_7_Conditional_4_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onReset());
    });
    \u0275\u0275text(1, " Clear filters ");
    \u0275\u0275elementEnd();
  }
}
function FilterRowComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 10);
    \u0275\u0275conditionalCreate(2, FilterRowComponent_Conditional_7_Conditional_2_Template, 3, 0, "div", 11);
    \u0275\u0275conditionalCreate(3, FilterRowComponent_Conditional_7_Conditional_3_Template, 1, 3, "app-saved-filters", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, FilterRowComponent_Conditional_7_Conditional_4_Template, 2, 0, "app-button", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.effectivePresets.length > 0 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showSavedFilters ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasActiveFilters ? 4 : -1);
  }
}
var FilterRowComponent = class _FilterRowComponent {
  constructor() {
    this.showSearch = true;
    this.searchLabel = "Search";
    this.searchPlaceholder = "Search...";
    this.search = "";
    this.debounceMs = 250;
    this.showDateRange = false;
    this.fromDate = "";
    this.toDate = "";
    this.selects = [];
    this.selectValues = {};
    this.presets = [];
    this.activePresetId = "";
    this.savedFilterModule = "";
    this.showSavedFilters = true;
    this.filterChange = new EventEmitter();
    this.presetSelected = new EventEmitter();
    this.resetFilters = new EventEmitter();
    this.hasExtraActiveFilters = false;
    this.search$ = new Subject();
    this.destroy$ = new Subject();
    this.builtInPresets = _FilterRowComponent.buildDefaultPresets();
    this.search$.pipe(debounceTime(this.debounceMs), takeUntil(this.destroy$)).subscribe((val) => {
      this.search = val;
      this.emitState();
    });
  }
  get effectivePresets() {
    if (this.presets.length > 0) {
      return this.presets;
    }
    return this.showDateRange ? this.builtInPresets : [];
  }
  get currentSavedState() {
    return {
      search: this.search,
      fromDate: this.fromDate,
      toDate: this.toDate,
      selectValues: __spreadValues({}, this.selectValues),
      presetId: this.activePresetId || void 0
    };
  }
  get hasActiveFilters() {
    if (this.hasExtraActiveFilters || this.search.trim() || this.fromDate || this.toDate || this.activePresetId) {
      return true;
    }
    return Object.values(this.selectValues).some((v) => Boolean(v));
  }
  onApplySavedFilter(state) {
    this.search = state.search ?? "";
    this.fromDate = state.fromDate ?? "";
    this.toDate = state.toDate ?? "";
    this.selectValues = state.selectValues ? __spreadValues({}, state.selectValues) : {};
    this.activePresetId = state.presetId ?? "";
    this.emitState();
  }
  static formatIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  static buildDefaultPresets() {
    const today = /* @__PURE__ */ new Date();
    const todayIso = _FilterRowComponent.formatIsoDate(today);
    const last7 = new Date(today);
    last7.setDate(today.getDate() - 6);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const prevMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const prevMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
    return [
      { id: "today", label: "Today", from: todayIso, to: todayIso },
      {
        id: "last-7-days",
        label: "Last 7 days",
        from: _FilterRowComponent.formatIsoDate(last7),
        to: todayIso
      },
      {
        id: "this-month",
        label: "This month",
        from: _FilterRowComponent.formatIsoDate(monthStart),
        to: todayIso
      },
      {
        id: "last-month",
        label: "Last month",
        from: _FilterRowComponent.formatIsoDate(prevMonthStart),
        to: _FilterRowComponent.formatIsoDate(prevMonthEnd)
      }
    ];
  }
  onSearchChange(value) {
    this.search = value;
    this.search$.next(value);
  }
  onFromDateChange(value) {
    this.fromDate = value;
    this.activePresetId = "";
    this.emitState();
  }
  onToDateChange(value) {
    this.toDate = value;
    this.activePresetId = "";
    this.emitState();
  }
  onSelectChange(key, value) {
    this.selectValues = __spreadProps(__spreadValues({}, this.selectValues), {
      [key]: value
    });
    this.emitState();
  }
  onPresetClick(preset) {
    this.activePresetId = preset.id;
    if (preset.from !== void 0) {
      this.fromDate = preset.from;
    }
    if (preset.to !== void 0) {
      this.toDate = preset.to;
    }
    this.presetSelected.emit(preset);
    this.emitState();
  }
  onReset() {
    this.search = "";
    this.fromDate = "";
    this.toDate = "";
    this.activePresetId = "";
    this.selectValues = {};
    this.resetFilters.emit();
    this.emitState();
  }
  emitState() {
    this.filterChange.emit({
      search: this.search,
      fromDate: this.fromDate,
      toDate: this.toDate,
      selectValues: __spreadValues({}, this.selectValues),
      presetId: this.activePresetId || void 0
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function FilterRowComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FilterRowComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FilterRowComponent, selectors: [["app-filter-row"]], inputs: { showSearch: "showSearch", searchLabel: "searchLabel", searchPlaceholder: "searchPlaceholder", search: "search", debounceMs: "debounceMs", showDateRange: "showDateRange", fromDate: "fromDate", toDate: "toDate", selects: "selects", selectValues: "selectValues", presets: "presets", activePresetId: "activePresetId", savedFilterModule: "savedFilterModule", showSavedFilters: "showSavedFilters", hasExtraActiveFilters: "hasExtraActiveFilters" }, outputs: { filterChange: "filterChange", presetSelected: "presetSelected", resetFilters: "resetFilters" }, ngContentSelectors: _c05, decls: 8, vars: 3, consts: [[1, "ui-filter-row"], [1, "ui-filter-row__fields"], [1, "ui-filter-row__search"], [1, "ui-filter-row__select"], [1, "ui-filter-row__meta"], ["type", "search", 3, "valueChange", "label", "placeholder", "value"], [1, "ui-filter-row__date"], ["label", "From", 3, "valueChange", "value"], ["label", "To", 3, "valueChange", "value"], [3, "valueChange", "label", "placeholder", "options", "value"], [1, "ui-filter-row__meta-left"], ["role", "group", "aria-label", "Date range presets", 1, "ui-filter-row__presets"], [3, "module", "currentState", "hasActiveFilters"], ["variant", "secondary", "size", "sm"], ["type", "button", 1, "ui-filter-row__preset-btn", 3, "ui-filter-row__preset-btn--active"], ["type", "button", 1, "ui-filter-row__preset-btn", 3, "click"], [3, "applyFilter", "module", "currentState", "hasActiveFilters"], ["variant", "secondary", "size", "sm", 3, "clicked"]], template: function FilterRowComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275conditionalCreate(2, FilterRowComponent_Conditional_2_Template, 2, 3, "div", 2);
        \u0275\u0275conditionalCreate(3, FilterRowComponent_Conditional_3_Template, 4, 2);
        \u0275\u0275repeaterCreate(4, FilterRowComponent_For_5_Template, 2, 4, "div", 3, _forTrack05);
        \u0275\u0275projection(6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, FilterRowComponent_Conditional_7_Template, 5, 3, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showSearch ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showDateRange ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.selects);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.effectivePresets.length > 0 || ctx.showSavedFilters || ctx.hasActiveFilters ? 7 : -1);
      }
    }, dependencies: [
      CommonModule,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      ButtonComponent,
      SavedFiltersComponent
    ], styles: ["\n.ui-filter-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  margin-bottom: var(--space-4);\n}\n.ui-filter-row__fields[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n}\n.ui-filter-row__search[_ngcontent-%COMP%] {\n  flex: 1 1 220px;\n  min-width: 180px;\n}\n.ui-filter-row__date[_ngcontent-%COMP%] {\n  flex: 0 1 160px;\n  min-width: 140px;\n}\n.ui-filter-row__select[_ngcontent-%COMP%] {\n  flex: 0 1 180px;\n  min-width: 150px;\n}\n.ui-filter-row__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.ui-filter-row__meta-left[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-2);\n}\n.ui-filter-row__presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.ui-filter-row__preset-btn[_ngcontent-%COMP%] {\n  padding: 4px var(--space-2);\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  cursor: pointer;\n  transition: border-color 0.12s ease, color 0.12s ease;\n}\n.ui-filter-row__preset-btn[_ngcontent-%COMP%]:hover {\n  color: var(--color-ink);\n}\n.ui-filter-row__preset-btn--active[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  border-color: var(--color-accent);\n  background-color: rgba(31, 95, 91, 0.08);\n}\n@media (max-width: 767px) {\n  .ui-filter-row__search[_ngcontent-%COMP%], \n   .ui-filter-row__date[_ngcontent-%COMP%], \n   .ui-filter-row__select[_ngcontent-%COMP%] {\n    flex: 1 1 100%;\n    min-width: 0;\n  }\n  .ui-filter-row__preset-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: var(--space-1) var(--space-3);\n  }\n}\n/*# sourceMappingURL=filter-row.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FilterRowComponent, [{
    type: Component,
    args: [{ selector: "app-filter-row", standalone: true, imports: [
      CommonModule,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      ButtonComponent,
      SavedFiltersComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-filter-row">
      <div class="ui-filter-row__fields">
        @if (showSearch) {
          <div class="ui-filter-row__search">
            <app-input
              [label]="searchLabel"
              type="search"
              [placeholder]="searchPlaceholder"
              [value]="search"
              (valueChange)="onSearchChange($event)"
            />
          </div>
        }

        @if (showDateRange) {
          <div class="ui-filter-row__date">
            <app-date-input
              label="From"
              [value]="fromDate"
              (valueChange)="onFromDateChange($event)"
            />
          </div>
          <div class="ui-filter-row__date">
            <app-date-input
              label="To"
              [value]="toDate"
              (valueChange)="onToDateChange($event)"
            />
          </div>
        }

        @for (sel of selects; track sel.key) {
          <div class="ui-filter-row__select">
            <app-select
              [label]="sel.label ?? ''"
              [placeholder]="sel.placeholder ?? 'All'"
              [options]="sel.options"
              [value]="selectValues[sel.key] ?? sel.value ?? ''"
              (valueChange)="onSelectChange(sel.key, $event)"
            />
          </div>
        }

        <ng-content />
      </div>

      @if (effectivePresets.length > 0 || showSavedFilters || hasActiveFilters) {
        <div class="ui-filter-row__meta">
          <div class="ui-filter-row__meta-left">
            @if (effectivePresets.length > 0) {
              <div class="ui-filter-row__presets" role="group" aria-label="Date range presets">
                @for (preset of effectivePresets; track preset.id) {
                  <button
                    type="button"
                    class="ui-filter-row__preset-btn"
                    [class.ui-filter-row__preset-btn--active]="activePresetId === preset.id"
                    (click)="onPresetClick(preset)"
                  >
                    {{ preset.label }}
                  </button>
                }
              </div>
            }

            @if (showSavedFilters) {
              <app-saved-filters
                [module]="savedFilterModule"
                [currentState]="currentSavedState"
                [hasActiveFilters]="hasActiveFilters"
                (applyFilter)="onApplySavedFilter($event)"
              />
            }
          </div>

          @if (hasActiveFilters) {
            <app-button variant="secondary" size="sm" (clicked)="onReset()">
              Clear filters
            </app-button>
          }
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;c8caa15f10dc0a8ab3124af63901c17ca59b4fe6c6e1355c85199cd0699adbfb;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/filter-row/filter-row.component.ts */\n.ui-filter-row {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  margin-bottom: var(--space-4);\n}\n.ui-filter-row__fields {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n}\n.ui-filter-row__search {\n  flex: 1 1 220px;\n  min-width: 180px;\n}\n.ui-filter-row__date {\n  flex: 0 1 160px;\n  min-width: 140px;\n}\n.ui-filter-row__select {\n  flex: 0 1 180px;\n  min-width: 150px;\n}\n.ui-filter-row__meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.ui-filter-row__meta-left {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-2);\n}\n.ui-filter-row__presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.ui-filter-row__preset-btn {\n  padding: 4px var(--space-2);\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  cursor: pointer;\n  transition: border-color 0.12s ease, color 0.12s ease;\n}\n.ui-filter-row__preset-btn:hover {\n  color: var(--color-ink);\n}\n.ui-filter-row__preset-btn--active {\n  color: var(--color-accent);\n  border-color: var(--color-accent);\n  background-color: rgba(31, 95, 91, 0.08);\n}\n@media (max-width: 767px) {\n  .ui-filter-row__search,\n  .ui-filter-row__date,\n  .ui-filter-row__select {\n    flex: 1 1 100%;\n    min-width: 0;\n  }\n  .ui-filter-row__preset-btn {\n    min-height: 36px;\n    padding: var(--space-1) var(--space-3);\n  }\n}\n/*# sourceMappingURL=filter-row.component.css.map */\n"] }]
  }], () => [], { showSearch: [{
    type: Input
  }], searchLabel: [{
    type: Input
  }], searchPlaceholder: [{
    type: Input
  }], search: [{
    type: Input
  }], debounceMs: [{
    type: Input
  }], showDateRange: [{
    type: Input
  }], fromDate: [{
    type: Input
  }], toDate: [{
    type: Input
  }], selects: [{
    type: Input
  }], selectValues: [{
    type: Input
  }], presets: [{
    type: Input
  }], activePresetId: [{
    type: Input
  }], savedFilterModule: [{
    type: Input
  }], showSavedFilters: [{
    type: Input
  }], filterChange: [{
    type: Output
  }], presetSelected: [{
    type: Output
  }], resetFilters: [{
    type: Output
  }], hasExtraActiveFilters: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FilterRowComponent, { className: "FilterRowComponent", filePath: "src/app/shared/ui/filter-row/filter-row.component.ts", lineNumber: 229 });
})();

// src/app/shared/ui/pagination/pagination.component.ts
function PaginationComponent_Conditional_0_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", size_r3)("selected", size_r3 === ctx_r1.pageSize);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(size_r3);
  }
}
function PaginationComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 2)(4, "label", 3)(5, "span");
    \u0275\u0275text(6, "Rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "select", 4);
    \u0275\u0275listener("change", function PaginationComponent_Conditional_0_Template_select_change_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageSizeChange($event));
    });
    \u0275\u0275repeaterCreate(8, PaginationComponent_Conditional_0_For_9_Template, 2, 3, "option", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 6)(11, "app-button", 7);
    \u0275\u0275listener("clicked", function PaginationComponent_Conditional_0_Template_app_button_clicked_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.currentPage - 1));
    });
    \u0275\u0275text(12, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 8);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-button", 7);
    \u0275\u0275listener("clicked", function PaginationComponent_Conditional_0_Template_app_button_clicked_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.currentPage + 1));
    });
    \u0275\u0275text(16, " Next ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" Showing ", ctx_r1.startItem, "\u2013", ctx_r1.endItem, " of ", ctx_r1.totalCount, " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.pageSize);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pageSizeOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.currentPage <= 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" Page ", ctx_r1.currentPage, " of ", ctx_r1.totalPages, " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage >= ctx_r1.totalPages);
  }
}
var PaginationComponent = class _PaginationComponent {
  constructor() {
    this.totalCount = 0;
    this.pageSize = 25;
    this.currentPage = 1;
    this.pageSizeOptions = [10, 25, 50, 100];
    this.pageChange = new EventEmitter();
  }
  set total(value) {
    this.totalCount = Number(value) || 0;
  }
  set page(value) {
    this.currentPage = Number(value) || 1;
  }
  get totalPages() {
    return Math.max(1, Math.ceil(this.totalCount / Math.max(1, this.pageSize)));
  }
  get startItem() {
    if (this.totalCount === 0) {
      return 0;
    }
    return (this.currentPage - 1) * this.pageSize + 1;
  }
  get endItem() {
    return Math.min(this.totalCount, this.currentPage * this.pageSize);
  }
  goToPage(page) {
    const clamped = Math.max(1, Math.min(this.totalPages, page));
    if (clamped === this.currentPage) {
      return;
    }
    this.currentPage = clamped;
    this.pageChange.emit({
      currentPage: this.currentPage,
      pageSize: this.pageSize
    });
  }
  onPageSizeChange(event) {
    const nextSize = Number(event.target.value) || 25;
    this.pageSize = nextSize;
    this.currentPage = 1;
    this.pageChange.emit({
      currentPage: 1,
      pageSize: nextSize
    });
  }
  static {
    this.\u0275fac = function PaginationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaginationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaginationComponent, selectors: [["app-pagination"]], inputs: { totalCount: "totalCount", total: "total", pageSize: "pageSize", currentPage: "currentPage", page: "page", pageSizeOptions: "pageSizeOptions" }, outputs: { pageChange: "pageChange" }, decls: 1, vars: 1, consts: [[1, "ui-pagination"], [1, "ui-pagination__summary"], [1, "ui-pagination__controls"], [1, "ui-pagination__size"], ["aria-label", "Rows per page", 1, "ui-pagination__select", 3, "change", "value"], [3, "value", "selected"], [1, "ui-pagination__nav"], ["variant", "secondary", "size", "sm", 3, "clicked", "disabled"], [1, "ui-pagination__page"]], template: function PaginationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, PaginationComponent_Conditional_0_Template, 17, 8, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.totalCount > 0 ? 0 : -1);
      }
    }, dependencies: [CommonModule, ButtonComponent], styles: ["\n.ui-pagination[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3) 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.ui-pagination__summary[_ngcontent-%COMP%], \n.ui-pagination__page[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.ui-pagination__controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n}\n.ui-pagination__size[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-weight: 400;\n  color: var(--color-muted);\n}\n.ui-pagination__select[_ngcontent-%COMP%] {\n  min-height: 30px;\n  padding: 2px var(--space-2);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-variant-numeric: tabular-nums;\n}\n.ui-pagination__nav[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n@media (max-width: 767px) {\n  .ui-pagination[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .ui-pagination__controls[_ngcontent-%COMP%] {\n    justify-content: space-between;\n  }\n  .ui-pagination__select[_ngcontent-%COMP%] {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=pagination.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaginationComponent, [{
    type: Component,
    args: [{ selector: "app-pagination", standalone: true, imports: [CommonModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    @if (totalCount > 0) {
      <div class="ui-pagination">
        <div class="ui-pagination__summary">
          Showing {{ startItem }}\u2013{{ endItem }} of {{ totalCount }}
        </div>

        <div class="ui-pagination__controls">
          <label class="ui-pagination__size">
            <span>Rows</span>
            <select
              class="ui-pagination__select"
              [value]="pageSize"
              (change)="onPageSizeChange($event)"
              aria-label="Rows per page"
            >
              @for (size of pageSizeOptions; track size) {
                <option [value]="size" [selected]="size === pageSize">{{ size }}</option>
              }
            </select>
          </label>

          <div class="ui-pagination__nav">
            <app-button
              variant="secondary"
              size="sm"
              [disabled]="currentPage <= 1"
              (clicked)="goToPage(currentPage - 1)"
            >
              Previous
            </app-button>

            <span class="ui-pagination__page">
              Page {{ currentPage }} of {{ totalPages }}
            </span>

            <app-button
              variant="secondary"
              size="sm"
              [disabled]="currentPage >= totalPages"
              (clicked)="goToPage(currentPage + 1)"
            >
              Next
            </app-button>
          </div>
        </div>
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;28994870f200d5ffc1e010652471f8e5807d2bb0f0e20e6082f0d0e04fa7c5f6;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/pagination/pagination.component.ts */\n.ui-pagination {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  padding: var(--space-3) 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.ui-pagination__summary,\n.ui-pagination__page {\n  font-variant-numeric: tabular-nums;\n}\n.ui-pagination__controls {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n}\n.ui-pagination__size {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-weight: 400;\n  color: var(--color-muted);\n}\n.ui-pagination__select {\n  min-height: 30px;\n  padding: 2px var(--space-2);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-variant-numeric: tabular-nums;\n}\n.ui-pagination__nav {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n@media (max-width: 767px) {\n  .ui-pagination {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .ui-pagination__controls {\n    justify-content: space-between;\n  }\n  .ui-pagination__select {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=pagination.component.css.map */\n"] }]
  }], null, { totalCount: [{
    type: Input
  }], total: [{
    type: Input
  }], pageSize: [{
    type: Input
  }], currentPage: [{
    type: Input
  }], page: [{
    type: Input
  }], pageSizeOptions: [{
    type: Input
  }], pageChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaginationComponent, { className: "PaginationComponent", filePath: "src/app/shared/ui/pagination/pagination.component.ts", lineNumber: 130 });
})();

// src/app/services/common/export.service.ts
var ExportService = class _ExportService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/export`;
  }
  exportExcel(descriptor, filename) {
    return this.http.post(`${this.apiBase}/excel`, descriptor, { responseType: "blob" }).pipe(tap((blob) => {
      this.downloadBlob(blob, this.buildFilename(filename ?? descriptor.title, "xlsx"));
    }));
  }
  exportPdf(descriptor, filename) {
    return this.http.post(`${this.apiBase}/pdf`, descriptor, { responseType: "blob" }).pipe(tap((blob) => {
      this.downloadBlob(blob, this.buildFilename(filename ?? descriptor.title, "pdf"));
    }));
  }
  downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  buildFilename(base, ext) {
    const slug = (base || "report").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const dateStamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    return `${slug || "report"}-${dateStamp}.${ext}`;
  }
  static {
    this.\u0275fac = function ExportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExportService, factory: _ExportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/shared/ui/report-page/report-page.component.ts
var _c06 = [[["", "reportFilters", ""]], [["", "reportExtra", ""]]];
var _c12 = ["[reportFilters]", "[reportExtra]"];
var _forTrack06 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.label;
function ReportPageComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function ReportPageComponent_For_13_Template_button_click_0_listener() {
      const preset_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectPreset(preset_r2.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("report-preset-btn--active", ctx_r2.activePreset() === preset_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", preset_r2.label, " ");
  }
}
function ReportPageComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "app-input", 17);
    \u0275\u0275listener("valueChange", function ReportPageComponent_Conditional_20_Template_app_input_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSearchChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", ctx_r2.searchPlaceholder)("value", ctx_r2.searchText());
  }
}
function ReportPageComponent_Conditional_21_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5.sublabel);
  }
}
function ReportPageComponent_Conditional_21_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ReportPageComponent_Conditional_21_For_2_Conditional_5_Template, 2, 1, "span", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.label);
    \u0275\u0275advance();
    \u0275\u0275classProp("report-total-item__value--positive", item_r5.tone === "positive")("report-total-item__value--warning", item_r5.tone === "warning")("report-total-item__value--danger", item_r5.tone === "danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r5.value, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.sublabel ? 5 : -1);
  }
}
function ReportPageComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 12);
    \u0275\u0275repeaterCreate(1, ReportPageComponent_Conditional_21_For_2_Template, 6, 9, "div", 18, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.totals);
  }
}
function ReportPageComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-pagination", 22);
    \u0275\u0275listener("pageChange", function ReportPageComponent_Conditional_25_Template_app_pagination_pageChange_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPageChange($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("totalCount", ctx_r2.pagination.totalCount)("currentPage", ctx_r2.pagination.page)("pageSize", ctx_r2.pagination.pageSize);
  }
}
var DATE_PRESETS = [
  { id: "today", label: "Today" },
  { id: "this_week", label: "This week" },
  { id: "this_month", label: "This month" },
  { id: "last_month", label: "Last month" },
  { id: "this_year", label: "This year" },
  { id: "custom", label: "Custom" }
];
function toLocalYmd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function getPresetDateRange(preset) {
  const now = /* @__PURE__ */ new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  switch (preset) {
    case "today": {
      const ymd = toLocalYmd(today);
      return { from: ymd, to: ymd };
    }
    case "this_week": {
      const day = today.getDay();
      const diffToMonday = day === 0 ? 6 : day - 1;
      const start = new Date(today);
      start.setDate(today.getDate() - diffToMonday);
      return { from: toLocalYmd(start), to: toLocalYmd(today) };
    }
    case "this_month": {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: toLocalYmd(start), to: toLocalYmd(today) };
    }
    case "last_month": {
      const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const end = new Date(today.getFullYear(), today.getMonth(), 0);
      return { from: toLocalYmd(start), to: toLocalYmd(end) };
    }
    case "this_year": {
      const start = new Date(today.getFullYear(), 0, 1);
      return { from: toLocalYmd(start), to: toLocalYmd(today) };
    }
    case "custom":
    default:
      return { from: "", to: "" };
  }
}
var ReportPageComponent = class _ReportPageComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.exportService = inject(ExportService);
    this.uiService = inject(UiService);
    this.searchInput$ = new Subject();
    this.ExcelIcon = FileSpreadsheet;
    this.PdfIcon = FileText;
    this.presets = DATE_PRESETS;
    this.title = "";
    this.subtitle = "";
    this.defaultPreset = "this_month";
    this.showSearch = true;
    this.searchPlaceholder = "Search...";
    this.totals = [];
    this.columns = [];
    this.rows = [];
    this.loading = false;
    this.sortActive = "";
    this.sortDirection = "";
    this.clickable = false;
    this.emptyTitle = "No data found";
    this.emptyMessage = "No records match the selected date range or filters.";
    this.trackByKey = "_id";
    this.pagination = null;
    this.exportDescriptor = null;
    this.exportFilename = "";
    this.emitInitialQuery = true;
    this.queryChange = new EventEmitter();
    this.rowClick = new EventEmitter();
    this.activePreset = signal("this_month", ...ngDevMode ? [{ debugName: "activePreset" }] : (
      /* istanbul ignore next */
      []
    ));
    this.fromDate = signal("", ...ngDevMode ? [{ debugName: "fromDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.toDate = signal("", ...ngDevMode ? [{ debugName: "toDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.searchText = signal("", ...ngDevMode ? [{ debugName: "searchText" }] : (
      /* istanbul ignore next */
      []
    ));
    this.page = signal(1, ...ngDevMode ? [{ debugName: "page" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageSize = signal(50, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportingFormat = signal(null, ...ngDevMode ? [{ debugName: "exportingFormat" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const initialPreset = this.defaultPreset;
    const range = getPresetDateRange(initialPreset);
    this.activePreset.set(initialPreset);
    this.fromDate.set(range.from);
    this.toDate.set(range.to);
    this.searchInput$.pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef)).subscribe((term) => {
      this.searchText.set(term);
      this.page.set(1);
      this.emitQuery();
    });
    if (this.emitInitialQuery) {
      this.emitQuery();
    }
  }
  selectPreset(preset) {
    this.activePreset.set(preset);
    if (preset !== "custom") {
      const range = getPresetDateRange(preset);
      this.fromDate.set(range.from);
      this.toDate.set(range.to);
      this.page.set(1);
      this.emitQuery();
    }
  }
  onFromDateChange(value) {
    this.fromDate.set(value);
    this.activePreset.set("custom");
    this.page.set(1);
    this.emitQuery();
  }
  onToDateChange(value) {
    this.toDate.set(value);
    this.activePreset.set("custom");
    this.page.set(1);
    this.emitQuery();
  }
  onSearchChange(value) {
    this.searchInput$.next(value);
  }
  onSortChange(event) {
    this.sortActive = event.active;
    this.sortDirection = event.direction;
    this.page.set(1);
    this.emitQuery();
  }
  onPageChange(event) {
    this.page.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.emitQuery();
  }
  onRowClick(row) {
    this.rowClick.emit(row);
  }
  exportReport(format) {
    if (!this.exportDescriptor || this.exportingFormat()) {
      return;
    }
    this.exportingFormat.set(format);
    const req$ = format === "excel" ? this.exportService.exportExcel(this.exportDescriptor, this.exportFilename || this.title) : this.exportService.exportPdf(this.exportDescriptor, this.exportFilename || this.title);
    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.exportingFormat.set(null);
      },
      error: (err) => {
        this.exportingFormat.set(null);
        this.uiService.error(err?.error?.message ?? `Failed to export ${format.toUpperCase()}`);
      }
    });
  }
  get currentQuery() {
    return {
      from: this.fromDate(),
      to: this.toDate(),
      search: this.searchText().trim(),
      sortBy: this.sortActive,
      sortOrder: this.sortDirection,
      page: this.page(),
      pageSize: this.pageSize(),
      preset: this.activePreset()
    };
  }
  emitQuery() {
    this.queryChange.emit(this.currentQuery);
  }
  static {
    this.\u0275fac = function ReportPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportPageComponent, selectors: [["app-report-page"]], inputs: { title: "title", subtitle: "subtitle", defaultPreset: "defaultPreset", showSearch: "showSearch", searchPlaceholder: "searchPlaceholder", totals: "totals", columns: "columns", rows: "rows", loading: "loading", sortActive: "sortActive", sortDirection: "sortDirection", clickable: "clickable", emptyTitle: "emptyTitle", emptyMessage: "emptyMessage", trackByKey: "trackByKey", pagination: "pagination", exportDescriptor: "exportDescriptor", exportFilename: "exportFilename", emitInitialQuery: "emitInitialQuery" }, outputs: { queryChange: "queryChange", rowClick: "rowClick" }, ngContentSelectors: _c12, decls: 26, vars: 24, consts: [[1, "report-page"], [3, "title", "subtitle"], ["variant", "secondary", "size", "sm", 3, "clicked", "disabled", "loading"], ["aria-hidden", "true", 3, "img", "size"], ["aria-label", "Report filters", 1, "report-filters"], ["role", "group", "aria-label", "Date range presets", 1, "report-presets"], ["type", "button", 1, "report-preset-btn", 3, "report-preset-btn--active"], [1, "report-filter-fields"], [1, "report-filter-field", "report-filter-field--date"], ["label", "From", 3, "valueChange", "value"], ["label", "To", 3, "valueChange", "value"], [1, "report-filter-field", "report-filter-field--search"], ["aria-label", "Report totals", 1, "report-totals"], [1, "report-table"], [3, "sortChange", "rowClick", "columns", "rows", "loading", "sortActive", "sortDirection", "clickable", "emptyTitle", "emptyMessage", "trackByKey"], [3, "totalCount", "currentPage", "pageSize"], ["type", "button", 1, "report-preset-btn", 3, "click"], ["label", "Search", "type", "search", 3, "valueChange", "placeholder", "value"], [1, "report-total-item"], [1, "report-total-item__label"], [1, "report-total-item__value"], [1, "report-total-item__sublabel"], [3, "pageChange", "totalCount", "currentPage", "pageSize"]], template: function ReportPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c06);
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function ReportPageComponent_Template_app_button_clicked_2_listener() {
          return ctx.exportReport("excel");
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Excel");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-button", 2);
        \u0275\u0275listener("clicked", function ReportPageComponent_Template_app_button_clicked_6_listener() {
          return ctx.exportReport("pdf");
        });
        \u0275\u0275element(7, "lucide-icon", 3);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "PDF");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "section", 4)(11, "div", 5);
        \u0275\u0275repeaterCreate(12, ReportPageComponent_For_13_Template, 2, 3, "button", 6, _forTrack06);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 7)(15, "div", 8)(16, "app-date-input", 9);
        \u0275\u0275listener("valueChange", function ReportPageComponent_Template_app_date_input_valueChange_16_listener($event) {
          return ctx.onFromDateChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 8)(18, "app-date-input", 10);
        \u0275\u0275listener("valueChange", function ReportPageComponent_Template_app_date_input_valueChange_18_listener($event) {
          return ctx.onToDateChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275projection(19);
        \u0275\u0275conditionalCreate(20, ReportPageComponent_Conditional_20_Template, 2, 2, "div", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(21, ReportPageComponent_Conditional_21_Template, 3, 0, "section", 12);
        \u0275\u0275projection(22, 1);
        \u0275\u0275elementStart(23, "section", 13)(24, "app-data-table", 14);
        \u0275\u0275listener("sortChange", function ReportPageComponent_Template_app_data_table_sortChange_24_listener($event) {
          return ctx.onSortChange($event);
        })("rowClick", function ReportPageComponent_Template_app_data_table_rowClick_24_listener($event) {
          return ctx.onRowClick($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(25, ReportPageComponent_Conditional_25_Template, 1, 3, "app-pagination", 15);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.title)("subtitle", ctx.subtitle);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading || !ctx.exportDescriptor || ctx.exportingFormat() === "pdf")("loading", ctx.exportingFormat() === "excel");
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.ExcelIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading || !ctx.exportDescriptor || ctx.exportingFormat() === "excel")("loading", ctx.exportingFormat() === "pdf");
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PdfIcon)("size", 15);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.presets);
        \u0275\u0275advance(4);
        \u0275\u0275property("value", ctx.fromDate());
        \u0275\u0275advance(2);
        \u0275\u0275property("value", ctx.toDate());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showSearch ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.totals.length > 0 ? 21 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows)("loading", ctx.loading)("sortActive", ctx.sortActive)("sortDirection", ctx.sortDirection)("clickable", ctx.clickable)("emptyTitle", ctx.emptyTitle)("emptyMessage", ctx.emptyMessage)("trackByKey", ctx.trackByKey);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.pagination && ctx.pagination.totalCount > 0 ? 25 : -1);
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      InputComponent,
      DataTableComponent,
      PaginationComponent
    ], styles: ["\n.report-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.report-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.report-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.report-preset-btn[_ngcontent-%COMP%] {\n  min-height: 30px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition:\n    background-color 0.12s ease,\n    border-color 0.12s ease,\n    color 0.12s ease;\n}\n.report-preset-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.report-preset-btn--active[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n  border-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.report-preset-btn--active[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-accent-hover);\n  border-color: var(--color-accent-hover);\n}\n.report-filter-fields[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n}\n.report-filter-field--date[_ngcontent-%COMP%] {\n  width: 155px;\n  flex: 0 0 auto;\n}\n.report-filter-field--search[_ngcontent-%COMP%] {\n  flex: 1 1 220px;\n  min-width: 180px;\n}\n.report-totals[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.report-total-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.report-total-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.3;\n}\n.report-total-item__value[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.25;\n}\n.report-total-item__value--positive[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.report-total-item__value--warning[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n}\n.report-total-item__value--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.report-total-item__sublabel[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.report-table[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n@media (max-width: 767px) {\n  .report-filters[_ngcontent-%COMP%] {\n    padding: var(--space-3);\n  }\n  .report-preset-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n  }\n  .report-filter-field--date[_ngcontent-%COMP%], \n   .report-filter-field--search[_ngcontent-%COMP%] {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n  .report-totals[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    padding: var(--space-3);\n  }\n}\n/*# sourceMappingURL=report-page.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportPageComponent, [{
    type: Component,
    args: [{ selector: "app-report-page", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      InputComponent,
      DataTableComponent,
      PaginationComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="report-page">
  <app-page-header [title]="title" [subtitle]="subtitle">
    <app-button
      variant="secondary"
      size="sm"
      [disabled]="loading || !exportDescriptor || exportingFormat() === 'pdf'"
      [loading]="exportingFormat() === 'excel'"
      (clicked)="exportReport('excel')"
    >
      <lucide-icon [img]="ExcelIcon" [size]="15" aria-hidden="true" />
      <span>Excel</span>
    </app-button>

    <app-button
      variant="secondary"
      size="sm"
      [disabled]="loading || !exportDescriptor || exportingFormat() === 'excel'"
      [loading]="exportingFormat() === 'pdf'"
      (clicked)="exportReport('pdf')"
    >
      <lucide-icon [img]="PdfIcon" [size]="15" aria-hidden="true" />
      <span>PDF</span>
    </app-button>
  </app-page-header>

  <section class="report-filters" aria-label="Report filters">
    <div class="report-presets" role="group" aria-label="Date range presets">
      @for (preset of presets; track preset.id) {
        <button
          type="button"
          class="report-preset-btn"
          [class.report-preset-btn--active]="activePreset() === preset.id"
          (click)="selectPreset(preset.id)"
        >
          {{ preset.label }}
        </button>
      }
    </div>

    <div class="report-filter-fields">
      <div class="report-filter-field report-filter-field--date">
        <app-date-input
          label="From"
          [value]="fromDate()"
          (valueChange)="onFromDateChange($event)"
        />
      </div>

      <div class="report-filter-field report-filter-field--date">
        <app-date-input
          label="To"
          [value]="toDate()"
          (valueChange)="onToDateChange($event)"
        />
      </div>

      <ng-content select="[reportFilters]" />

      @if (showSearch) {
        <div class="report-filter-field report-filter-field--search">
          <app-input
            label="Search"
            type="search"
            [placeholder]="searchPlaceholder"
            [value]="searchText()"
            (valueChange)="onSearchChange($event)"
          />
        </div>
      }
    </div>
  </section>

  @if (totals.length > 0) {
    <section class="report-totals" aria-label="Report totals">
      @for (item of totals; track item.label) {
        <div class="report-total-item">
          <span class="report-total-item__label">{{ item.label }}</span>
          <span
            class="report-total-item__value"
            [class.report-total-item__value--positive]="item.tone === 'positive'"
            [class.report-total-item__value--warning]="item.tone === 'warning'"
            [class.report-total-item__value--danger]="item.tone === 'danger'"
          >
            {{ item.value }}
          </span>
          @if (item.sublabel) {
            <span class="report-total-item__sublabel">{{ item.sublabel }}</span>
          }
        </div>
      }
    </section>
  }

  <ng-content select="[reportExtra]" />

  <section class="report-table">
    <app-data-table
      [columns]="columns"
      [rows]="rows"
      [loading]="loading"
      [sortActive]="sortActive"
      [sortDirection]="sortDirection"
      [clickable]="clickable"
      [emptyTitle]="emptyTitle"
      [emptyMessage]="emptyMessage"
      [trackByKey]="trackByKey"
      (sortChange)="onSortChange($event)"
      (rowClick)="onRowClick($event)"
    />

    @if (pagination && pagination.totalCount > 0) {
      <app-pagination
        [totalCount]="pagination.totalCount"
        [currentPage]="pagination.page"
        [pageSize]="pagination.pageSize"
        (pageChange)="onPageChange($event)"
      />
    }
  </section>
</div>
`, styles: ["/* src/app/shared/ui/report-page/report-page.component.scss */\n.report-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.report-filters {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.report-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.report-preset-btn {\n  min-height: 30px;\n  padding: 0 var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition:\n    background-color 0.12s ease,\n    border-color 0.12s ease,\n    color 0.12s ease;\n}\n.report-preset-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.report-preset-btn--active {\n  background-color: var(--color-accent);\n  border-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.report-preset-btn--active:hover {\n  background-color: var(--color-accent-hover);\n  border-color: var(--color-accent-hover);\n}\n.report-filter-fields {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n}\n.report-filter-field--date {\n  width: 155px;\n  flex: 0 0 auto;\n}\n.report-filter-field--search {\n  flex: 1 1 220px;\n  min-width: 180px;\n}\n.report-totals {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.report-total-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.report-total-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.3;\n}\n.report-total-item__value {\n  font-size: 17px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.25;\n}\n.report-total-item__value--positive {\n  color: var(--color-positive);\n}\n.report-total-item__value--warning {\n  color: var(--color-warning);\n}\n.report-total-item__value--danger {\n  color: var(--color-danger);\n}\n.report-total-item__sublabel {\n  font-size: 11px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.report-table {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n@media (max-width: 767px) {\n  .report-filters {\n    padding: var(--space-3);\n  }\n  .report-preset-btn {\n    min-height: 36px;\n  }\n  .report-filter-field--date,\n  .report-filter-field--search {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n  .report-totals {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    padding: var(--space-3);\n  }\n}\n/*# sourceMappingURL=report-page.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input,
    args: [{ required: true }]
  }], subtitle: [{
    type: Input
  }], defaultPreset: [{
    type: Input
  }], showSearch: [{
    type: Input
  }], searchPlaceholder: [{
    type: Input
  }], totals: [{
    type: Input
  }], columns: [{
    type: Input
  }], rows: [{
    type: Input
  }], loading: [{
    type: Input
  }], sortActive: [{
    type: Input
  }], sortDirection: [{
    type: Input
  }], clickable: [{
    type: Input
  }], emptyTitle: [{
    type: Input
  }], emptyMessage: [{
    type: Input
  }], trackByKey: [{
    type: Input
  }], pagination: [{
    type: Input
  }], exportDescriptor: [{
    type: Input
  }], exportFilename: [{
    type: Input
  }], emitInitialQuery: [{
    type: Input
  }], queryChange: [{
    type: Output
  }], rowClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportPageComponent, { className: "ReportPageComponent", filePath: "src/app/shared/ui/report-page/report-page.component.ts", lineNumber: 130 });
})();

// src/app/shared/ui/tabs/tabs.component.ts
var _forTrack07 = ($index, $item) => $item.id;
function TabsComponent_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tab_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tab_r2.count);
  }
}
function TabsComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 2);
    \u0275\u0275domListener("click", function TabsComponent_For_2_Template_button_click_0_listener() {
      const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectTab(tab_r2));
    });
    \u0275\u0275domElementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, TabsComponent_For_2_Conditional_3_Template, 2, 1, "span", 3);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ui-tabs__item--active", tab_r2.id === ctx_r2.activeTab);
    \u0275\u0275domProperty("disabled", !!tab_r2.disabled);
    \u0275\u0275attribute("aria-selected", tab_r2.id === ctx_r2.activeTab ? "true" : "false");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r2.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(tab_r2.count !== void 0 && tab_r2.count !== null ? 3 : -1);
  }
}
var TabsComponent = class _TabsComponent {
  constructor() {
    this.tabs = [];
    this.activeTab = "";
    this.tabChange = new EventEmitter();
  }
  selectTab(tab) {
    if (tab.disabled || tab.id === this.activeTab) {
      return;
    }
    this.activeTab = tab.id;
    this.tabChange.emit(tab.id);
  }
  static {
    this.\u0275fac = function TabsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TabsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TabsComponent, selectors: [["app-tabs"]], inputs: { tabs: "tabs", activeTab: "activeTab" }, outputs: { tabChange: "tabChange" }, decls: 3, vars: 0, consts: [["role", "tablist", 1, "ui-tabs"], ["type", "button", "role", "tab", 1, "ui-tabs__item", 3, "ui-tabs__item--active", "disabled"], ["type", "button", "role", "tab", 1, "ui-tabs__item", 3, "click", "disabled"], [1, "ui-tabs__count"]], template: function TabsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275repeaterCreate(1, TabsComponent_For_2_Template, 4, 6, "button", 1, _forTrack07);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.tabs);
      }
    }, dependencies: [CommonModule], styles: ["\n.ui-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-1);\n  border-bottom: var(--border-width) solid var(--color-border);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.ui-tabs[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.ui-tabs__item[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 40px;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  background: transparent;\n  color: var(--color-muted);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: color 0.12s ease, border-color 0.12s ease;\n}\n.ui-tabs__item[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: var(--color-ink);\n}\n.ui-tabs__item--active[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  border-bottom-color: var(--color-accent);\n}\n.ui-tabs__item[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.ui-tabs__count[_ngcontent-%COMP%] {\n  padding: 1px 6px;\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-muted);\n}\n.ui-tabs__item--active[_ngcontent-%COMP%]   .ui-tabs__count[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.28);\n  background-color: rgba(31, 95, 91, 0.08);\n}\n@media (max-width: 767px) {\n  .ui-tabs__item[_ngcontent-%COMP%] {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=tabs.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabsComponent, [{
    type: Component,
    args: [{ selector: "app-tabs", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-tabs" role="tablist">
      @for (tab of tabs; track tab.id) {
        <button
          type="button"
          role="tab"
          class="ui-tabs__item"
          [class.ui-tabs__item--active]="tab.id === activeTab"
          [attr.aria-selected]="tab.id === activeTab ? 'true' : 'false'"
          [disabled]="!!tab.disabled"
          (click)="selectTab(tab)"
        >
          <span>{{ tab.label }}</span>
          @if (tab.count !== undefined && tab.count !== null) {
            <span class="ui-tabs__count">{{ tab.count }}</span>
          }
        </button>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;ef76e2bcf3355ad9e522629be21d8e61a222291d70255ef44feb5cd49dbdcebc;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/tabs/tabs.component.ts */\n.ui-tabs {\n  display: flex;\n  align-items: center;\n  gap: var(--space-1);\n  border-bottom: var(--border-width) solid var(--color-border);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.ui-tabs::-webkit-scrollbar {\n  display: none;\n}\n.ui-tabs__item {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 40px;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  background: transparent;\n  color: var(--color-muted);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: color 0.12s ease, border-color 0.12s ease;\n}\n.ui-tabs__item:hover:not(:disabled) {\n  color: var(--color-ink);\n}\n.ui-tabs__item--active {\n  color: var(--color-accent);\n  border-bottom-color: var(--color-accent);\n}\n.ui-tabs__item:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.ui-tabs__count {\n  padding: 1px 6px;\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-muted);\n}\n.ui-tabs__item--active .ui-tabs__count {\n  color: var(--color-accent);\n  border-color: rgba(31, 95, 91, 0.28);\n  background-color: rgba(31, 95, 91, 0.08);\n}\n@media (max-width: 767px) {\n  .ui-tabs__item {\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=tabs.component.css.map */\n"] }]
  }], null, { tabs: [{
    type: Input
  }], activeTab: [{
    type: Input
  }], tabChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TabsComponent, { className: "TabsComponent", filePath: "src/app/shared/ui/tabs/tabs.component.ts", lineNumber: 106 });
})();

export {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  Validators,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate,
  NumberValueAccessor,
  FormGroupName,
  FormArrayName,
  FormControlName,
  FormGroupDirective,
  SelectControlValueAccessor,
  NgSelectOption,
  ɵNgSelectMultipleOption,
  MaxValidator,
  MinValidator,
  RequiredValidator,
  MaxLengthValidator,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  BadgeComponent,
  BarcodeScannerComponent,
  DataTableComponent,
  DateInputComponent,
  FileUploadComponent,
  InputComponent,
  SelectComponent,
  FilterRowComponent,
  PaginationComponent,
  ExportService,
  ReportPageComponent,
  TabsComponent
};
//# sourceMappingURL=chunk-XHAS3GEB.js.map
