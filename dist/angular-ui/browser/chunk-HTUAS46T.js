import {
  ImportService
} from "./chunk-I6S7ZGOK.js";
import "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  Download,
  LucideAngularComponent,
  LucideAngularModule,
  Upload
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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

// src/app/pages/import/import-hub/import-hub.component.ts
var _forTrack0 = ($index, $item) => $item.type;
function ImportHubComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 3)(1, "div", 4)(2, "h2", 5);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 6);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 7);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 8)(9, "app-button", 9);
    \u0275\u0275listener("clicked", function ImportHubComponent_For_4_Template_app_button_clicked_9_listener() {
      const card_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.startImport(card_r2.type));
    });
    \u0275\u0275element(10, "lucide-icon", 10);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Start import");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "app-button", 11);
    \u0275\u0275listener("clicked", function ImportHubComponent_For_4_Template_app_button_clicked_13_listener() {
      const card_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.downloadTemplate(card_r2.type));
    });
    \u0275\u0275element(14, "lucide-icon", 10);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Download template");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const card_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r2.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r2.details);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r2.UploadIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275property("loading", ctx_r2.downloadingType() === card_r2.type)("disabled", ctx_r2.downloadingType() !== null && ctx_r2.downloadingType() !== card_r2.type);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r2.DownloadIcon)("size", 15);
  }
}
var ImportHubComponent = class _ImportHubComponent {
  constructor() {
    this.router = inject(Router);
    this.importService = inject(ImportService);
    this.uiService = inject(UiService);
    this.UploadIcon = Upload;
    this.DownloadIcon = Download;
    this.downloadingType = signal(null, ...ngDevMode ? [{ debugName: "downloadingType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.cards = [
      {
        type: "sales-sheet",
        title: "Sales sheets",
        description: "Import hospital sales workbooks as cases. One hospital per sheet, header in row 6, data from row 7.",
        details: "Skips empty and total rows, highlights doubtful dates for day/month swap, and previews errors before saving."
      },
      {
        type: "opening-balances",
        title: "Opening balances",
        description: "Set starting due or advance balances for hospitals, doctors, technicians, and suppliers.",
        details: "Matches each party by name and type, lets you fix unmatched parties inline, and updates opening balances."
      },
      {
        type: "opening-stock",
        title: "Opening stock",
        description: "Import initial product lots, quantities, unit costs, expiry dates, and warehouse locations.",
        details: "Validates products, variants, warehouses, and duplicate lot numbers before creating stock lots."
      }
    ];
  }
  startImport(type) {
    void this.router.navigate(["/setup/import", type]);
  }
  downloadTemplate(type) {
    if (this.downloadingType()) {
      return;
    }
    this.downloadingType.set(type);
    this.importService.downloadTemplate(type).subscribe({
      next: () => {
        this.downloadingType.set(null);
        this.uiService.success("Template downloaded");
      },
      error: (err) => {
        this.downloadingType.set(null);
        this.uiService.error(err?.error?.message || "Failed to download template");
      }
    });
  }
  static {
    this.\u0275fac = function ImportHubComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ImportHubComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImportHubComponent, selectors: [["app-import-hub"]], decls: 5, vars: 0, consts: [[1, "import-hub"], ["title", "Import existing data", "subtitle", "Upload Excel workbooks (.xlsx) to import sales sheets, opening balances, or opening stock."], [1, "import-hub__grid"], [1, "import-card"], [1, "import-card__body"], [1, "import-card__title"], [1, "import-card__desc"], [1, "import-card__details"], [1, "import-card__actions"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["variant", "secondary", 3, "clicked", "loading", "disabled"]], template: function ImportHubComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-page-header", 1);
        \u0275\u0275elementStart(2, "div", 2);
        \u0275\u0275repeaterCreate(3, ImportHubComponent_For_4_Template, 17, 9, "section", 3, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.cards);
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent
    ], styles: ["\n.import-hub[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.import-hub__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.import-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.import-card__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.import-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.import-card__desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  line-height: 1.5;\n}\n.import-card__details[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.import-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 1023px) {\n  .import-hub__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=import-hub.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImportHubComponent, [{
    type: Component,
    args: [{ selector: "app-import-hub", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="import-hub">\n  <app-page-header\n    title="Import existing data"\n    subtitle="Upload Excel workbooks (.xlsx) to import sales sheets, opening balances, or opening stock."\n  />\n\n  <div class="import-hub__grid">\n    @for (card of cards; track card.type) {\n      <section class="import-card">\n        <div class="import-card__body">\n          <h2 class="import-card__title">{{ card.title }}</h2>\n          <p class="import-card__desc">{{ card.description }}</p>\n          <p class="import-card__details">{{ card.details }}</p>\n        </div>\n\n        <div class="import-card__actions">\n          <app-button variant="primary" (clicked)="startImport(card.type)">\n            <lucide-icon [img]="UploadIcon" [size]="15" />\n            <span>Start import</span>\n          </app-button>\n\n          <app-button\n            variant="secondary"\n            [loading]="downloadingType() === card.type"\n            [disabled]="downloadingType() !== null && downloadingType() !== card.type"\n            (clicked)="downloadTemplate(card.type)"\n          >\n            <lucide-icon [img]="DownloadIcon" [size]="15" />\n            <span>Download template</span>\n          </app-button>\n        </div>\n      </section>\n    }\n  </div>\n</div>\n', styles: ["/* src/app/pages/import/import-hub/import-hub.component.scss */\n.import-hub {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.import-hub__grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.import-card {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.import-card__body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.import-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.import-card__desc {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  line-height: 1.5;\n}\n.import-card__details {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.import-card__actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 1023px) {\n  .import-hub__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=import-hub.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImportHubComponent, { className: "ImportHubComponent", filePath: "src/app/pages/import/import-hub/import-hub.component.ts", lineNumber: 35 });
})();
export {
  ImportHubComponent
};
//# sourceMappingURL=chunk-HTUAS46T.js.map
