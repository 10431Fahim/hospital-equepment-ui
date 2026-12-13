import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
} from '@angular/core';
import { formatDateDMY, formatTaka } from '../../../core/utils/money.util';
import { EmptyStateComponent } from '../empty-state/empty-state.component';

export type DataTableColumnType = 'text' | 'number' | 'money' | 'date';

export interface DataTableColumn<T = Record<string, unknown>> {
  key: string;
  label: string;
  type?: DataTableColumnType;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  width?: string;
  hideOnMobile?: boolean;
  formatter?: (row: T, value: unknown) => string;
  cellTemplate?: TemplateRef<{
    $implicit: T;
    row: T;
    column: DataTableColumn<T>;
    value: unknown;
  }>;
}

export interface DataTableSortEvent {
  active: string;
  direction: 'asc' | 'desc' | '';
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, EmptyStateComponent],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableComponent<T = Record<string, unknown>> {
  @Input() columns: DataTableColumn<T>[] = [];
  @Input() rows: T[] = [];
  @Input() loading = false;
  @Input() skeletonRows = 5;
  @Input() sortActive = '';
  @Input() sortDirection: 'asc' | 'desc' | '' = '';
  @Input() clickable = false;
  @Input()
  set clickableRows(value: boolean) {
    this.clickable = Boolean(value);
  }
  @Input() emptyTitle = '';
  @Input() emptyMessage = 'No records match the current filter.';
  @Input() emptyActionLabel = '';
  @Input() trackByKey = '_id';

  @Output() sortChange = new EventEmitter<DataTableSortEvent>();
  @Output() rowClick = new EventEmitter<T>();
  @Output() emptyActionClick = new EventEmitter<void>();

  get skeletonIndices(): number[] {
    return Array.from({ length: Math.max(1, this.skeletonRows) }, (_, i) => i);
  }

  get mobileColumns(): DataTableColumn<T>[] {
    return this.columns.filter((col) => !col.hideOnMobile);
  }

  trackRow(index: number, row: T): unknown {
    if (row && typeof row === 'object' && this.trackByKey in (row as Record<string, unknown>)) {
      return (row as Record<string, unknown>)[this.trackByKey];
    }
    return index;
  }

  isNumeric(col: DataTableColumn<T>): boolean {
    return col.type === 'number' || col.type === 'money';
  }

  getAlign(col: DataTableColumn<T>): 'left' | 'right' | 'center' {
    if (col.align) {
      return col.align;
    }
    return this.isNumeric(col) ? 'right' : 'left';
  }

  getRawValue(row: T, key: string): unknown {
    if (!row || typeof row !== 'object') {
      return undefined;
    }
    if (!key.includes('.')) {
      return (row as Record<string, unknown>)[key];
    }
    return key.split('.').reduce<unknown>((acc, part) => {
      if (acc && typeof acc === 'object') {
        return (acc as Record<string, unknown>)[part];
      }
      return undefined;
    }, row);
  }

  formatCell(row: T, col: DataTableColumn<T>): string {
    const raw = this.getRawValue(row, col.key);
    if (col.formatter) {
      return col.formatter(row, raw);
    }
    if (col.type === 'money') {
      return formatTaka(typeof raw === 'number' ? raw : Number(raw ?? 0));
    }
    if (col.type === 'number') {
      if (raw === null || raw === undefined || raw === '') {
        return '0';
      }
      const num = Number(raw);
      return Number.isNaN(num) ? String(raw) : new Intl.NumberFormat('en-IN').format(num);
    }
    if (col.type === 'date') {
      return formatDateDMY(raw as Date | string | number | null | undefined) || '—';
    }
    if (raw === null || raw === undefined || raw === '') {
      return '—';
    }
    return String(raw);
  }

  onHeaderClick(col: DataTableColumn<T>): void {
    if (!col.sortable || this.loading) {
      return;
    }
    let nextDirection: 'asc' | 'desc' | '' = 'asc';
    if (this.sortActive === col.key) {
      nextDirection = this.sortDirection === 'asc' ? 'desc' : this.sortDirection === 'desc' ? '' : 'asc';
    }
    this.sortActive = nextDirection ? col.key : '';
    this.sortDirection = nextDirection;
    this.sortChange.emit({
      active: this.sortActive,
      direction: this.sortDirection,
    });
  }

  onRowClick(row: T): void {
    if (!this.clickable && this.rowClick.observed === false) {
      return;
    }
    this.rowClick.emit(row);
  }
}
