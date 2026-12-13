import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Save } from 'lucide-angular';
import {
  BudgetVsActualReport,
  BudgetVsActualRow,
} from '../../../interfaces/common/expense.interface';
import { ExpenseBudgetService } from '../../../services/common/expense-budget.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  EmptyStateComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import { ExpenseNavComponent } from '../expense-nav/expense-nav.component';
import { currentMonthKey } from '../expense.utils';

@Component({
  selector: 'app-expense-budget',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    EmptyStateComponent,
    ExpenseNavComponent,
    TakaPipe,
  ],
  templateUrl: './expense-budget.component.html',
  styleUrl: './expense-budget.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpenseBudgetComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly budgetService = inject(ExpenseBudgetService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly SaveIcon = Save;

  readonly month = signal(currentMonthKey());
  readonly loading = signal(false);
  readonly savingCategoryId = signal<string | null>(null);
  readonly report = signal<BudgetVsActualReport | null>(null);
  readonly draftBudgets = signal<Record<string, number>>({});

  readonly canManageBudget = computed(() =>
    this.permissionService.can('expenses', 'create'),
  );

  readonly rows = computed<BudgetVsActualRow[]>(
    () => this.report()?.rows ?? [],
  );

  ngOnInit(): void {
    this.loadReport();
  }

  onMonthChange(newMonth: string): void {
    if (!newMonth) return;
    this.month.set(newMonth);
    this.loadReport();
  }

  getDraftValue(categoryId: string, fallback: number): number {
    const drafts = this.draftBudgets();
    return categoryId in drafts ? drafts[categoryId] : fallback;
  }

  onDraftChange(categoryId: string, value: number | string): void {
    const num = Math.max(0, Math.round(Number(value) || 0));
    this.draftBudgets.update((prev) => ({ ...prev, [categoryId]: num }));
  }

  barWidth(row: BudgetVsActualRow): number {
    if (row.budget <= 0) {
      return row.actual > 0 ? 100 : 0;
    }
    return Math.min(100, Math.max(0, row.utilizationPercent));
  }

  barTone(row: BudgetVsActualRow): 'positive' | 'warning' | 'danger' {
    if (row.actual > row.budget && (row.budget > 0 || row.actual > 0)) {
      return 'danger';
    }
    if (row.utilizationPercent >= 80) {
      return 'warning';
    }
    return 'positive';
  }

  saveRowBudget(row: BudgetVsActualRow): void {
    const categoryId = row.category._id;
    const amount = this.getDraftValue(categoryId, row.budget);

    this.savingCategoryId.set(categoryId);
    this.budgetService
      .setBudget({
        month: this.month(),
        category: categoryId,
        amount,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.savingCategoryId.set(null);
          if (!res.success) {
            this.uiService.error(
              res.message || 'Could not save budget.',
            );
            return;
          }
          this.uiService.success(
            `Budget saved for ${row.category.name}.`,
          );
          this.loadReport();
        },
        error: (err) => {
          this.savingCategoryId.set(null);
          this.uiService.error(
            err?.error?.message || 'Could not save budget.',
          );
        },
      });
  }

  private loadReport(): void {
    this.loading.set(true);
    this.budgetService
      .getBudgetVsActual(this.month())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const data = res.data ?? null;
          this.report.set(data);
          const drafts: Record<string, number> = {};
          for (const r of data?.rows ?? []) {
            drafts[r.category._id] = r.budget;
          }
          this.draftBudgets.set(drafts);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load monthly budgets.',
          );
        },
      });
  }
}
