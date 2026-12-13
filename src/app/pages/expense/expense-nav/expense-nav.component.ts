import {
  ChangeDetectionStrategy,
  Component,
  Input,
  inject,
} from '@angular/core';
import { Router } from '@angular/router';
import { TabItem, TabsComponent } from '../../../shared/ui';

export type ExpenseNavTabId =
  | 'expenses'
  | 'categories'
  | 'budgets'
  | 'recurring';

const ROUTE_MAP: Record<ExpenseNavTabId, string> = {
  expenses: '/money/expenses',
  categories: '/money/expenses/categories',
  budgets: '/money/expenses/budgets',
  recurring: '/money/expenses/recurring',
};

@Component({
  selector: 'app-expense-nav',
  standalone: true,
  imports: [TabsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-tabs
      [tabs]="tabs"
      [activeTab]="active"
      (tabChange)="onTabChange($event)"
    />
  `,
})
export class ExpenseNavComponent {
  private readonly router = inject(Router);

  @Input() active: ExpenseNavTabId = 'expenses';

  readonly tabs: TabItem[] = [
    { id: 'expenses', label: 'Expenses' },
    { id: 'categories', label: 'Categories' },
    { id: 'budgets', label: 'Monthly budgets' },
    { id: 'recurring', label: 'Recurring & reminders' },
  ];

  onTabChange(tabId: string): void {
    const route = ROUTE_MAP[tabId as ExpenseNavTabId];
    if (route) {
      void this.router.navigate([route]);
    }
  }
}
