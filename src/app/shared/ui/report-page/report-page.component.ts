import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { FileSpreadsheet, FileText, LucideAngularModule } from 'lucide-angular';
import {
  ReportExportDescriptor,
  ReportPagination,
} from '../../../interfaces/common/report.interface';
import { ExportService } from '../../../services/common/export.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent } from '../button/button.component';
import {
  DataTableColumn,
  DataTableComponent,
  DataTableSortEvent,
} from '../data-table/data-table.component';
import { DateInputComponent } from '../date-input/date-input.component';
import { InputComponent } from '../input/input.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { PageChangeEvent, PaginationComponent } from '../pagination/pagination.component';

export type ReportDatePreset =
  | 'today'
  | 'this_week'
  | 'this_month'
  | 'last_month'
  | 'this_year'
  | 'custom';

export interface ReportTotalItem {
  label: string;
  value: string;
  sublabel?: string;
  tone?: 'default' | 'positive' | 'warning' | 'danger';
}

export interface ReportQueryState {
  from: string;
  to: string;
  search: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc' | '';
  page: number;
  pageSize: number;
  preset: ReportDatePreset;
}

const DATE_PRESETS: ReadonlyArray<{ id: ReportDatePreset; label: string }> = [
  { id: 'today', label: 'Today' },
  { id: 'this_week', label: 'This week' },
  { id: 'this_month', label: 'This month' },
  { id: 'last_month', label: 'Last month' },
  { id: 'this_year', label: 'This year' },
  { id: 'custom', label: 'Custom' },
];

function toLocalYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPresetDateRange(preset: ReportDatePreset): {
  from: string;
  to: string;
} {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  switch (preset) {
    case 'today': {
      const ymd = toLocalYmd(today);
      return { from: ymd, to: ymd };
    }
    case 'this_week': {
      const day = today.getDay();
      const diffToMonday = day === 0 ? 6 : day - 1;
      const start = new Date(today);
      start.setDate(today.getDate() - diffToMonday);
      return { from: toLocalYmd(start), to: toLocalYmd(today) };
    }
    case 'this_month': {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: toLocalYmd(start), to: toLocalYmd(today) };
    }
    case 'last_month': {
      const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const end = new Date(today.getFullYear(), today.getMonth(), 0);
      return { from: toLocalYmd(start), to: toLocalYmd(end) };
    }
    case 'this_year': {
      const start = new Date(today.getFullYear(), 0, 1);
      return { from: toLocalYmd(start), to: toLocalYmd(today) };
    }
    case 'custom':
    default:
      return { from: '', to: '' };
  }
}

@Component({
  selector: 'app-report-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    DateInputComponent,
    InputComponent,
    DataTableComponent,
    PaginationComponent,
  ],
  templateUrl: './report-page.component.html',
  styleUrl: './report-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportPageComponent<T = Record<string, unknown>> implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly exportService = inject(ExportService);
  private readonly uiService = inject(UiService);
  private readonly searchInput$ = new Subject<string>();

  readonly ExcelIcon = FileSpreadsheet;
  readonly PdfIcon = FileText;
  readonly presets = DATE_PRESETS;

  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() defaultPreset: ReportDatePreset = 'this_month';
  @Input() showSearch = true;
  @Input() searchPlaceholder = 'Search...';
  @Input() totals: ReportTotalItem[] = [];
  @Input() columns: DataTableColumn<T>[] = [];
  @Input() rows: T[] = [];
  @Input() loading = false;
  @Input() sortActive = '';
  @Input() sortDirection: 'asc' | 'desc' | '' = '';
  @Input() clickable = false;
  @Input() emptyTitle = 'No data found';
  @Input() emptyMessage = 'No records match the selected date range or filters.';
  @Input() trackByKey = '_id';
  @Input() pagination: ReportPagination | null = null;
  @Input() exportDescriptor: ReportExportDescriptor | null = null;
  @Input() exportFilename = '';
  @Input() emitInitialQuery = true;

  @Output() queryChange = new EventEmitter<ReportQueryState>();
  @Output() rowClick = new EventEmitter<T>();

  readonly activePreset = signal<ReportDatePreset>('this_month');
  readonly fromDate = signal('');
  readonly toDate = signal('');
  readonly searchText = signal('');
  readonly page = signal(1);
  readonly pageSize = signal(50);
  readonly exportingFormat = signal<'excel' | 'pdf' | null>(null);

  ngOnInit(): void {
    const initialPreset = this.defaultPreset;
    const range = getPresetDateRange(initialPreset);
    this.activePreset.set(initialPreset);
    this.fromDate.set(range.from);
    this.toDate.set(range.to);

    this.searchInput$
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe((term) => {
        this.searchText.set(term);
        this.page.set(1);
        this.emitQuery();
      });

    if (this.emitInitialQuery) {
      this.emitQuery();
    }
  }

  selectPreset(preset: ReportDatePreset): void {
    this.activePreset.set(preset);
    if (preset !== 'custom') {
      const range = getPresetDateRange(preset);
      this.fromDate.set(range.from);
      this.toDate.set(range.to);
      this.page.set(1);
      this.emitQuery();
    }
  }

  onFromDateChange(value: string): void {
    this.fromDate.set(value);
    this.activePreset.set('custom');
    this.page.set(1);
    this.emitQuery();
  }

  onToDateChange(value: string): void {
    this.toDate.set(value);
    this.activePreset.set('custom');
    this.page.set(1);
    this.emitQuery();
  }

  onSearchChange(value: string): void {
    this.searchInput$.next(value);
  }

  onSortChange(event: DataTableSortEvent): void {
    this.sortActive = event.active;
    this.sortDirection = event.direction;
    this.page.set(1);
    this.emitQuery();
  }

  onPageChange(event: PageChangeEvent): void {
    this.page.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.emitQuery();
  }

  onRowClick(row: T): void {
    this.rowClick.emit(row);
  }

  exportReport(format: 'excel' | 'pdf'): void {
    if (!this.exportDescriptor || this.exportingFormat()) {
      return;
    }
    this.exportingFormat.set(format);
    const req$ =
      format === 'excel'
        ? this.exportService.exportExcel(
            this.exportDescriptor,
            this.exportFilename || this.title,
          )
        : this.exportService.exportPdf(
            this.exportDescriptor,
            this.exportFilename || this.title,
          );

    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.exportingFormat.set(null);
      },
      error: (err) => {
        this.exportingFormat.set(null);
        this.uiService.error(
          err?.error?.message ?? `Failed to export ${format.toUpperCase()}`,
        );
      },
    });
  }

  get currentQuery(): ReportQueryState {
    return {
      from: this.fromDate(),
      to: this.toDate(),
      search: this.searchText().trim(),
      sortBy: this.sortActive,
      sortOrder: this.sortDirection,
      page: this.page(),
      pageSize: this.pageSize(),
      preset: this.activePreset(),
    };
  }

  private emitQuery(): void {
    this.queryChange.emit(this.currentQuery);
  }
}
