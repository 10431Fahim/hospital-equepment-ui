import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, Search } from 'lucide-angular';
import {
  Subject,
  catchError,
  debounceTime,
  distinctUntilChanged,
  of,
  switchMap,
  takeUntil,
} from 'rxjs';
import {
  GlobalSearchGroups,
  GlobalSearchResultItem,
} from '../../../interfaces/common/platform-tools.interface';
import { PlatformToolsService } from '../../../services/common/platform-tools.service';

interface SearchGroupView {
  key: keyof GlobalSearchGroups;
  label: string;
  items: GlobalSearchResultItem[];
}

const GROUP_LABELS: ReadonlyArray<{
  key: keyof GlobalSearchGroups;
  label: string;
}> = [
  { key: 'cases', label: 'Sales cases' },
  { key: 'lots', label: 'Purchase lots' },
  { key: 'products', label: 'Products' },
  { key: 'hospitals', label: 'Hospitals' },
  { key: 'doctors', label: 'Doctors' },
  { key: 'technicians', label: 'Technicians' },
  { key: 'suppliers', label: 'Suppliers' },
];

@Component({
  selector: 'app-global-search',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './global-search.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .global-search {
      position: relative;
      width: 260px;
    }

    .global-search__field {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }

    .global-search__icon {
      position: absolute;
      left: var(--space-3);
      color: var(--color-muted);
      pointer-events: none;
      display: inline-flex;
    }

    .global-search__input {
      width: 100%;
      height: 36px;
      padding: 0 34px 0 34px;
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-page);
      color: var(--color-ink);
      font-family: inherit;
      font-size: 13px;
      outline: none;

      &::placeholder {
        color: var(--color-muted);
      }

      &:focus {
        border-color: var(--color-accent);
        background-color: var(--color-surface);
      }
    }

    .global-search__shortcut {
      position: absolute;
      right: var(--space-2);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 5px;
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-surface);
      color: var(--color-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 500;
      pointer-events: none;
    }

    .global-search__dropdown {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      width: 360px;
      max-width: calc(100vw - 24px);
      max-height: 420px;
      overflow-y: auto;
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);
      z-index: 50;
    }

    .global-search__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-2) var(--space-3);
      border-bottom: var(--border-width) solid var(--color-border);
      font-size: 12px;
      color: var(--color-muted);
    }

    .global-search__hint {
      font-size: 11px;
    }

    .global-search__status {
      padding: var(--space-4) var(--space-3);
      font-size: 13px;
      color: var(--color-muted);
      text-align: center;
    }

    .global-search__status--error {
      color: var(--color-danger);
    }

    .global-search__group {
      padding: var(--space-1) 0;
      border-bottom: var(--border-width) solid var(--color-border);

      &:last-child {
        border-bottom: none;
      }
    }

    .global-search__group-label {
      padding: var(--space-1) var(--space-3);
      font-size: 11px;
      font-weight: 600;
      color: var(--color-muted);
      letter-spacing: 0.02em;
    }

    .global-search__item {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      padding: var(--space-2) var(--space-3);
      border: none;
      background: transparent;
      text-align: left;
      font-family: inherit;
      cursor: pointer;

      &:hover,
      &:focus-visible {
        background-color: var(--color-row-hover);
        outline: none;
      }
    }

    .global-search__item-title {
      font-size: 13px;
      font-weight: 500;
      color: var(--color-ink);
      line-height: 1.3;
    }

    .global-search__item-subtitle {
      font-size: 12px;
      color: var(--color-muted);
      line-height: 1.3;
    }

    @media (max-width: 767px) {
      .global-search {
        display: none;
      }
    }
  `],
})
export class GlobalSearchComponent implements OnDestroy {
  @ViewChild('searchInput') private searchInput?: ElementRef<HTMLInputElement>;

  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router, { optional: true });
  private readonly platformToolsService = inject(PlatformToolsService, {
    optional: true,
  });

  readonly searchIcon = Search;

  readonly query = signal('');
  readonly isFocused = signal(false);
  readonly isOpen = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly totalCount = signal(0);
  readonly groups = signal<GlobalSearchGroups | null>(null);

  readonly visibleGroups = computed<SearchGroupView[]>(() => {
    const current = this.groups();
    if (!current) {
      return [];
    }
    return GROUP_LABELS.map((entry) => ({
      key: entry.key,
      label: entry.label,
      items: current[entry.key] ?? [],
    })).filter((entry) => entry.items.length > 0);
  });

  private readonly query$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.query$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        switchMap((term) => {
          const trimmed = term.trim();
          if (!trimmed) {
            this.loading.set(false);
            this.error.set('');
            this.groups.set(null);
            this.totalCount.set(0);
            this.isOpen.set(false);
            return of(null);
          }

          if (!this.platformToolsService) {
            return of(null);
          }

          this.loading.set(true);
          this.error.set('');
          this.isOpen.set(true);

          return this.platformToolsService.search(trimmed).pipe(
            catchError(() => {
              this.error.set('Could not search right now.');
              this.loading.set(false);
              return of(null);
            }),
          );
        }),
        takeUntil(this.destroy$),
      )
      .subscribe((res) => {
        if (!res) {
          return;
        }
        this.loading.set(false);
        if (!res.success || !res.data) {
          this.error.set(res.message || 'Search failed.');
          this.groups.set(null);
          this.totalCount.set(0);
          return;
        }
        this.groups.set(res.data.groups);
        this.totalCount.set(res.data.totalCount);
      });
  }

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (
      event.key === '/' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase();
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (this.searchInput?.nativeElement) {
        event.preventDefault();
        this.searchInput.nativeElement.focus();
        this.searchInput.nativeElement.select();
      }
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }

  onQueryInput(value: string): void {
    this.query.set(value);
    if (!value.trim()) {
      this.isOpen.set(false);
      this.groups.set(null);
      this.totalCount.set(0);
    }
    this.query$.next(value);
  }

  onFocus(): void {
    this.isFocused.set(true);
    if (this.query().trim() && (this.groups() || this.loading() || this.error())) {
      this.isOpen.set(true);
    }
  }

  onInputKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.isOpen.set(false);
      this.isFocused.set(false);
      this.searchInput?.nativeElement.blur();
    }
  }

  openItem(item: GlobalSearchResultItem): void {
    this.isOpen.set(false);
    if (!this.router) {
      return;
    }

    switch (item.module) {
      case 'cases':
        void this.router.navigate(['/sales/cases', item.id]);
        break;
      case 'products':
        void this.router.navigate(['/setup/products', item.id]);
        break;
      case 'lots':
        void this.router.navigate(['/stock/lots'], {
          queryParams: { search: item.title },
        });
        break;
      case 'hospitals':
        void this.router.navigate(['/setup/hospitals'], {
          queryParams: { search: item.title },
        });
        break;
      case 'doctors':
        void this.router.navigate(['/setup/doctors'], {
          queryParams: { search: item.title },
        });
        break;
      case 'technicians':
        void this.router.navigate(['/setup/technicians'], {
          queryParams: { search: item.title },
        });
        break;
      case 'suppliers':
        void this.router.navigate(['/setup/suppliers'], {
          queryParams: { search: item.title },
        });
        break;
      default:
        void this.router.navigate(['/dashboard']);
        break;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
