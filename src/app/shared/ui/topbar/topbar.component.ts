import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { KeyRound, LogOut, LucideAngularModule, User } from 'lucide-angular';
import { GlobalSearchComponent } from '../global-search/global-search.component';
import { NotificationBellComponent } from '../notification-bell/notification-bell.component';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    CommonModule,
    MatMenuModule,
    LucideAngularModule,
    GlobalSearchComponent,
    NotificationBellComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="topbar">
      <div class="topbar__left">
        @if (companyLogoUrl) {
          <img
            class="topbar__logo"
            [src]="companyLogoUrl"
            [alt]="companyName || 'Company logo'"
          />
        }
        <h1 class="topbar__title">{{ title }}</h1>
      </div>

      <div class="topbar__right">
        <app-global-search />

        @if (showNotifications) {
          <app-notification-bell />
        }

        <button
          type="button"
          class="topbar__user-btn"
          [matMenuTriggerFor]="userMenu"
          aria-label="User menu"
        >
          <lucide-icon [img]="userIcon" [size]="18" [strokeWidth]="1.75" />
          <span class="topbar__user-name">{{ userName }}</span>
        </button>

        <mat-menu #userMenu="matMenu" xPosition="before">
          <div class="topbar__menu-header" mat-menu-item disabled>
            <div class="topbar__menu-name">{{ userName }}</div>
            <div class="topbar__menu-role">{{ userRole }}</div>
          </div>
          <button mat-menu-item type="button" (click)="changePassword.emit()">
            <lucide-icon [img]="passwordIcon" [size]="16" [strokeWidth]="1.75" class="topbar__menu-icon" />
            <span>Change password</span>
          </button>
          <button mat-menu-item type="button" (click)="logout.emit()">
            <lucide-icon [img]="logoutIcon" [size]="16" [strokeWidth]="1.75" class="topbar__menu-icon" />
            <span>Log out</span>
          </button>
        </mat-menu>
      </div>
    </header>
  `,
  styles: [`
    .topbar {
      height: 56px;
      background-color: var(--color-surface);
      border-bottom: var(--border-width) solid var(--color-border);
      padding: 0 var(--space-6);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
      position: sticky;
      top: 0;
      z-index: 15;
    }

    .topbar__left {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }

    .topbar__logo {
      height: 28px;
      max-width: 112px;
      object-fit: contain;
      border-radius: var(--radius);
      flex-shrink: 0;
    }

    .topbar__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .topbar__right {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      flex-shrink: 0;
    }

    .topbar__search {
      position: relative;
      display: flex;
      align-items: center;
      width: 240px;
    }

    .topbar__search-icon {
      position: absolute;
      left: var(--space-3);
      color: var(--color-muted);
      pointer-events: none;
      display: inline-flex;
    }

    .topbar__search-input {
      width: 100%;
      height: 36px;
      padding: 0 var(--space-3) 0 34px;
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

    .topbar__icon-btn,
    .topbar__user-btn {
      height: 36px;
      min-width: 36px;
      padding: 0 var(--space-2);
      border: var(--border-width) solid transparent;
      border-radius: var(--radius);
      background: transparent;
      color: var(--color-ink);
      font-family: inherit;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
      cursor: pointer;

      &:hover {
        background-color: var(--color-row-hover);
      }
    }

    .topbar__user-name {
      font-size: 13px;
      font-weight: 500;
    }

    .topbar__menu-header {
      opacity: 1 !important;
      cursor: default;
    }

    .topbar__menu-name {
      font-size: 14px;
      font-weight: 600;
      color: var(--color-ink);
      line-height: 1.2;
    }

    .topbar__menu-role {
      font-size: 12px;
      color: var(--color-muted);
      line-height: 1.3;
    }

    .topbar__menu-icon {
      margin-right: var(--space-2);
      vertical-align: middle;
      display: inline-flex;
    }

    @media (max-width: 767px) {
      .topbar {
        padding: 0 var(--space-4);
      }

      .topbar__search {
        display: none;
      }

      .topbar__user-name {
        display: none;
      }

      .topbar__icon-btn,
      .topbar__user-btn {
        min-width: var(--touch-target-min);
        min-height: var(--touch-target-min);
      }
    }
  `],
})
export class TopbarComponent {
  @Input() title = 'Dashboard';
  @Input() userName = 'Account';
  @Input() userRole = 'Owner';
  @Input() companyLogoUrl = '';
  @Input() companyName = '';
  @Input() showNotifications = false;

  @Output() logout = new EventEmitter<void>();
  @Output() changePassword = new EventEmitter<void>();
  @Output() notificationsClick = new EventEmitter<void>();

  readonly userIcon = User;
  readonly passwordIcon = KeyRound;
  readonly logoutIcon = LogOut;
}
