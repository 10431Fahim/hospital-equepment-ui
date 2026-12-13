import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule, RotateCcw } from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { SalesCaseItem } from '../../../interfaces/common/sales-case.interface';
import {
  CreateSalesReturnPayload,
  SalesReturnItem,
} from '../../../interfaces/common/sales-return.interface';
import { SalesCaseService } from '../../../services/common/sales-case.service';
import { SalesReturnService } from '../../../services/common/sales-return.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import {
  getCaseHospitalName,
  getCaseLineProductName,
  getCaseLineVariantLabel,
  getCaseNo,
} from '../../sales-case/sales-case.utils';

interface ReturnLineRow {
  caseLineIndex: number;
  productName: string;
  sizeLabel: string;
  lotNumber: string;
  soldQty: number;
  returnedQty: number;
  remainingQty: number;
  unitPrice: number;
  returnQty: number;
}

@Component({
  selector: 'app-sales-return-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    DateInputComponent,
    SelectComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './sales-return-form.component.html',
  styleUrl: './sales-return-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesReturnFormComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly salesCaseService = inject(SalesCaseService);
  private readonly salesReturnService = inject(SalesReturnService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly RotateCcwIcon = RotateCcw;

  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly selectedCaseId = signal('');
  readonly salesCase = signal<SalesCaseItem | null>(null);
  readonly postedCases = signal<SalesCaseItem[]>([]);
  readonly lineRows = signal<ReturnLineRow[]>([]);
  readonly createdReturn = signal<SalesReturnItem | null>(null);

  returnDate = this.todayIso();
  reason = '';

  readonly caseOptions = computed<SelectOption<string>[]>(() =>
    this.postedCases().map((c) => ({
      value: c._id,
      label: `${getCaseNo(c)} — ${getCaseHospitalName(c)}${c.patientName ? ` (${c.patientName})` : ''}`,
    })),
  );

  readonly estimatedReturnSubtotal = computed(() =>
    this.lineRows().reduce(
      (sum, row) => sum + Number(row.returnQty || 0) * Number(row.unitPrice || 0),
      0,
    ),
  );

  readonly hasSelectedLines = computed(() =>
    this.lineRows().some((row) => Number(row.returnQty || 0) > 0),
  );

  readonly getCaseNo = getCaseNo;
  readonly getCaseHospitalName = getCaseHospitalName;

  ngOnInit(): void {
    const caseId = this.route.snapshot.queryParamMap.get('caseId') || '';
    if (caseId) {
      this.selectedCaseId.set(caseId);
      this.loadCase(caseId);
    } else {
      this.loadPostedCases();
    }
  }

  private loadPostedCases(): void {
    this.loading.set(true);
    this.salesCaseService
      .getAllSalesCases({ status: 'posted', page: 1, pageSize: 100 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.postedCases.set(res.data ?? []);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load posted sales cases.');
        },
      });
  }

  onCaseSelected(caseId: string): void {
    this.selectedCaseId.set(caseId);
    this.createdReturn.set(null);
    if (caseId) {
      this.loadCase(caseId);
    } else {
      this.salesCase.set(null);
      this.lineRows.set([]);
    }
  }

  private loadCase(caseId: string): void {
    this.loading.set(true);
    forkJoin({
      caseRes: this.salesCaseService.getSalesCaseById(caseId),
      returnsRes: this.salesReturnService.getAllSalesReturns({
        case: caseId,
        status: 'posted',
        page: 1,
        pageSize: 100,
      }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ caseRes, returnsRes }) => {
          if (caseRes.success && caseRes.data) {
            const c = caseRes.data;
            this.salesCase.set(c);
            const returnedByLine = new Map<number, number>();
            for (const ret of returnsRes.data ?? []) {
              for (const line of ret.lines ?? []) {
                const prev = returnedByLine.get(line.caseLine) ?? 0;
                returnedByLine.set(line.caseLine, prev + Number(line.quantity || 0));
              }
            }
            const rows: ReturnLineRow[] = (c.lines ?? []).map((line, index) => {
              const returnedQty = returnedByLine.get(index) ?? 0;
              const remainingQty = Math.max(0, Number(line.quantity || 0) - returnedQty);
              return {
                caseLineIndex: index,
                productName: getCaseLineProductName(line),
                sizeLabel: getCaseLineVariantLabel(line),
                lotNumber: line.lotNumber || '—',
                soldQty: Number(line.quantity || 0),
                returnedQty,
                remainingQty,
                unitPrice: Number(line.unitPrice || 0),
                returnQty: 0,
              };
            });
            this.lineRows.set(rows);
          } else {
            this.uiService.error(caseRes.message || 'Sales case not found.');
          }
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load sales case for return.');
        },
      });
  }

  onQtyChange(index: number, raw: string | number): void {
    const parsed = Math.max(0, Math.floor(Number(raw) || 0));
    this.lineRows.update((rows) =>
      rows.map((row, idx) =>
        idx === index
          ? { ...row, returnQty: Math.min(parsed, row.remainingQty) }
          : row,
      ),
    );
  }

  submit(): void {
    const c = this.salesCase();
    if (!c || this.saving()) return;

    const selected = this.lineRows().filter((r) => r.returnQty > 0);
    if (!selected.length) {
      this.uiService.info('Enter at least one return quantity.');
      return;
    }

    const payload: CreateSalesReturnPayload = {
      case: c._id,
      date: this.returnDate || undefined,
      reason: this.reason.trim() || undefined,
      lines: selected.map((r) => ({
        caseLine: r.caseLineIndex,
        quantity: r.returnQty,
        unitPrice: r.unitPrice,
      })),
    };

    this.saving.set(true);
    this.salesReturnService
      .addSalesReturn(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data) {
            this.createdReturn.set(res.data);
            this.uiService.success(
              `Sales return ${res.data.creditNoteNo} recorded.`,
            );
            this.loadCase(c._id);
          } else {
            this.uiService.error(res.message || 'Could not save sales return.');
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not save sales return.',
          );
        },
      });
  }

  goBack(): void {
    if (this.selectedCaseId()) {
      this.router.navigate(['/sales/cases', this.selectedCaseId()]);
    } else {
      this.router.navigate(['/sales/returns']);
    }
  }

  private todayIso(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
}
