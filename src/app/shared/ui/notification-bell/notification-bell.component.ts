import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Bell, LucideAngularModule, RefreshCw } from 'lucide-angular';
import {
  NotificationItem,
  NotificationsCounts,
  NotificationsResponseData,
} from '../../../interfaces/common/platform-tools.interface';
import { PlatformToolsService } from '../../../services/common/platform-tools.service';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="notif-bell">
      <button
        type="button"
        class="notif-bell__btn"
        aria-label="Notifications"
        title="Notifications"
        [attr.aria-expanded]="isOpen()"
        (click)="toggle($event)"
      >
        <lucide-icon [img]="bellIcon" [size]="18" [strokeWidth]="1.75" />
        @if (totalCount() > 0) {
          <span class="notif-bell__badge" aria-label="{{ totalCount() }} notifications">
            {{ totalCount() > 99 ? '99+' : totalCount() }}
          </span>
        }
      </button>

      @if (isOpen()) {
        <div
          class="notif-bell__panel"
          role="dialog"
          aria-label="Notifications"
        >
          <div class="notif-bell__header">
            <span class="notif-bell__title">Notifications</span>
            <button
              type="button"
              class="notif-bell__refresh"
              aria-label="Refresh notifications"
              title="Refresh"
              [disabled]="loading()"
              (click)="loadNotifications()"
            >
              <lucide-icon [img]="refreshIcon" [size]="14" [strokeWidth]="1.75" />
            </button>
          </div>

          <div class="notif-bell__counts">
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/stock/alerts')"
            >
              <span class="notif-bell__count-num">{{ counts().expiringLots }}</span>
              <span class="notif-bell__count-label">Expiring lots</span>
            </button>
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/reports/low-stock')"
            >
              <span class="notif-bell__count-num">{{ counts().lowStock }}</span>
              <span class="notif-bell__count-label">Low stock</span>
            </button>
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/money/aging')"
            >
              <span class="notif-bell__count-num">{{ counts().receivableOver30 }}</span>
              <span class="notif-bell__count-label">Due receivables</span>
            </button>
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/money/aging')"
            >
              <span class="notif-bell__count-num">{{ counts().payableOver30 }}</span>
              <span class="notif-bell__count-label">Due payables</span>
            </button>
          </div>

          @if (loading()) {
            <div class="notif-bell__empty">Loading notifications...</div>
          } @else if (error()) {
            <div class="notif-bell__empty notif-bell__empty--error">
              {{ error() }}
            </div>
          } @else if (items().length === 0) {
            <div class="notif-bell__empty">
              No active alerts. Everything is up to date.
            </div>
          } @else {
            <div class="notif-bell__list">
              @for (item of items(); track item.id) {
                <button
                  type="button"
                  class="notif-bell__item"
                  (click)="openItem(item)"
                >
                  <span
                    class="notif-bell__dot"
                    [class.notif-bell__dot--danger]="item.severity === 'danger'"
                    [class.notif-bell__dot--warning]="item.severity === 'warning'"
                  ></span>
                  <div class="notif-bell__item-body">
                    <div class="notif-bell__item-title">{{ item.title }}</div>
                    <div class="notif-bell__item-desc">{{ item.description }}</div>
                  </div>
                </button>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .notif-bell {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .notif-bell__btn {
      position: relative;
      height: 36px;
      min-width: 36px;
      padding: 0 var(--space-2);
      border: var(--border-width) solid transparent;
      border-radius: var(--radius);
      background: transparent;
      color: var(--color-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;

      &:hover {
        background-color: var(--color-row-hover);
      }
    }

    .notif-bell__badge {
      position: absolute;
      top: 2px;
      right: 2px;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      border-radius: 999px;
      background-color: var(--color-danger);
      color: #fff;
      font-size: 10px;
      font-weight: 600;
      line-height: 16px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }

    .notif-bell__panel {
      position: absolute;
      top: calc(100% + 6px);
      right: 0;
      width: 360px;
      max-width: calc(100vw - 24px);
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);
      z-index: 50;
      overflow: hidden;
    }

    .notif-bell__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-3);
      border-bottom: var(--border-width) solid var(--color-border);
    }

    .notif-bell__title {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .notif-bell__refresh {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-page);
      color: var(--color-muted);
      cursor: pointer;

      &:hover:not(:disabled) {
        color: var(--color-ink);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .notif-bell__counts {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);
      background-color: var(--color-page);
      border-bottom: var(--border-width) solid var(--color-border);
    }

    .notif-bell__count-chip {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-surface);
      font-family: inherit;
      text-align: left;
      cursor: pointer;

      &:hover {
        border-color: var(--color-accent);
      }
    }

    .notif-bell__count-num {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-ink);
      font-variant-numeric: tabular-nums;
    }

    .notif-bell__count-label {
      font-size: 12px;
      color: var(--color-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .notif-bell__list {
      max-height: 300px;
      overflow-y: auto;
    }

    .notif-bell__item {
      width: 100%;
      display: flex;
      align-items: flex-start;
      gap: var(--space-2);
      padding: var(--space-3);
      border: none;
      border-bottom: var(--border-width) solid var(--color-border);
      background: transparent;
      font-family: inherit;
      text-align: left;
      cursor: pointer;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background-color: var(--color-row-hover);
      }
    }

    .notif-bell__dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-top: 5px;
      flex-shrink: 0;
      background-color: var(--color-muted);
    }

    .notif-bell__dot--danger {
      background-color: var(--color-danger);
    }

    .notif-bell__dot--warning {
      background-color: var(--color-warning);
    }

    .notif-bell__item-body {
      min-width: 0;
    }

    .notif-bell__item-title {
      font-size: 13px;
      font-weight: 500;
      color: var(--color-ink);
      line-height: 1.3;
    }

    .notif-bell__item-desc {
      font-size: 12px;
      color: var(--color-muted);
      line-height: 1.35;
      margin-top: 2px;
    }

    .notif-bell__empty {
      padding: var(--space-4) var(--space-3);
      font-size: 13px;
      color: var(--color-muted);
      text-align: center;
    }

    .notif-bell__empty--error {
      color: var(--color-danger);
    }

    @media (max-width: 767px) {
      .notif-bell__btn {
        min-width: var(--touch-target-min);
        min-height: var(--touch-target-min);
      }
    }
  `],
})
export class NotificationBellComponent implements OnInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router, { optional: true });
  private readonly platformToolsService = inject(PlatformToolsService, {
    optional: true,
  });

  readonly bellIcon = Bell;
  readonly refreshIcon = RefreshCw;

  readonly isOpen = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly data = signal<NotificationsResponseData | null>(null);

  readonly totalCount = computed(() => this.data()?.totalCount ?? 0);
  readonly items = computed(() => this.data()?.items ?? []);
  readonly counts = computed<NotificationsCounts>(
    () =>
      this.data()?.counts ?? {
        expiringLots: 0,
        lowStock: 0,
        receivableOver30: 0,
        payableOver30: 0,
      },
  );

  ngOnInit(): void {
    if (this.platformToolsService) {
      this.loadNotifications();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }

  toggle(event: MouseEvent): void {
    event.stopPropagation();
    const next = !this.isOpen();
    this.isOpen.set(next);
    if (next && !this.data() && !this.loading()) {
      this.loadNotifications();
    }
  }

  loadNotifications(): void {
    if (!this.platformToolsService) {
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.platformToolsService.getNotifications().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.data.set(res.data);
        } else {
          this.error.set(res.message || 'Could not load notifications.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Could not load notifications.');
      },
    });
  }

  openItem(item: NotificationItem): void {
    this.navigateTo(item.link || '/dashboard');
  }

  navigateTo(link: string): void {
    this.isOpen.set(false);
    if (this.router) {
      void this.router.navigateByUrl(link);
    }
  }
}
