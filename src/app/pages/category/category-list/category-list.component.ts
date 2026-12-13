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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FolderTree,
  LucideAngularModule,
  Pencil,
  Plus,
  XCircle,
} from 'lucide-angular';
import { AttributeTypeSummary } from '../../../interfaces/common/attribute.interface';
import {
  CategoryItem,
  CategoryTreeNode,
} from '../../../interfaces/common/category.interface';
import { CategoryService } from '../../../services/common/category.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  ButtonComponent,
  EmptyStateComponent,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  CategoryFormComponent,
  CategoryFormDialogData,
} from '../category-form/category-form.component';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    BadgeComponent,
    EmptyStateComponent,
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly categoryService = inject(CategoryService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;
  readonly ChevronDownIcon = ChevronDown;
  readonly ChevronRightIcon = ChevronRight;
  readonly FolderTreeIcon = FolderTree;

  readonly allCategories = signal<CategoryItem[]>([]);
  readonly loading = signal(false);
  readonly searchTerm = signal('');
  readonly activeFilter = signal('');
  readonly collapsedIds = signal<Set<string>>(new Set());

  readonly filterSelects: FilterSelectConfig[] = [
    {
      key: 'active',
      label: 'Status',
      placeholder: 'All',
      options: [
        { label: 'All', value: '' },
        { label: 'Active', value: 'true' },
        { label: 'Inactive', value: 'false' },
      ],
    },
  ];

  readonly topLevelCategories = computed(() =>
    this.allCategories()
      .filter((cat) => !this.getParentId(cat))
      .sort((a, b) => a.name.localeCompare(b.name)),
  );

  readonly treeNodes = computed<CategoryTreeNode[]>(() => {
    const categories = this.allCategories();
    const search = this.searchTerm().trim().toLowerCase();
    const active = this.activeFilter();

    const matchesFilter = (cat: CategoryItem): boolean => {
      if (active === 'true' && !cat.isActive) return false;
      if (active === 'false' && cat.isActive) return false;
      if (search && !cat.name.toLowerCase().includes(search)) return false;
      return true;
    };

    const childrenMap = new Map<string, CategoryItem[]>();
    const topLevel: CategoryItem[] = [];

    for (const cat of categories) {
      const parentId = this.getParentId(cat);
      if (parentId) {
        const list = childrenMap.get(parentId) ?? [];
        list.push(cat);
        childrenMap.set(parentId, list);
      } else {
        topLevel.push(cat);
      }
    }

    topLevel.sort((a, b) => a.name.localeCompare(b.name));

    const nodes: CategoryTreeNode[] = [];
    for (const parent of topLevel) {
      const children = (childrenMap.get(parent._id) ?? []).sort((a, b) =>
        a.name.localeCompare(b.name),
      );
      const matchingChildren = children.filter(matchesFilter);
      const parentMatches = matchesFilter(parent);

      if (parentMatches || matchingChildren.length > 0) {
        nodes.push({
          category: parent,
          children:
            search || active ? (matchingChildren.length > 0 ? matchingChildren : children.filter((c) => !active || (active === 'true' ? c.isActive : !c.isActive))) : children,
        });
      }
    }

    return nodes;
  });

  ngOnInit(): void {
    this.loadCategories();
  }

  onFilterChange(state: FilterRowState): void {
    this.searchTerm.set(state.search ?? '');
    this.activeFilter.set(state.selectValues?.['active'] ?? '');
  }

  loadCategories(): void {
    this.loading.set(true);
    this.categoryService
      .getAllCategories({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Failed to load categories.');
            return;
          }
          this.allCategories.set(res.data ?? []);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load categories.',
          );
        },
      });
  }

  toggleExpand(categoryId: string): void {
    const next = new Set(this.collapsedIds());
    if (next.has(categoryId)) {
      next.delete(categoryId);
    } else {
      next.add(categoryId);
    }
    this.collapsedIds.set(next);
  }

  isExpanded(categoryId: string): boolean {
    return !this.collapsedIds().has(categoryId);
  }

  getAttributeLabels(cat: CategoryItem): string[] {
    return (cat.attributes ?? []).map((attr) => {
      if (typeof attr === 'string') return attr;
      const summary = attr as AttributeTypeSummary;
      return summary.unit
        ? `${summary.name} (${summary.unit})`
        : summary.name;
    });
  }

  hasChildren(categoryId: string): boolean {
    return this.allCategories().some(
      (cat) => this.getParentId(cat) === categoryId,
    );
  }

  openAddCategory(defaultParentId?: string): void {
    const data: CategoryFormDialogData = {
      defaultParentId,
      topLevelCategories: this.topLevelCategories(),
    };
    this.openFormDialog(data);
  }

  openEditCategory(category: CategoryItem): void {
    const data: CategoryFormDialogData = {
      category,
      topLevelCategories: this.topLevelCategories(),
      hasChildren: this.hasChildren(category._id),
    };
    this.openFormDialog(data);
  }

  private openFormDialog(data: CategoryFormDialogData): void {
    const ref = this.dialog.open(CategoryFormComponent, {
      width: '560px',
      maxWidth: '95vw',
      data,
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.loadCategories();
        }
      });
  }

  toggleCategoryActive(category: CategoryItem): void {
    const nextActive = !category.isActive;
    this.categoryService
      .setCategoryActive(category._id, nextActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(
              res.message || 'Failed to update category status.',
            );
            return;
          }
          this.uiService.success(
            nextActive
              ? `${category.name} activated.`
              : `${category.name} deactivated.`,
          );
          this.loadCategories();
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Failed to update category status.',
          );
        },
      });
  }

  private getParentId(cat: CategoryItem): string | null {
    if (!cat.parent) return null;
    return typeof cat.parent === 'object' ? cat.parent._id : cat.parent;
  }
}
