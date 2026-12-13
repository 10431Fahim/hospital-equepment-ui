import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../services/common/auth.service';
import { PageHeaderComponent, TabItem, TabsComponent } from '../../shared/ui';
import { AlertSettingsComponent } from './alert-settings/alert-settings.component';
import { BackupComponent } from './backup/backup.component';
import { CompanyProfileComponent } from './company-profile/company-profile.component';
import { DocumentNumberingComponent } from './document-numbering/document-numbering.component';
import { FinancialYearComponent } from './financial-year/financial-year.component';
import { LotFieldsComponent } from './lot-fields/lot-fields.component';
import { SimpleListsComponent } from './simple-lists/simple-lists.component';

type SettingsTabId =
  | 'company'
  | 'financial-year'
  | 'numbering'
  | 'units'
  | 'payment-methods'
  | 'warehouses'
  | 'alerts'
  | 'lot-fields'
  | 'backup';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    TabsComponent,
    CompanyProfileComponent,
    FinancialYearComponent,
    DocumentNumberingComponent,
    SimpleListsComponent,
    AlertSettingsComponent,
    LotFieldsComponent,
    BackupComponent,
  ],
  template: `
    <section class="page">
      <app-page-header
        title="Settings"
        subtitle="Company profile, financial years, document numbering, units, payment methods, warehouses, and alerts"
      />

      <app-tabs
        [tabs]="tabs()"
        [activeTab]="activeTab()"
        (tabChange)="onTabChange($event)"
      />

      <div class="settings-content">
        @switch (activeTab()) {
          @case ('company') {
            <app-company-profile />
          }
          @case ('financial-year') {
            <app-financial-year />
          }
          @case ('numbering') {
            <app-document-numbering />
          }
          @case ('units') {
            <app-simple-lists mode="units" />
          }
          @case ('payment-methods') {
            <app-simple-lists mode="payment-methods" />
          }
          @case ('warehouses') {
            <app-simple-lists mode="warehouses" />
          }
          @case ('alerts') {
            <app-alert-settings />
          }
          @case ('lot-fields') {
            <app-lot-fields />
          }
          @case ('backup') {
            @if (isOwner()) {
              <app-backup />
            }
          }
        }
      </div>
    </section>
  `,
  styles: [`
    .page {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .settings-content {
      min-width: 0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent {
  private readonly authService = inject(AuthService);

  readonly isOwner = computed(
    () => this.authService.currentUser()?.role?.toLowerCase() === 'owner',
  );

  private readonly baseTabs: TabItem[] = [
    { id: 'company', label: 'Company' },
    { id: 'financial-year', label: 'Financial year' },
    { id: 'numbering', label: 'Numbering' },
    { id: 'units', label: 'Units' },
    { id: 'payment-methods', label: 'Payment methods' },
    { id: 'warehouses', label: 'Warehouses' },
    { id: 'alerts', label: 'Alerts' },
    { id: 'lot-fields', label: 'Lot fields' },
  ];

  readonly tabs = computed<TabItem[]>(() =>
    this.isOwner()
      ? [...this.baseTabs, { id: 'backup', label: 'Backup' }]
      : this.baseTabs,
  );

  readonly activeTab = signal<SettingsTabId>('company');

  onTabChange(tabId: string): void {
    this.activeTab.set(tabId as SettingsTabId);
  }
}
