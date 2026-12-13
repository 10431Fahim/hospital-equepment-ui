import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Ellipsis, LucideAngularModule, X } from 'lucide-angular';
import { filter, map, startWith } from 'rxjs';
import {
  BOTTOM_BAR_ITEMS,
  BottomBarItem,
  HOME_MENU_ITEM,
  MENU_GROUPS,
  MenuGroup,
  MenuItem,
} from '../../../core/db/menu-data';
import { PermissionService } from '../../../services/core/permission.service';

@Component({
  selector: 'app-bottom-bar',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (moreOpen()) {
      <div
        class="more-backdrop"
        (click)="closeMore()"
        aria-hidden="true"
      ></div>
      <section
        class="more-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="All navigation"
      >
        <div class="more-sheet__header">
          <h2 class="more-sheet__title">Menu</h2>
          <button
            type="button"
            class="more-sheet__close"
            aria-label="Close menu"
            (click)="closeMore()"
          >
            <lucide-icon [img]="closeIcon" [size]="20" [strokeWidth]="1.75" />
          </button>
        </div>

        <div class="more-sheet__body">
          @if (showHome()) {
            <a
              [routerLink]="homeItem.route"
              class="more-sheet__item"
              [class.more-sheet__item--active]="isRouteActive(homeItem.route)"
              (click)="closeMore()"
            >
              <lucide-icon [img]="homeItem.icon" [size]="18" [strokeWidth]="1.75" />
              <span>{{ homeItem.label }}</span>
            </a>
          }

          @for (group of visibleGroups(); track group.id) {
            <div class="more-sheet__group">
              <div class="more-sheet__group-label">{{ group.label }}</div>
              <div class="more-sheet__group-items">
                @for (item of group.items; track item.id) {
                  <a
                    [routerLink]="item.route"
                    class="more-sheet__item"
                    [class.more-sheet__item--active]="isRouteActive(item.route)"
                    (click)="closeMore()"
                  >
                    <lucide-icon [img]="item.icon" [size]="18" [strokeWidth]="1.75" />
                    <span>{{ item.label }}</span>
                  </a>
                }
              </div>
            </div>
          }
        </div>
      </section>
    }

    <nav class="bottom-bar" aria-label="Mobile navigation">
      @for (item of visibleBottomItems(); track item.id) {
        <a
          [routerLink]="item.route"
          class="bottom-bar__item"
          [class.bottom-bar__item--active]="!moreOpen() && isPrefixActive(item.matchPrefix)"
          (click)="closeMore()"
        >
          <lucide-icon [img]="item.icon" [size]="20" [strokeWidth]="1.75" />
          <span class="bottom-bar__label">{{ item.label }}</span>
        </a>
      }

      <button
        type="button"
        class="bottom-bar__item bottom-bar__button"
        [class.bottom-bar__item--active]="moreOpen()"
        [attr.aria-expanded]="moreOpen()"
        (click)="toggleMore()"
      >
        <lucide-icon [img]="moreIcon" [size]="20" [strokeWidth]="1.75" />
        <span class="bottom-bar__label">More</span>
      </button>
    </nav>
  `,
  styles: [`
    .bottom-bar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      height: calc(60px + env(safe-area-inset-bottom, 0px));
      padding-bottom: env(safe-area-inset-bottom, 0px);
      background-color: var(--color-surface);
      border-top: var(--border-width) solid var(--color-border);
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      z-index: 30;
    }

    .bottom-bar__item {
      min-height: var(--touch-target-min);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      color: var(--color-muted);
      text-decoration: none;
      font-size: 11px;
      font-weight: 500;
      padding: var(--space-1) 2px;

      &:hover {
        color: var(--color-ink);
      }
    }

    .bottom-bar__button {
      border: 0;
      background: transparent;
      font-family: inherit;
      cursor: pointer;
    }

    .bottom-bar__item--active {
      color: var(--color-accent);
      font-weight: 600;
    }

    .bottom-bar__label {
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .more-backdrop {
      position: fixed;
      inset: 0;
      background-color: rgba(30, 42, 50, 0.35);
      z-index: 28;
    }

    .more-sheet {
      position: fixed;
      left: 0;
      right: 0;
      bottom: calc(60px + env(safe-area-inset-bottom, 0px));
      max-height: 75vh;
      background-color: var(--color-surface);
      border-top: var(--border-width) solid var(--color-border);
      border-top-left-radius: var(--radius);
      border-top-right-radius: var(--radius);
      box-shadow: var(--shadow-popover);
      display: flex;
      flex-direction: column;
      z-index: 29;
    }

    .more-sheet__header {
      height: 52px;
      padding: 0 var(--space-4);
      border-bottom: var(--border-width) solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }

    .more-sheet__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .more-sheet__close {
      min-width: var(--touch-target-min);
      min-height: var(--touch-target-min);
      border: 0;
      border-radius: var(--radius);
      background: transparent;
      color: var(--color-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .more-sheet__body {
      overflow-y: auto;
      padding: var(--space-3) var(--space-4) var(--space-6);
    }

    .more-sheet__group {
      margin-top: var(--space-4);
    }

    .more-sheet__group-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--color-muted);
      margin-bottom: var(--space-1);
    }

    .more-sheet__group-items {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .more-sheet__item {
      min-height: var(--touch-target-min);
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius);
      display: flex;
      align-items: center;
      gap: var(--space-3);
      color: var(--color-ink);
      text-decoration: none;
      font-size: 15px;

      &:hover {
        background-color: var(--color-row-hover);
      }

      lucide-icon {
        color: var(--color-muted);
        flex-shrink: 0;
      }
    }

    .more-sheet__item--active {
      background-color: var(--color-accent);
      color: var(--color-accent-contrast);
      font-weight: 500;

      &:hover {
        background-color: var(--color-accent-hover);
        color: var(--color-accent-contrast);
      }

      lucide-icon {
        color: var(--color-accent-contrast);
      }
    }
  `],
})
export class BottomBarComponent {
  private readonly permissionService = inject(PermissionService);
  private readonly router = inject(Router);

  @Input() groups: MenuGroup[] = MENU_GROUPS;
  @Input() items: BottomBarItem[] = BOTTOM_BAR_ITEMS;

  readonly homeItem: MenuItem = HOME_MENU_ITEM;
  readonly moreIcon = Ellipsis;
  readonly closeIcon = X;

  readonly moreOpen = signal(false);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly showHome = computed(() =>
    this.permissionService.can(this.homeItem.module, 'view'),
  );

  readonly visibleBottomItems = computed(() =>
    this.items.filter((item) => this.permissionService.can(item.module, 'view')),
  );

  readonly visibleGroups = computed(() =>
    this.groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          if (item.ownerOnly && !this.permissionService.isOwner()) {
            return false;
          }
          if (item.requiresProfit && !this.permissionService.canSeeProfit()) {
            return false;
          }
          if (item.requiresBank && !this.permissionService.canSeeBank()) {
            return false;
          }
          return this.permissionService.can(item.module, 'view');
        }),
      }))
      .filter((group) => group.items.length > 0),
  );

  toggleMore(): void {
    this.moreOpen.update((open) => !open);
  }

  closeMore(): void {
    this.moreOpen.set(false);
  }

  isPrefixActive(prefix: string): boolean {
    const url = this.currentUrl();
    return url === prefix || url.startsWith(`${prefix}/`);
  }

  isRouteActive(route: string): boolean {
    const url = this.currentUrl();
    return url === route || url.startsWith(`${route}/`);
  }
}
