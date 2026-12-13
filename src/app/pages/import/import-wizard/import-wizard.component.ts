import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  LucideAngularModule,
  Trash2,
  Upload,
} from 'lucide-angular';
import { DoctorItem } from '../../../interfaces/common/doctor.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import {
  ConfirmOpeningBalancesPayload,
  ConfirmOpeningBalancesResult,
  ConfirmOpeningStockPayload,
  ConfirmOpeningStockResult,
  ConfirmSalesSheetPayload,
  ConfirmSalesSheetResult,
  ImportOpeningBalanceRow,
  ImportOpeningStockRow,
  ImportRowStatus,
  ImportSalesCase,
  ImportSalesSheetGroup,
  ImportSkippedRow,
  ImportType,
  OpeningBalancePartyType,
} from '../../../interfaces/common/import.interface';
import { ProductItem } from '../../../interfaces/common/product.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { TechnicianItem } from '../../../interfaces/common/technician.interface';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { ImportService } from '../../../services/common/import.service';
import { ProductService } from '../../../services/common/product.service';
import { SetupService } from '../../../services/common/setup.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { TechnicianService } from '../../../services/common/technician.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type WizardStep = 'upload' | 'preview' | 'summary';
type StatusFilter = 'all' | 'error' | 'warning' | 'valid';

const VALID_IMPORT_TYPES: ImportType[] = [
  'sales-sheet',
  'opening-balances',
  'opening-stock',
];

const IMPORT_TITLES: Record<ImportType, { title: string; subtitle: string }> = {
  'sales-sheet': {
    title: 'Import sales sheets',
    subtitle:
      'Upload a hospital sales workbook (.xlsx), review doubtful dates and errors, then confirm.',
  },
  'opening-balances': {
    title: 'Import opening balances',
    subtitle:
      'Upload party opening balances (.xlsx), match any missing parties, and confirm.',
  },
  'opening-stock': {
    title: 'Import opening stock',
    subtitle:
      'Upload initial stock lots (.xlsx), verify products and warehouses, and confirm.',
  },
};

@Component({
  selector: 'app-import-wizard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    TabsComponent,
    InputComponent,
    DateInputComponent,
  ],
  templateUrl: './import-wizard.component.html',
  styleUrl: './import-wizard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportWizardComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly importService = inject(ImportService);
  private readonly hospitalService = inject(HospitalService);
  private readonly doctorService = inject(DoctorService);
  private readonly technicianService = inject(TechnicianService);
  private readonly supplierService = inject(SupplierService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly UploadIcon = Upload;
  readonly DownloadIcon = Download;
  readonly FileIcon = FileSpreadsheet;
  readonly SwapIcon = ArrowLeftRight;
  readonly TrashIcon = Trash2;
  readonly CheckIcon = CheckCircle2;

  readonly importType = signal<ImportType>('sales-sheet');
  readonly step = signal<WizardStep>('upload');
  readonly statusFilter = signal<StatusFilter>('all');

  // Upload state
  readonly selectedFile = signal<File | null>(null);
  readonly dragOver = signal(false);
  readonly statementMonth = signal('');
  readonly uploadError = signal('');
  readonly previewLoading = signal(false);
  readonly downloadingTemplate = signal(false);

  // Lookup data for inline fixes
  readonly hospitals = signal<HospitalItem[]>([]);
  readonly doctors = signal<DoctorItem[]>([]);
  readonly technicians = signal<TechnicianItem[]>([]);
  readonly suppliers = signal<SupplierItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);

  // Preview state
  readonly salesSheets = signal<ImportSalesSheetGroup[]>([]);
  readonly activeSheetIndex = signal(0);
  readonly openingBalanceRows = signal<ImportOpeningBalanceRow[]>([]);
  readonly openingStockRows = signal<ImportOpeningStockRow[]>([]);
  readonly openingStockDate = signal('');
  readonly openingStockNote = signal('');
  readonly manuallySkippedRows = signal<ImportSkippedRow[]>([]);

  // Confirm & summary state
  readonly submitting = signal(false);
  readonly salesSummary = signal<ConfirmSalesSheetResult | null>(null);
  readonly balancesSummary = signal<ConfirmOpeningBalancesResult | null>(null);
  readonly stockSummary = signal<ConfirmOpeningStockResult | null>(null);

  readonly pageMeta = computed(() => IMPORT_TITLES[this.importType()]);

  readonly counts = computed(() => {
    const type = this.importType();
    let total = 0;
    let valid = 0;
    let warning = 0;
    let error = 0;

    if (type === 'sales-sheet') {
      for (const sheet of this.salesSheets()) {
        for (const c of sheet.cases) {
          total += 1;
          if (c.status === 'error') error += 1;
          else if (c.status === 'warning') warning += 1;
          else valid += 1;
        }
      }
    } else if (type === 'opening-balances') {
      for (const r of this.openingBalanceRows()) {
        total += 1;
        if (r.status === 'error') error += 1;
        else if (r.status === 'warning') warning += 1;
        else valid += 1;
      }
    } else {
      for (const r of this.openingStockRows()) {
        total += 1;
        if (r.status === 'error') error += 1;
        else if (r.status === 'warning') warning += 1;
        else valid += 1;
      }
    }

    return { total, valid, warning, error };
  });

  readonly hasErrors = computed(() => this.counts().error > 0);
  readonly totalActiveRows = computed(() => this.counts().total);

  readonly filterTabs = computed<TabItem[]>(() => {
    const c = this.counts();
    return [
      { id: 'all', label: 'All', count: c.total },
      { id: 'error', label: 'Errors', count: c.error },
      { id: 'warning', label: 'Warnings', count: c.warning },
      { id: 'valid', label: 'OK', count: c.valid },
    ];
  });

  readonly sheetTabs = computed<TabItem[]>(() =>
    this.salesSheets().map((sheet, idx) => ({
      id: String(idx),
      label: sheet.sheetName,
      count: sheet.cases.length,
    })),
  );

  readonly activeSalesSheet = computed<ImportSalesSheetGroup | null>(() => {
    const sheets = this.salesSheets();
    const idx = this.activeSheetIndex();
    return sheets[idx] ?? sheets[0] ?? null;
  });

  readonly filteredSalesCases = computed(() => {
    const sheet = this.activeSalesSheet();
    if (!sheet) return [];
    const filter = this.statusFilter();
    return sheet.cases
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => filter === 'all' || item.status === filter);
  });

  readonly filteredBalanceRows = computed(() => {
    const filter = this.statusFilter();
    return this.openingBalanceRows()
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => filter === 'all' || item.status === filter);
  });

  readonly filteredStockRows = computed(() => {
    const filter = this.statusFilter();
    return this.openingStockRows()
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => filter === 'all' || item.status === filter);
  });

  readonly allSkippedRows = computed<ImportSkippedRow[]>(() => {
    const list: ImportSkippedRow[] = [];
    if (this.importType() === 'sales-sheet') {
      for (const sheet of this.salesSheets()) {
        for (const s of sheet.skippedRows ?? []) {
          list.push({
            sheetName: sheet.sheetName,
            rowNumber: s.rowNumber,
            reason: s.reason,
          });
        }
      }
    }
    list.push(...this.manuallySkippedRows());
    return list;
  });

  ngOnInit(): void {
    const rawType = this.route.snapshot.paramMap.get('type') as ImportType | null;
    if (!rawType || !VALID_IMPORT_TYPES.includes(rawType)) {
      void this.router.navigate(['/setup/import']);
      return;
    }
    this.importType.set(rawType);
    this.loadLookupData(rawType);
  }

  private loadLookupData(type: ImportType): void {
    if (type === 'sales-sheet') {
      this.hospitalService.getAllHospitals({}).subscribe({
        next: (res) => this.hospitals.set(res.data ?? []),
      });
      this.doctorService.getAllDoctors({}).subscribe({
        next: (res) => this.doctors.set(res.data ?? []),
      });
    } else if (type === 'opening-balances') {
      this.hospitalService.getAllHospitals({}).subscribe({
        next: (res) => this.hospitals.set(res.data ?? []),
      });
      this.doctorService.getAllDoctors({}).subscribe({
        next: (res) => this.doctors.set(res.data ?? []),
      });
      this.technicianService.getAllTechnicians({}).subscribe({
        next: (res) => this.technicians.set(res.data ?? []),
      });
      this.supplierService.getAllSuppliers({}).subscribe({
        next: (res) => this.suppliers.set(res.data ?? []),
      });
    } else {
      this.productService.getAllProducts({}).subscribe({
        next: (res) => this.products.set(res.data ?? []),
      });
      this.setupService.getWarehouses({}).subscribe({
        next: (res) => this.warehouses.set(res.data ?? []),
      });
    }
  }

  backToHub(): void {
    void this.router.navigate(['/setup/import']);
  }

  goToRelatedList(): void {
    const type = this.importType();
    if (type === 'sales-sheet') {
      void this.router.navigate(['/sales/cases']);
    } else if (type === 'opening-stock') {
      void this.router.navigate(['/stock/lots']);
    } else {
      void this.router.navigate(['/setup/import']);
    }
  }

  downloadTemplate(): void {
    if (this.downloadingTemplate()) return;
    this.downloadingTemplate.set(true);
    this.importService.downloadTemplate(this.importType()).subscribe({
      next: () => {
        this.downloadingTemplate.set(false);
        this.uiService.success('Template downloaded');
      },
      error: (err) => {
        this.downloadingTemplate.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to download template',
        );
      },
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.assignFile(file);
    input.value = '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0] ?? null;
    this.assignFile(file);
  }

  private assignFile(file: File | null): void {
    this.uploadError.set('');
    if (!file) {
      this.selectedFile.set(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.xlsx') && !lower.endsWith('.xls')) {
      this.selectedFile.set(null);
      this.uploadError.set('Please select an Excel file (.xlsx or .xls).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      this.selectedFile.set(null);
      this.uploadError.set('File is larger than the 10 MB limit.');
      return;
    }
    this.selectedFile.set(file);
  }

  runPreview(): void {
    const file = this.selectedFile();
    if (!file || this.previewLoading()) return;

    this.previewLoading.set(true);
    this.uploadError.set('');
    this.manuallySkippedRows.set([]);
    this.statusFilter.set('all');

    const type = this.importType();
    if (type === 'sales-sheet') {
      const month = this.statementMonth().trim() || undefined;
      this.importService.previewSalesSheet(file, month).subscribe({
        next: (res) => {
          this.previewLoading.set(false);
          this.salesSheets.set(res.data?.sheets ?? []);
          this.activeSheetIndex.set(0);
          this.step.set('preview');
        },
        error: (err) => {
          this.previewLoading.set(false);
          this.uploadError.set(
            err?.error?.message || 'Failed to parse sales sheet workbook.',
          );
        },
      });
    } else if (type === 'opening-balances') {
      this.importService.previewOpeningBalances(file).subscribe({
        next: (res) => {
          this.previewLoading.set(false);
          this.openingBalanceRows.set(res.data?.rows ?? []);
          this.step.set('preview');
        },
        error: (err) => {
          this.previewLoading.set(false);
          this.uploadError.set(
            err?.error?.message || 'Failed to parse opening balances workbook.',
          );
        },
      });
    } else {
      this.importService.previewOpeningStock(file).subscribe({
        next: (res) => {
          this.previewLoading.set(false);
          this.openingStockRows.set(res.data?.rows ?? []);
          this.step.set('preview');
        },
        error: (err) => {
          this.previewLoading.set(false);
          this.uploadError.set(
            err?.error?.message || 'Failed to parse opening stock workbook.',
          );
        },
      });
    }
  }

  resetToUpload(): void {
    this.step.set('upload');
    this.selectedFile.set(null);
    this.uploadError.set('');
    this.salesSheets.set([]);
    this.openingBalanceRows.set([]);
    this.openingStockRows.set([]);
    this.manuallySkippedRows.set([]);
    this.salesSummary.set(null);
    this.balancesSummary.set(null);
    this.stockSummary.set(null);
  }

  statusTone(status: ImportRowStatus): BadgeTone {
    if (status === 'error') return 'danger';
    if (status === 'warning') return 'warning';
    return 'positive';
  }

  statusLabel(status: ImportRowStatus): string {
    if (status === 'error') return 'Error';
    if (status === 'warning') return 'Warning';
    return 'OK';
  }

  formatDateInput(iso: string | null | undefined): string {
    if (!iso) return '';
    return iso.slice(0, 10);
  }

  formatDateDisplay(iso: string | null | undefined): string {
    if (!iso) return '';
    const part = iso.slice(0, 10);
    const [y, m, d] = part.split('-');
    if (!y || !m || !d) return part;
    return `${d}-${m}-${y}`;
  }

  onSelectSheetTab(tabId: string): void {
    const idx = Number(tabId);
    if (Number.isInteger(idx) && idx >= 0) {
      this.activeSheetIndex.set(idx);
    }
  }

  // --- Sales Sheet inline fixes ---

  onSheetHospitalChange(hospitalId: string): void {
    const sheets = [...this.salesSheets()];
    const idx = this.activeSheetIndex();
    const sheet = sheets[idx];
    if (!sheet) return;

    sheets[idx] = {
      ...sheet,
      hospitalId: hospitalId || null,
      createHospital: !hospitalId,
    };
    this.salesSheets.set(sheets);
  }

  onToggleCreateHospital(checked: boolean): void {
    const sheets = [...this.salesSheets()];
    const idx = this.activeSheetIndex();
    const sheet = sheets[idx];
    if (!sheet) return;

    sheets[idx] = {
      ...sheet,
      createHospital: checked,
      hospitalId: checked ? null : sheet.hospitalId,
    };
    this.salesSheets.set(sheets);
  }

  swapSalesCaseDate(caseIndex: number): void {
    const sheets = [...this.salesSheets()];
    const sIdx = this.activeSheetIndex();
    const sheet = sheets[sIdx];
    if (!sheet) return;

    const cases = [...sheet.cases];
    const target = cases[caseIndex];
    if (!target?.suggestedSwapIso) return;

    const updatedWarnings = target.warnings.filter(
      (w) => !w.toLowerCase().includes('swap') && !w.toLowerCase().includes('date'),
    );
    const updated: ImportSalesCase = {
      ...target,
      date: target.suggestedSwapIso,
      suggestedSwapIso: null,
      warnings: updatedWarnings,
    };
    cases[caseIndex] = this.recomputeSalesCaseStatus(updated);
    sheets[sIdx] = { ...sheet, cases };
    this.salesSheets.set(sheets);
  }

  onSalesCaseDateChange(caseIndex: number, ymd: string): void {
    this.updateSalesCase(caseIndex, (c) => ({
      ...c,
      date: ymd ? `${ymd}T00:00:00.000Z` : null,
      suggestedSwapIso: null,
      errors: c.errors.filter((e) => !e.toLowerCase().includes('date')),
      warnings: c.warnings.filter((w) => !w.toLowerCase().includes('date')),
    }));
  }

  onSalesCaseDoctorChange(caseIndex: number, doctorId: string): void {
    const doc = this.doctors().find((d) => d._id === doctorId);
    this.updateSalesCase(caseIndex, (c) => ({
      ...c,
      doctor: doctorId || null,
      doctorName: doc?.name ?? c.doctorName,
      errors: c.errors.filter((e) => !e.toLowerCase().includes('doctor')),
    }));
  }

  onSalesCasePatientChange(caseIndex: number, patientName: string): void {
    this.updateSalesCase(caseIndex, (c) => ({
      ...c,
      patientName,
    }));
  }

  onSalesLineQtyChange(caseIndex: number, lineIndex: number, raw: string): void {
    const qty = Math.max(1, Math.floor(Number(raw) || 0));
    this.updateSalesCase(caseIndex, (c) => {
      const lines = c.lines.map((l, idx) =>
        idx === lineIndex ? { ...l, quantity: qty } : l,
      );
      return { ...c, lines };
    });
  }

  onSalesLinePriceChange(
    caseIndex: number,
    lineIndex: number,
    raw: string,
  ): void {
    const price = Math.max(0, Math.floor(Number(raw) || 0));
    this.updateSalesCase(caseIndex, (c) => {
      const lines = c.lines.map((l, idx) =>
        idx === lineIndex ? { ...l, unitPrice: price } : l,
      );
      return { ...c, lines };
    });
  }

  removeSalesCase(caseIndex: number): void {
    const sheets = [...this.salesSheets()];
    const sIdx = this.activeSheetIndex();
    const sheet = sheets[sIdx];
    if (!sheet) return;

    const removed = sheet.cases[caseIndex];
    if (removed) {
      this.manuallySkippedRows.update((prev) => [
        ...prev,
        {
          sheetName: sheet.sheetName,
          rowNumber: removed.startRowNumber,
          reason: 'Removed during preview',
        },
      ]);
    }
    const cases = sheet.cases.filter((_, idx) => idx !== caseIndex);
    sheets[sIdx] = { ...sheet, cases };
    this.salesSheets.set(sheets);
  }

  private updateSalesCase(
    caseIndex: number,
    updater: (c: ImportSalesCase) => ImportSalesCase,
  ): void {
    const sheets = [...this.salesSheets()];
    const sIdx = this.activeSheetIndex();
    const sheet = sheets[sIdx];
    if (!sheet || !sheet.cases[caseIndex]) return;

    const cases = [...sheet.cases];
    cases[caseIndex] = this.recomputeSalesCaseStatus(updater(cases[caseIndex]));
    sheets[sIdx] = { ...sheet, cases };
    this.salesSheets.set(sheets);
  }

  private recomputeSalesCaseStatus(c: ImportSalesCase): ImportSalesCase {
    const errors = [...c.errors];
    if (!c.date && !errors.some((e) => e.toLowerCase().includes('date'))) {
      errors.push('Date is required');
    }
    if (!c.doctor && !errors.some((e) => e.toLowerCase().includes('doctor'))) {
      errors.push('Doctor is required');
    }
    const status: ImportRowStatus =
      errors.length > 0
        ? 'error'
        : c.warnings.length > 0 || Boolean(c.suggestedSwapIso)
          ? 'warning'
          : 'valid';
    return { ...c, errors, status };
  }

  // --- Opening Balances inline fixes ---

  getPartyOptions(
    partyType: OpeningBalancePartyType,
  ): Array<{ _id: string; name: string }> {
    if (partyType === 'hospital') return this.hospitals();
    if (partyType === 'doctor') return this.doctors();
    if (partyType === 'technician') return this.technicians();
    return this.suppliers();
  }

  onBalancePartyTypeChange(
    rowIndex: number,
    partyType: OpeningBalancePartyType,
  ): void {
    this.updateBalanceRow(rowIndex, (r) => ({
      ...r,
      partyType,
      partyId: null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('party')),
    }));
  }

  onBalancePartyChange(rowIndex: number, partyId: string): void {
    const row = this.openingBalanceRows()[rowIndex];
    if (!row) return;
    const found = this.getPartyOptions(row.partyType).find(
      (p) => p._id === partyId,
    );
    this.updateBalanceRow(rowIndex, (r) => ({
      ...r,
      partyId: partyId || null,
      partyName: found?.name ?? r.partyName,
      errors: r.errors.filter(
        (e) =>
          !e.toLowerCase().includes('not found') &&
          !e.toLowerCase().includes('party'),
      ),
    }));
  }

  onBalanceAmountChange(rowIndex: number, raw: string): void {
    const parsed = raw.trim() === '' ? null : Math.round(Number(raw));
    this.updateBalanceRow(rowIndex, (r) => ({
      ...r,
      openingBalance:
        parsed !== null && Number.isFinite(parsed) ? parsed : null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('balance')),
    }));
  }

  removeBalanceRow(rowIndex: number): void {
    const removed = this.openingBalanceRows()[rowIndex];
    if (removed) {
      this.manuallySkippedRows.update((prev) => [
        ...prev,
        {
          rowNumber: removed.rowNumber,
          reason: `Removed during preview (${removed.partyName || 'Unknown'})`,
        },
      ]);
    }
    this.openingBalanceRows.update((rows) =>
      rows.filter((_, idx) => idx !== rowIndex),
    );
  }

  private updateBalanceRow(
    rowIndex: number,
    updater: (r: ImportOpeningBalanceRow) => ImportOpeningBalanceRow,
  ): void {
    const rows = [...this.openingBalanceRows()];
    if (!rows[rowIndex]) return;
    const updated = updater(rows[rowIndex]);
    const errors = [...updated.errors];
    if (!updated.partyId && !errors.some((e) => e.toLowerCase().includes('party'))) {
      errors.push('Select a matching party');
    }
    if (
      updated.openingBalance === null &&
      !errors.some((e) => e.toLowerCase().includes('balance'))
    ) {
      errors.push('Opening balance is required');
    }
    const status: ImportRowStatus =
      errors.length > 0
        ? 'error'
        : updated.warnings.length > 0
          ? 'warning'
          : 'valid';
    rows[rowIndex] = { ...updated, errors, status };
    this.openingBalanceRows.set(rows);
  }

  // --- Opening Stock inline fixes ---

  onStockProductChange(rowIndex: number, productId: string): void {
    const prod = this.products().find((p) => p._id === productId);
    this.updateStockRow(rowIndex, (r) => ({
      ...r,
      product: productId || null,
      productName: prod?.name ?? r.productName,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('product')),
    }));
  }

  onStockWarehouseChange(rowIndex: number, warehouseId: string): void {
    const wh = this.warehouses().find((w) => w._id === warehouseId);
    this.updateStockRow(rowIndex, (r) => ({
      ...r,
      warehouse: warehouseId || null,
      warehouseName: wh?.name ?? r.warehouseName,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('warehouse')),
    }));
  }

  onStockLotChange(rowIndex: number, lotNumber: string): void {
    this.updateStockRow(rowIndex, (r) => ({
      ...r,
      lotNumber: lotNumber.trim(),
      errors: r.errors.filter((e) => !e.toLowerCase().includes('lot')),
    }));
  }

  onStockExpiryChange(rowIndex: number, ymd: string): void {
    this.updateStockRow(rowIndex, (r) => ({
      ...r,
      expiryDate: ymd ? `${ymd}T00:00:00.000Z` : null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('expiry')),
    }));
  }

  onStockQtyChange(rowIndex: number, raw: string): void {
    const qty = Math.floor(Number(raw));
    this.updateStockRow(rowIndex, (r) => ({
      ...r,
      quantity: Number.isFinite(qty) && qty > 0 ? qty : null,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('quantity')),
    }));
  }

  onStockCostChange(rowIndex: number, raw: string): void {
    const cost = Math.max(0, Math.floor(Number(raw) || 0));
    this.updateStockRow(rowIndex, (r) => ({
      ...r,
      unitCost: cost,
      errors: r.errors.filter((e) => !e.toLowerCase().includes('cost')),
    }));
  }

  removeStockRow(rowIndex: number): void {
    const removed = this.openingStockRows()[rowIndex];
    if (removed) {
      this.manuallySkippedRows.update((prev) => [
        ...prev,
        {
          rowNumber: removed.rowNumber,
          reason: `Removed during preview (${removed.lotNumber || removed.productName})`,
        },
      ]);
    }
    this.openingStockRows.update((rows) =>
      rows.filter((_, idx) => idx !== rowIndex),
    );
  }

  private updateStockRow(
    rowIndex: number,
    updater: (r: ImportOpeningStockRow) => ImportOpeningStockRow,
  ): void {
    const rows = [...this.openingStockRows()];
    if (!rows[rowIndex]) return;
    const updated = updater(rows[rowIndex]);
    const errors = [...updated.errors];
    if (!updated.product && !errors.some((e) => e.toLowerCase().includes('product'))) {
      errors.push('Product is required');
    }
    if (!updated.warehouse && !errors.some((e) => e.toLowerCase().includes('warehouse'))) {
      errors.push('Warehouse is required');
    }
    if (!updated.lotNumber && !errors.some((e) => e.toLowerCase().includes('lot'))) {
      errors.push('Lot number is required');
    }
    if (
      (!updated.quantity || updated.quantity < 1) &&
      !errors.some((e) => e.toLowerCase().includes('quantity'))
    ) {
      errors.push('Quantity must be at least 1');
    }
    const status: ImportRowStatus =
      errors.length > 0
        ? 'error'
        : updated.warnings.length > 0
          ? 'warning'
          : 'valid';
    rows[rowIndex] = { ...updated, errors, status };
    this.openingStockRows.set(rows);
  }

  // --- Confirm & Import ---

  confirmImport(): void {
    if (this.hasErrors() || this.totalActiveRows() === 0 || this.submitting()) {
      return;
    }

    const type = this.importType();
    this.submitting.set(true);

    if (type === 'sales-sheet') {
      const payload: ConfirmSalesSheetPayload = {
        sheets: this.salesSheets()
          .filter((s) => s.cases.length > 0)
          .map((sheet) => ({
            sheetName: sheet.sheetName,
            hospitalId: sheet.hospitalId ?? undefined,
            createHospital: sheet.createHospital,
            cases: sheet.cases.map((c) => ({
              date: c.date as string,
              patientName: c.patientName || undefined,
              patientId: c.patientId || undefined,
              doctor: c.doctor as string,
              technicians: c.technicians,
              doctorDiscount: c.doctorDiscount,
              patientPartyLess: c.patientPartyLess,
              specialDiscount: c.specialDiscount,
              hospitalCharge: c.hospitalCharge,
              doctorPay: c.doctorPay,
              technicianPay: c.technicianPay,
              note: c.note || undefined,
              allowExpiredOverride: c.allowExpiredOverride,
              lines: c.lines.map((l) => ({
                product: l.product as string,
                variant: l.variant ?? undefined,
                lot: l.lot as string,
                quantity: l.quantity,
                unitPrice: l.unitPrice,
              })),
            })),
          })),
      };

      this.importService.confirmSalesSheet(payload).subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.salesSummary.set(
            res.data ?? {
              createdCases: 0,
              createdHospitals: 0,
              caseIds: [],
              hospitalIds: [],
            },
          );
          this.step.set('summary');
          this.uiService.success(res.message || 'Sales sheets imported');
        },
        error: (err) => {
          this.submitting.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to confirm sales sheet import',
          );
        },
      });
    } else if (type === 'opening-balances') {
      const payload: ConfirmOpeningBalancesPayload = {
        rows: this.openingBalanceRows().map((r) => ({
          partyType: r.partyType,
          partyId: r.partyId as string,
          partyName: r.partyName,
          openingBalance: r.openingBalance ?? 0,
        })),
      };

      this.importService.confirmOpeningBalances(payload).subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.balancesSummary.set(
            res.data ?? { updatedCount: 0, partyIds: [] },
          );
          this.step.set('summary');
          this.uiService.success(res.message || 'Opening balances imported');
        },
        error: (err) => {
          this.submitting.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to confirm opening balances',
          );
        },
      });
    } else {
      const payload: ConfirmOpeningStockPayload = {
        date: this.openingStockDate().trim() || undefined,
        note: this.openingStockNote().trim() || undefined,
        rows: this.openingStockRows().map((r) => ({
          product: r.product as string,
          variant: r.variant ?? undefined,
          lotNumber: r.lotNumber,
          expiryDate: r.expiryDate ?? undefined,
          quantity: r.quantity ?? 1,
          unitCost: r.unitCost,
          warehouse: r.warehouse as string,
          note: r.note || undefined,
        })),
      };

      this.importService.confirmOpeningStock(payload).subscribe({
        next: (res) => {
          this.submitting.set(false);
          const lots = res.data?.lots ?? [];
          this.stockSummary.set({
            lots,
            createdCount: lots.length || this.openingStockRows().length,
          });
          this.step.set('summary');
          this.uiService.success(res.message || 'Opening stock imported');
        },
        error: (err) => {
          this.submitting.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to confirm opening stock',
          );
        },
      });
    }
  }
}
