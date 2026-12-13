import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { UiService } from '../../services/core/ui.service';
import { DateDmyPipe } from '../pipes/date-dmy.pipe';
import { TakaPipe } from '../pipes/taka.pipe';
import { BadgeComponent } from './badge/badge.component';
import { ButtonComponent } from './button/button.component';
import { DataTableColumn, DataTableComponent } from './data-table/data-table.component';
import { DateInputComponent } from './date-input/date-input.component';
import { ConfirmDialogComponent } from './dialog/confirm-dialog.component';
import { EmptyStateComponent } from './empty-state/empty-state.component';
import { FilterRowComponent } from './filter-row/filter-row.component';
import { InputComponent } from './input/input.component';
import { PageHeaderComponent } from './page-header/page-header.component';
import { PaginationComponent } from './pagination/pagination.component';
import { SelectComponent } from './select/select.component';
import { TabsComponent } from './tabs/tabs.component';

@Component({
  standalone: true,
  imports: [
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    DataTableComponent,
    PaginationComponent,
    FilterRowComponent,
    BadgeComponent,
    TabsComponent,
    EmptyStateComponent,
    PageHeaderComponent,
    TakaPipe,
    DateDmyPipe,
  ],
  template: `
    <app-page-header title="Cases" subtitle="All sales cases">
      <app-button variant="primary">Add case</app-button>
    </app-page-header>

    <app-tabs
      [tabs]="[{ id: 'all', label: 'All', count: 1 }]"
      activeTab="all"
    />

    <app-filter-row
      [showDateRange]="true"
      [selects]="[{ key: 'status', label: 'Status', options: [{ label: 'Open', value: 'open' }] }]"
    />

    <app-input label="Hospital" [required]="true" />
    <app-select label="Type" [options]="[{ label: 'Cash', value: 'cash' }]" />
    <app-date-input label="Date" />

    <app-badge tone="positive">Paid</app-badge>

    <app-data-table [columns]="columns" [rows]="rows" />

    <app-pagination [totalCount]="25" [pageSize]="10" [currentPage]="1" />

    <app-empty-state message="No cases in this date range. Change the dates or add a case." />

    <span class="taka-out">{{ 100000 | taka }}</span>
    <span class="date-out">{{ '2026-11-29' | dateDmy }}</span>
  `,
})
class UiKitHostComponent {
  columns: DataTableColumn<{ _id: string; name: string; amount: number }>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'amount', label: 'Amount', type: 'money', sortable: true },
  ];

  rows = [{ _id: '1', name: 'Sample', amount: 15000 }];
}

describe('Shared UI Kit', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, UiKitHostComponent, ConfirmDialogComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { message: 'Delete item?' } },
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } },
      ],
    }).compileComponents();
  });

  it('renders all shared UI kit components and pipes', () => {
    const fixture = TestBed.createComponent(UiKitHostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelector('app-page-header h1')?.textContent).toContain('Cases');
    expect(el.querySelector('app-button button')?.textContent).toContain('Add case');
    expect(el.querySelector('app-tabs')).toBeTruthy();
    expect(el.querySelector('app-filter-row')).toBeTruthy();
    expect(el.querySelector('app-input input')).toBeTruthy();
    expect(el.querySelector('app-select select')).toBeTruthy();
    expect(el.querySelector('app-date-input input[type="date"]')).toBeTruthy();
    expect(el.querySelector('app-badge')?.textContent).toContain('Paid');
    expect(el.querySelector('app-data-table table')).toBeTruthy();
    expect(el.querySelector('app-pagination')).toBeTruthy();
    expect(el.querySelector('app-empty-state')?.textContent).toContain('No cases in this date range.');
    expect(el.querySelector('.taka-out')?.textContent).toContain('৳ 1,00,000');
    expect(el.querySelector('.date-out')?.textContent).toContain('29-11-2026');
  });

  it('renders ConfirmDialogComponent and provides UiService', () => {
    const dialogFixture = TestBed.createComponent(ConfirmDialogComponent);
    dialogFixture.detectChanges();
    expect(dialogFixture.nativeElement.textContent).toContain('Delete item?');

    const uiService = TestBed.inject(UiService);
    expect(uiService).toBeTruthy();
  });
});
