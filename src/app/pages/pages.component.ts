import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { HOME_MENU_ITEM, MENU_GROUPS } from '../core/db/menu-data';
import { AttachmentService } from '../services/common/attachment.service';
import { AuthService } from '../services/common/auth.service';
import { SetupService } from '../services/common/setup.service';
import { UiService } from '../services/core/ui.service';
import { BottomBarComponent } from '../shared/ui/bottom-bar/bottom-bar.component';
import { SidebarComponent } from '../shared/ui/sidebar/sidebar.component';
import { TopbarComponent } from '../shared/ui/topbar/topbar.component';

@Component({
  selector: 'app-pages',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SidebarComponent,
    TopbarComponent,
    BottomBarComponent,
  ],
  templateUrl: './pages.component.html',
  styleUrl: './pages.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PagesComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly authService = inject(AuthService);
  private readonly setupService = inject(SetupService);
  private readonly attachmentService = inject(AttachmentService);
  private readonly uiService = inject(UiService);

  readonly companyLogoUrl = computed(() =>
    this.attachmentService.resolveUrl(this.setupService.companyProfile()?.logoUrl),
  );

  readonly companyName = computed(
    () => this.setupService.companyProfile()?.name || '',
  );

  ngOnInit(): void {
    if (!this.setupService.companyProfile()) {
      this.setupService.loadActiveCompanyProfile();
    }
  }

  readonly userName = computed(
    () => this.authService.currentUser()?.name || 'Account',
  );

  readonly userRole = computed(() => {
    const role = this.authService.currentUser()?.role;
    return role ? role.charAt(0).toUpperCase() + role.slice(1) : 'Staff';
  });

  readonly pageTitle = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.resolveTitle()),
    ),
    { initialValue: this.resolveTitle() },
  );

  onLogout(): void {
    this.authService.logout(true);
  }

  onChangePassword(): void {
    void this.router.navigate(['/change-password']);
  }

  onNotificationsClick(): void {
    this.uiService.info('No new notifications');
  }

  private resolveTitle(): string {
    let route: ActivatedRoute | null = this.activatedRoute;
    while (route?.firstChild) {
      route = route.firstChild;
    }

    const routeTitle = route?.snapshot?.data?.['title'];
    if (typeof routeTitle === 'string' && routeTitle.length > 0) {
      return routeTitle;
    }

    const url = this.router.url.split('?')[0];
    if (url === '/' || url === HOME_MENU_ITEM.route) {
      return HOME_MENU_ITEM.label;
    }

    for (const group of MENU_GROUPS) {
      const match = group.items.find((item) => item.route === url);
      if (match) {
        return match.label;
      }
    }

    return 'Dashboard';
  }
}
