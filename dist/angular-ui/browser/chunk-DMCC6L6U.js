import {
  SETTLEMENT_PARTY_TYPE_LABELS,
  SETTLEMENT_TYPE_LABELS,
  SETTLEMENT_TYPE_TABS,
  SettlementService,
  getOpenDocDue,
  getOpenDocId,
  getOpenDocNo,
  getOpenDocPaid,
  getOpenDocTotal,
  getOpenDocType,
  partyTypeForSettlementType
} from "./chunk-ZNE6U2PW.js";
import {
  PAYMENT_METHOD_OPTIONS,
  todayIsoDate
} from "./chunk-JKKEHDHC.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  TechnicianService
} from "./chunk-VTZFBQY4.js";
import {
  DoctorService
} from "./chunk-23AERSVM.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
  DateInputComponent,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputComponent,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NumberValueAccessor,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  TabsComponent,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule,
  Sparkles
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
  DestroyRef,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NNACKLW.js";

// src/app/pages/settlement/settlement-form/settlement-form.component.ts
var _c0 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item.documentId;
function SettlementFormComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 31);
    \u0275\u0275listener("clicked", function SettlementFormComponent_Conditional_25_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.autoAllocateOldestFirst());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Auto-allocate oldest first");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SparklesIcon)("size", 14);
  }
}
function SettlementFormComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Select a ", ctx_r1.partyLabel().toLowerCase(), " to load open documents. ");
  }
}
function SettlementFormComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1, "Loading open documents...");
    \u0275\u0275elementEnd();
  }
}
function SettlementFormComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1, " No open documents with due balance. The full amount will be recorded as an advance. ");
    \u0275\u0275elementEnd();
  }
}
function SettlementFormComponent_Conditional_29_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "dateDmy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 36);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 36);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 36);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 34)(16, "input", 37);
    \u0275\u0275listener("ngModelChange", function SettlementFormComponent_Conditional_29_For_18_Template_input_ngModelChange_16_listener($event) {
      const \u0275$index_97_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRowAllocationChange(\u0275$index_97_r4, $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.documentNo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 8, row_r5.date));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, row_r5.totalAmount));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, row_r5.paidAmount));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 14, row_r5.dueAmount));
    \u0275\u0275advance(3);
    \u0275\u0275property("max", row_r5.dueAmount)("ngModel", row_r5.allocatedAmount)("ngModelOptions", \u0275\u0275pureFunction0(16, _c0));
  }
}
function SettlementFormComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "table", 32)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Document no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 33);
    \u0275\u0275text(9, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 33);
    \u0275\u0275text(11, "Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 33);
    \u0275\u0275text(13, "Due");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 34);
    \u0275\u0275text(15, "Allocate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, SettlementFormComponent_Conditional_29_For_18_Template, 17, 17, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.openDocs());
  }
}
function SettlementFormComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275pipe(3, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Total allocated amount (", \u0275\u0275pipeBind1(2, 2, ctx_r1.totalAllocated()), ") cannot exceed the payment amount (", \u0275\u0275pipeBind1(3, 4, ctx_r1.amountValue()), "). ");
  }
}
var SettlementFormComponent = class _SettlementFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.accountService = inject(AccountService);
    this.hospitalService = inject(HospitalService);
    this.supplierService = inject(SupplierService);
    this.doctorService = inject(DoctorService);
    this.technicianService = inject(TechnicianService);
    this.settlementService = inject(SettlementService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.SparklesIcon = Sparkles;
    this.tabs = SETTLEMENT_TYPE_TABS;
    this.methodOptions = PAYMENT_METHOD_OPTIONS;
    this.selectedType = signal("collect-hospital", ...ngDevMode ? [{ debugName: "selectedType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.partyType = computed(() => partyTypeForSettlementType(this.selectedType()), ...ngDevMode ? [{ debugName: "partyType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.partyLabel = computed(() => SETTLEMENT_PARTY_TYPE_LABELS[this.partyType()], ...ngDevMode ? [{ debugName: "partyLabel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageTitle = computed(() => SETTLEMENT_TYPE_LABELS[this.selectedType()], ...ngDevMode ? [{ debugName: "pageTitle" }] : (
      /* istanbul ignore next */
      []
    ));
    this.partyOptions = signal([], ...ngDevMode ? [{ debugName: "partyOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingParties = signal(false, ...ngDevMode ? [{ debugName: "loadingParties" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingAccounts = signal(false, ...ngDevMode ? [{ debugName: "loadingAccounts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.openDocs = signal([], ...ngDevMode ? [{ debugName: "openDocs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingDocs = signal(false, ...ngDevMode ? [{ debugName: "loadingDocs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.manualAllocation = signal(false, ...ngDevMode ? [{ debugName: "manualAllocation" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.amountValue = signal(0, ...ngDevMode ? [{ debugName: "amountValue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.targetDocumentId = "";
    this.form = this.fb.nonNullable.group({
      party: ["", [Validators.required]],
      account: ["", [Validators.required]],
      method: ["Cash", [Validators.required]],
      date: [todayIsoDate(), [Validators.required]],
      amount: ["", [Validators.required, Validators.min(0.01)]],
      reference: [""],
      note: [""]
    });
    this.totalDue = computed(() => this.openDocs().reduce((sum, r) => sum + r.dueAmount, 0), ...ngDevMode ? [{ debugName: "totalDue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalAllocated = computed(() => this.openDocs().reduce((sum, r) => sum + (Number(r.allocatedAmount) || 0), 0), ...ngDevMode ? [{ debugName: "totalAllocated" }] : (
      /* istanbul ignore next */
      []
    ));
    this.advanceAmount = computed(() => Math.max(0, this.roundMoney(this.amountValue() - this.totalAllocated())), ...ngDevMode ? [{ debugName: "advanceAmount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.allocationExceedsAmount = computed(() => this.totalAllocated() > this.amountValue() + 1e-3, ...ngDevMode ? [{ debugName: "allocationExceedsAmount" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const qp = this.route.snapshot.queryParamMap;
    const rawType = qp.get("type");
    if (rawType && [
      "collect-hospital",
      "pay-supplier",
      "pay-doctor",
      "pay-technician"
    ].includes(rawType)) {
      this.selectedType.set(rawType);
    }
    const partyId = qp.get("partyId") || "";
    this.targetDocumentId = qp.get("documentId") || "";
    this.loadAccounts();
    this.loadParties(this.partyType(), partyId);
    this.form.controls.party.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((id) => {
      this.manualAllocation.set(false);
      if (id) {
        this.loadOpenDocuments(this.partyType(), id);
      } else {
        this.openDocs.set([]);
      }
    });
    this.form.controls.amount.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((val) => {
      const num = Number(val);
      const clean = Number.isFinite(num) && num > 0 ? this.roundMoney(num) : 0;
      this.amountValue.set(clean);
      if (!this.manualAllocation()) {
        this.applyAutoAllocation(clean);
      }
    });
  }
  onTypeChange(tabId) {
    const nextType = tabId;
    if (nextType === this.selectedType())
      return;
    this.selectedType.set(nextType);
    this.targetDocumentId = "";
    this.manualAllocation.set(false);
    this.openDocs.set([]);
    this.form.patchValue({ party: "", amount: "" });
    this.amountValue.set(0);
    this.submitted.set(false);
    this.loadParties(partyTypeForSettlementType(nextType));
  }
  autoAllocateOldestFirst() {
    this.manualAllocation.set(false);
    this.applyAutoAllocation(this.amountValue());
  }
  onRowAllocationChange(index, rawValue) {
    this.manualAllocation.set(true);
    const num = Number(rawValue);
    const rows = [...this.openDocs()];
    const row = rows[index];
    if (!row)
      return;
    const clean = Number.isFinite(num) && num > 0 ? Math.min(row.dueAmount, this.roundMoney(num)) : 0;
    rows[index] = __spreadProps(__spreadValues({}, row), { allocatedAmount: clean });
    this.openDocs.set(rows);
  }
  fieldError(name) {
    const ctrl = this.form.controls[name];
    if (!this.submitted() && !ctrl.touched) {
      return "";
    }
    if (ctrl.hasError("required")) {
      if (name === "party")
        return `Select a ${this.partyLabel().toLowerCase()}.`;
      if (name === "account")
        return "Select an account.";
      if (name === "method")
        return "Select a payment method.";
      if (name === "date")
        return "Date is required.";
      if (name === "amount")
        return "Enter a valid amount.";
    }
    if (ctrl.hasError("min")) {
      return "Amount must be greater than zero.";
    }
    return "";
  }
  submit() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) {
      return;
    }
    if (this.allocationExceedsAmount()) {
      this.uiService.error("Total allocated amount cannot exceed the payment amount.");
      return;
    }
    const raw = this.form.getRawValue();
    const amount = this.roundMoney(Number(raw.amount));
    const allocations = this.openDocs().filter((r) => r.allocatedAmount > 0).map((r) => ({
      documentId: r.documentId,
      documentType: r.documentType,
      documentNo: r.documentNo,
      allocatedAmount: this.roundMoney(r.allocatedAmount)
    }));
    const payload = {
      type: this.selectedType(),
      partyType: this.partyType(),
      party: raw.party,
      account: raw.account,
      method: raw.method,
      date: raw.date,
      amount,
      reference: raw.reference.trim() || void 0,
      note: raw.note.trim() || void 0,
      allocations,
      advanceAmount: this.advanceAmount()
    };
    this.saving.set(true);
    this.settlementService.createSettlement(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success("Settlement recorded.");
          if (res.data?._id) {
            void this.router.navigate([
              "/money/collections-payments",
              res.data._id
            ]);
          } else {
            void this.router.navigate(["/money/collections-payments"]);
          }
        } else {
          this.uiService.error(res.message || "Could not record settlement.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not record settlement.");
      }
    });
  }
  goBack() {
    void this.router.navigate(["/money/collections-payments"]);
  }
  loadAccounts() {
    this.loadingAccounts.set(true);
    this.accountService.getAllAccounts({ isActive: true, pageSize: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingAccounts.set(false);
        const accounts = res.data ?? [];
        this.accountOptions.set(accounts.map((a) => ({
          label: a.name,
          value: a._id
        })));
        if (!this.form.controls.account.value && accounts.length === 1) {
          this.form.controls.account.setValue(accounts[0]._id);
        }
      },
      error: () => {
        this.loadingAccounts.set(false);
      }
    });
  }
  loadParties(partyType, preselectId = "") {
    this.loadingParties.set(true);
    this.partyOptions.set([]);
    const done = (options) => {
      this.loadingParties.set(false);
      this.partyOptions.set(options);
      if (preselectId && options.some((o) => o.value === preselectId)) {
        this.form.controls.party.setValue(preselectId);
      }
    };
    const fail = () => {
      this.loadingParties.set(false);
      this.uiService.error(`Could not load ${partyType} list.`);
    };
    if (partyType === "hospital") {
      this.hospitalService.getAllHospitals({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => done((res.data ?? []).map((h) => ({
          label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
          value: h._id
        }))),
        error: fail
      });
    } else if (partyType === "supplier") {
      this.supplierService.getAllSuppliers({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => done((res.data ?? []).map((s) => ({
          label: s.name,
          value: s._id
        }))),
        error: fail
      });
    } else if (partyType === "doctor") {
      this.doctorService.getAllDoctors({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => done((res.data ?? []).map((d) => ({
          label: d.title ? `${d.name} (${d.title})` : d.name,
          value: d._id
        }))),
        error: fail
      });
    } else {
      this.technicianService.getAllTechnicians({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => done((res.data ?? []).map((t) => ({
          label: t.name,
          value: t._id
        }))),
        error: fail
      });
    }
  }
  loadOpenDocuments(partyType, partyId) {
    this.loadingDocs.set(true);
    this.settlementService.getOpenDocuments(partyType, partyId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingDocs.set(false);
        const rawDocs = res.data ?? [];
        const mapped = rawDocs.map((d) => ({
          documentId: getOpenDocId(d),
          documentType: getOpenDocType(d, partyType),
          documentNo: getOpenDocNo(d),
          date: d.date,
          totalAmount: getOpenDocTotal(d),
          paidAmount: getOpenDocPaid(d),
          dueAmount: getOpenDocDue(d),
          allocatedAmount: 0
        })).filter((r) => r.documentId && r.dueAmount > 0).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        this.openDocs.set(mapped);
        if (this.targetDocumentId) {
          const idx = mapped.findIndex((r) => r.documentId === this.targetDocumentId);
          this.targetDocumentId = "";
          if (idx >= 0 && !this.amountValue()) {
            const targetDue = mapped[idx].dueAmount;
            this.manualAllocation.set(true);
            this.form.controls.amount.setValue(String(targetDue));
            this.amountValue.set(targetDue);
            const updated = mapped.map((r, i) => i === idx ? __spreadProps(__spreadValues({}, r), { allocatedAmount: targetDue }) : r);
            this.openDocs.set(updated);
            return;
          }
        }
        if (this.amountValue() > 0 && !this.manualAllocation()) {
          this.applyAutoAllocation(this.amountValue());
        }
      },
      error: () => {
        this.loadingDocs.set(false);
        this.openDocs.set([]);
        this.uiService.error("Could not load open documents for this party.");
      }
    });
  }
  applyAutoAllocation(amount) {
    let remaining = Math.max(0, amount);
    const updated = this.openDocs().map((row) => {
      if (remaining <= 0) {
        return __spreadProps(__spreadValues({}, row), { allocatedAmount: 0 });
      }
      const alloc = this.roundMoney(Math.min(row.dueAmount, remaining));
      remaining = this.roundMoney(remaining - alloc);
      return __spreadProps(__spreadValues({}, row), { allocatedAmount: alloc });
    });
    this.openDocs.set(updated);
  }
  roundMoney(val) {
    return Math.round((val + Number.EPSILON) * 100) / 100;
  }
  static {
    this.\u0275fac = function SettlementFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettlementFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettlementFormComponent, selectors: [["app-settlement-form"]], decls: 61, vars: 42, consts: [[1, "settlement-form-page"], ["subtitle", "Allocate payment across open documents (oldest first by default, remainder kept as advance)", 3, "title"], ["variant", "ghost", 3, "clicked"], [3, "img", "size"], [1, "surface-card"], [3, "activeTabChange", "tabs", "activeTab"], [1, "settlement-form", 3, "ngSubmit", "formGroup"], [1, "form-grid"], ["formControlName", "party", 3, "label", "placeholder", "options", "required", "error"], ["label", "Account", "formControlName", "account", 3, "placeholder", "options", "required", "error"], ["label", "Method", "placeholder", "Select method", "formControlName", "method", 3, "options", "required", "error"], ["label", "Date", "formControlName", "date", 3, "required", "error"], ["label", "Amount", "type", "number", "placeholder", "0.00", "formControlName", "amount", 3, "required", "error"], ["label", "Reference", "type", "text", "placeholder", "Cheque no, TXN ID (optional)", "formControlName", "reference"], [1, "form-grid__full"], ["label", "Note", "type", "text", "placeholder", "Optional note", "formControlName", "note"], [1, "allocations-section"], [1, "allocations-header"], [1, "allocations-title"], [1, "allocations-subtitle"], ["variant", "secondary", "size", "sm"], [1, "empty-docs"], [1, "table-scroll"], [1, "summary-bar"], [1, "summary-item"], [1, "summary-item__label"], [1, "summary-item__val", "tabular"], ["role", "alert", 1, "alloc-error"], [1, "form-actions"], ["variant", "secondary", 3, "clicked"], ["type", "submit", "variant", "primary", 3, "loading", "disabled"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "alloc-table"], [1, "num"], [1, "num", "alloc-col"], [1, "tabular", "doc-no"], [1, "num", "tabular"], ["type", "number", "min", "0", "step", "0.01", 1, "alloc-input", "tabular", 3, "ngModelChange", "max", "ngModel", "ngModelOptions"]], template: function SettlementFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function SettlementFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(6, "section", 4)(7, "app-tabs", 5);
        \u0275\u0275listener("activeTabChange", function SettlementFormComponent_Template_app_tabs_activeTabChange_7_listener($event) {
          return ctx.onTypeChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "form", 6);
        \u0275\u0275listener("ngSubmit", function SettlementFormComponent_Template_form_ngSubmit_8_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275element(10, "app-select", 8)(11, "app-select", 9)(12, "app-select", 10)(13, "app-date-input", 11)(14, "app-input", 12)(15, "app-input", 13);
        \u0275\u0275elementStart(16, "div", 14);
        \u0275\u0275element(17, "app-input", 15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 16)(19, "div", 17)(20, "div")(21, "h2", 18);
        \u0275\u0275text(22, "Open documents");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 19);
        \u0275\u0275text(24, " Sorted oldest first. Partial payments are allowed; any unallocated amount is kept as advance. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(25, SettlementFormComponent_Conditional_25_Template, 4, 2, "app-button", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(26, SettlementFormComponent_Conditional_26_Template, 2, 1, "div", 21)(27, SettlementFormComponent_Conditional_27_Template, 2, 0, "div", 21)(28, SettlementFormComponent_Conditional_28_Template, 2, 0, "div", 21)(29, SettlementFormComponent_Conditional_29_Template, 19, 0, "div", 22);
        \u0275\u0275elementStart(30, "div", 23)(31, "div", 24)(32, "span", 25);
        \u0275\u0275text(33, "Total open due");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "span", 26);
        \u0275\u0275text(35);
        \u0275\u0275pipe(36, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(37, "div", 24)(38, "span", 25);
        \u0275\u0275text(39, "Payment amount");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "span", 26);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(43, "div", 24)(44, "span", 25);
        \u0275\u0275text(45, "Allocated");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "span", 26);
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "div", 24)(50, "span", 25);
        \u0275\u0275text(51, "Kept as advance");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "span", 26);
        \u0275\u0275text(53);
        \u0275\u0275pipe(54, "taka");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(55, SettlementFormComponent_Conditional_55_Template, 4, 6, "p", 27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "div", 28)(57, "app-button", 29);
        \u0275\u0275listener("clicked", function SettlementFormComponent_Template_app_button_clicked_57_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(58, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "app-button", 30);
        \u0275\u0275text(60);
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.pageTitle());
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(4);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.selectedType());
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(2);
        \u0275\u0275property("label", ctx.partyLabel())("placeholder", ctx.loadingParties() ? "Loading..." : "Select " + ctx.partyLabel().toLowerCase())("options", ctx.partyOptions())("required", true)("error", ctx.fieldError("party"));
        \u0275\u0275advance();
        \u0275\u0275property("placeholder", ctx.loadingAccounts() ? "Loading..." : "Select account")("options", ctx.accountOptions())("required", true)("error", ctx.fieldError("account"));
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.methodOptions)("required", true)("error", ctx.fieldError("method"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.fieldError("date"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.fieldError("amount"));
        \u0275\u0275advance(11);
        \u0275\u0275conditional(ctx.openDocs().length > 0 ? 25 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.form.controls.party.value ? 26 : ctx.loadingDocs() ? 27 : ctx.openDocs().length === 0 ? 28 : 29);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 34, ctx.totalDue()));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 36, ctx.amountValue()));
        \u0275\u0275advance(5);
        \u0275\u0275classProp("text-danger", ctx.allocationExceedsAmount());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(48, 38, ctx.totalAllocated()), " ");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(54, 40, ctx.advanceAmount()));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.allocationExceedsAmount() ? 55 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275property("loading", ctx.saving())("disabled", ctx.saving() || ctx.allocationExceedsAmount());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" Save ", ctx.pageTitle().toLowerCase(), " ");
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      MinValidator,
      MaxValidator,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      TabsComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      DateDmyPipe,
      TakaPipe
    ], styles: ["\n.settlement-form-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.settlement-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-5);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.form-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n@media (max-width: 900px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 600px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.allocations-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.allocations-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.allocations-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.allocations-subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.empty-docs[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  text-align: center;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n.table-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.alloc-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.alloc-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.alloc-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.alloc-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n  white-space: nowrap;\n}\n.alloc-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.doc-no[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.alloc-col[_ngcontent-%COMP%] {\n  width: 150px;\n}\n.alloc-input[_ngcontent-%COMP%] {\n  width: 125px;\n  padding: 6px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  text-align: right;\n}\n.alloc-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-accent) 18%, transparent);\n}\n.summary-bar[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-bg);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n@media (max-width: 720px) {\n  .summary-bar[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.summary-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.summary-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-item__val[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.alloc-error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.tabular[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n/*# sourceMappingURL=settlement-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettlementFormComponent, [{
    type: Component,
    args: [{ selector: "app-settlement-form", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      TabsComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      DateDmyPipe,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="settlement-form-page">
  <app-page-header
    [title]="pageTitle()"
    subtitle="Allocate payment across open documents (oldest first by default, remainder kept as advance)"
  >
    <app-button variant="ghost" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back</span>
    </app-button>
  </app-page-header>

  <section class="surface-card">
    <app-tabs
      [tabs]="tabs"
      [activeTab]="selectedType()"
      (activeTabChange)="onTypeChange($event)"
    />

    <form class="settlement-form" [formGroup]="form" (ngSubmit)="submit()">
      <div class="form-grid">
        <app-select
          [label]="partyLabel()"
          [placeholder]="
            loadingParties()
              ? 'Loading...'
              : 'Select ' + partyLabel().toLowerCase()
          "
          [options]="partyOptions()"
          [required]="true"
          [error]="fieldError('party')"
          formControlName="party"
        />

        <app-select
          label="Account"
          [placeholder]="loadingAccounts() ? 'Loading...' : 'Select account'"
          [options]="accountOptions()"
          [required]="true"
          [error]="fieldError('account')"
          formControlName="account"
        />

        <app-select
          label="Method"
          placeholder="Select method"
          [options]="methodOptions"
          [required]="true"
          [error]="fieldError('method')"
          formControlName="method"
        />

        <app-date-input
          label="Date"
          [required]="true"
          [error]="fieldError('date')"
          formControlName="date"
        />

        <app-input
          label="Amount"
          type="number"
          placeholder="0.00"
          [required]="true"
          [error]="fieldError('amount')"
          formControlName="amount"
        />

        <app-input
          label="Reference"
          type="text"
          placeholder="Cheque no, TXN ID (optional)"
          formControlName="reference"
        />

        <div class="form-grid__full">
          <app-input
            label="Note"
            type="text"
            placeholder="Optional note"
            formControlName="note"
          />
        </div>
      </div>

      <div class="allocations-section">
        <div class="allocations-header">
          <div>
            <h2 class="allocations-title">Open documents</h2>
            <p class="allocations-subtitle">
              Sorted oldest first. Partial payments are allowed; any unallocated
              amount is kept as advance.
            </p>
          </div>
          @if (openDocs().length > 0) {
            <app-button
              variant="secondary"
              size="sm"
              (clicked)="autoAllocateOldestFirst()"
            >
              <lucide-icon [img]="SparklesIcon" [size]="14" />
              <span>Auto-allocate oldest first</span>
            </app-button>
          }
        </div>

        @if (!form.controls.party.value) {
          <div class="empty-docs">
            Select a {{ partyLabel().toLowerCase() }} to load open documents.
          </div>
        } @else if (loadingDocs()) {
          <div class="empty-docs">Loading open documents...</div>
        } @else if (openDocs().length === 0) {
          <div class="empty-docs">
            No open documents with due balance. The full amount will be recorded
            as an advance.
          </div>
        } @else {
          <div class="table-scroll">
            <table class="alloc-table">
              <thead>
                <tr>
                  <th>Document no</th>
                  <th>Date</th>
                  <th class="num">Total</th>
                  <th class="num">Paid</th>
                  <th class="num">Due</th>
                  <th class="num alloc-col">Allocate</th>
                </tr>
              </thead>
              <tbody>
                @for (row of openDocs(); track row.documentId; let i = $index) {
                  <tr>
                    <td class="tabular doc-no">{{ row.documentNo }}</td>
                    <td>{{ row.date | dateDmy }}</td>
                    <td class="num tabular">{{ row.totalAmount | taka }}</td>
                    <td class="num tabular">{{ row.paidAmount | taka }}</td>
                    <td class="num tabular">{{ row.dueAmount | taka }}</td>
                    <td class="num alloc-col">
                      <input
                        type="number"
                        class="alloc-input tabular"
                        min="0"
                        [max]="row.dueAmount"
                        step="0.01"
                        [ngModel]="row.allocatedAmount"
                        [ngModelOptions]="{ standalone: true }"
                        (ngModelChange)="onRowAllocationChange(i, $event)"
                      />
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        <div class="summary-bar">
          <div class="summary-item">
            <span class="summary-item__label">Total open due</span>
            <span class="summary-item__val tabular">{{ totalDue() | taka }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-item__label">Payment amount</span>
            <span class="summary-item__val tabular">{{ amountValue() | taka }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-item__label">Allocated</span>
            <span
              class="summary-item__val tabular"
              [class.text-danger]="allocationExceedsAmount()"
            >
              {{ totalAllocated() | taka }}
            </span>
          </div>
          <div class="summary-item">
            <span class="summary-item__label">Kept as advance</span>
            <span class="summary-item__val tabular">{{
              advanceAmount() | taka
            }}</span>
          </div>
        </div>

        @if (allocationExceedsAmount()) {
          <p class="alloc-error" role="alert">
            Total allocated amount ({{ totalAllocated() | taka }}) cannot exceed
            the payment amount ({{ amountValue() | taka }}).
          </p>
        }
      </div>

      <div class="form-actions">
        <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>
        <app-button
          type="submit"
          variant="primary"
          [loading]="saving()"
          [disabled]="saving() || allocationExceedsAmount()"
        >
          Save {{ pageTitle().toLowerCase() }}
        </app-button>
      </div>
    </form>
  </section>
</div>
`, styles: ["/* src/app/pages/settlement/settlement-form/settlement-form.component.scss */\n.settlement-form-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.surface-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.settlement-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-5);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.form-grid__full {\n  grid-column: 1/-1;\n}\n@media (max-width: 900px) {\n  .form-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 600px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.allocations-section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-4);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.allocations-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.allocations-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.allocations-subtitle {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.empty-docs {\n  padding: var(--space-4);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  text-align: center;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n.table-scroll {\n  overflow-x: auto;\n}\n.alloc-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.alloc-table th,\n.alloc-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n}\n.alloc-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n  white-space: nowrap;\n}\n.alloc-table .num {\n  text-align: right;\n}\n.doc-no {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.alloc-col {\n  width: 150px;\n}\n.alloc-input {\n  width: 125px;\n  padding: 6px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  text-align: right;\n}\n.alloc-input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-accent) 18%, transparent);\n}\n.summary-bar {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-bg);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n@media (max-width: 720px) {\n  .summary-bar {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.summary-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.summary-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-item__val {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.alloc-error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.text-danger {\n  color: var(--color-danger);\n}\n.tabular {\n  font-variant-numeric: tabular-nums;\n}\n.form-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n/*# sourceMappingURL=settlement-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettlementFormComponent, { className: "SettlementFormComponent", filePath: "src/app/pages/settlement/settlement-form/settlement-form.component.ts", lineNumber: 108 });
})();
export {
  SettlementFormComponent
};
//# sourceMappingURL=chunk-DMCC6L6U.js.map
