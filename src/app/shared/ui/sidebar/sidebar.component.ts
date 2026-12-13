import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import {
  HOME_MENU_ITEM,
  MENU_GROUPS,
  MenuGroup,
  MenuItem,
} from '../../../core/db/menu-data';
import { PermissionService } from '../../../services/core/permission.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="sidebar__brand">
        <a routerLink="/dashboard" class="sidebar__brand-link">
          <span class="sidebar__brand-mark" aria-hidden="true">H</span>
          <span class="sidebar__brand-text">
            <span class="sidebar__brand-name">Hospital Inventory</span>
            <span class="sidebar__brand-sub">Management</span>
          </span>
        </a>
      </div>

      <nav class="sidebar__nav">
        @if (showHome()) {
          <div class="sidebar__home">
            <a
              [routerLink]="homeItem.route"
              routerLinkActive="sidebar__link--active"
              [routerLinkActiveOptions]="{ exact: true }"
              class="sidebar__link"
            >
              <lucide-icon [img]="homeItem.icon" [size]="18" [strokeWidth]="1.75" />
              <span>{{ homeItem.label }}</span>
            </a>
          </div>
        }

        @for (group of visibleGroups(); track group.id) {
          <section class="sidebar__group" [attr.aria-labelledby]="'nav-group-' + group.id">
            <h2 class="sidebar__group-label" [id]="'nav-group-' + group.id">
              {{ group.label }}
            </h2>
            <ul class="sidebar__list">
              @for (item of group.items; track item.id) {
                <li>
                  <a
                    [routerLink]="item.route"
                    routerLinkActive="sidebar__link--active"
                    class="sidebar__link"
                  >
                    <lucide-icon [img]="item.icon" [size]="18" [strokeWidth]="1.75" />
                    <span>{{ item.label }}</span>
                  </a>
                </li>
              }
            </ul>
          </section>
        }
      </nav>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 240px;
      height: 100vh;
      position: fixed;
      top: 0;
      left: 0;
      display: flex;
      flex-direction: column;
      background-color: var(--color-surface);
      border-right: var(--border-width) solid var(--color-border);
      z-index: 20;
    }

    .sidebar__brand {
      height: 56px;
      padding: 0 var(--space-4);
      display: flex;
      align-items: center;
      border-bottom: var(--border-width) solid var(--color-border);
      flex-shrink: 0;
    }

    .sidebar__brand-link {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      color: var(--color-ink);
      text-decoration: none;

      &:hover {
        color: var(--color-ink);
      }
    }

    .sidebar__brand-mark {
      width: 28px;
      height: 28px;
      border-radius: var(--radius);
      background-color: var(--color-accent);
      color: var(--color-accent-contrast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      flex-shrink: 0;
    }

    .sidebar__brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }

    .sidebar__brand-name {
      font-size: 14px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .sidebar__brand-sub {
      font-size: 12px;
      color: var(--color-muted);
    }

    .sidebar__nav {
      flex: 1;
      overflow-y: auto;
      padding: var(--space-3) var(--space-2) var(--space-6);
    }

    .sidebar__home {
      margin-bottom: var(--space-3);
    }

    .sidebar__group {
      margin-bottom: var(--space-4);
    }

    .sidebar__group-label {
      margin: 0 0 var(--space-1) 0;
      padding: 0 var(--space-3);
      font-size: 12px;
      font-weight: 600;
      color: var(--color-muted);
      line-height: 1.4;
    }

    .sidebar__list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .sidebar__link {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius);
      font-size: 14px;
      color: var(--color-ink);
      text-decoration: none;
      transition: background-color 120ms ease, color 120ms ease;

      &:hover {
        background-color: var(--color-row-hover);
        color: var(--color-ink);
      }

      lucide-icon {
        color: var(--color-muted);
        flex-shrink: 0;
      }
    }

    .sidebar__link--active {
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
export class SidebarComponent {
  private readonly permissionService = inject(PermissionService);

  @Input() groups: MenuGroup[] = MENU_GROUPS;
  readonly homeItem: MenuItem = HOME_MENU_ITEM;

  readonly showHome = computed(() =>
    this.permissionService.can(this.homeItem.module, 'view'),
  );

  readonly visibleGroups = computed(() =>
    this.groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => this.isItemVisible(item)),
      }))
      .filter((group) => group.items.length > 0),
  );

  private isItemVisible(item: MenuItem): boolean {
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
  }
}
