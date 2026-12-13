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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  LucideAngularModule,
  Pencil,
  Plus,
  X,
  XCircle,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import {
  AttributeTypeItem,
  AttributeValueItem,
} from '../../../interfaces/common/attribute.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { UiService } from '../../../services/core/ui.service';
import { QuickAddAttributeValueComponent } from '../../../shared/controls/quick-add-attribute-value/quick-add-attribute-value.component';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  ButtonComponent,
  EmptyStateComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  AttributeTypeFormComponent,
  AttributeTypeFormDialogData,
} from '../attribute-type-form/attribute-type-form.component';

@Component({
  selector: 'app-attribute-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    EmptyStateComponent,
    QuickAddAttributeValueComponent,
  ],
  templateUrl: './attribute-list.component.html',
  styleUrl: './attribute-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttributeListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly attributeService = inject(AttributeService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;
  readonly ArrowUpIcon = ArrowUp;
  readonly ArrowDownIcon = ArrowDown;
  readonly CheckIcon = Check;
  readonly XIcon = X;

  readonly types = signal<AttributeTypeItem[]>([]);
  readonly loadingTypes = signal(false);
  readonly typeSearch = signal('');
  readonly showInactiveTypes = signal(true);
  readonly selectedTypeId = signal<string | null>(null);

  readonly values = signal<AttributeValueItem[]>([]);
  readonly loadingValues = signal(false);
  readonly showInactiveValues = signal(true);
  readonly reordering = signal(false);

  readonly editingValueId = signal<string | null>(null);
  readonly editValueDraft = signal('');
  readonly savingEditValue = signal(false);

  readonly filteredTypes = computed(() => {
    const search = this.typeSearch().trim().toLowerCase();
    const showInactive = this.showInactiveTypes();
    return this.types().filter((t) => {
      if (!showInactive && !t.isActive) return false;
      if (search) {
        const nameMatch = t.name.toLowerCase().includes(search);
        const unitMatch = (t.unit ?? '').toLowerCase().includes(search);
        if (!nameMatch && !unitMatch) return false;
      }
      return true;
    });
  });

  readonly selectedType = computed(() => {
    const id = this.selectedTypeId();
    if (!id) return null;
    return this.types().find((t) => t._id === id) ?? null;
  });

  readonly visibleValues = computed(() => {
    const showInactive = this.showInactiveValues();
    const list = this.values().filter((v) => showInactive || v.isActive);
    return [...list].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.value.localeCompare(b.value),
    );
  });

  readonly nextValueSortOrder = computed(() => {
    const list = this.values();
    if (list.length === 0) return 1;
    const maxOrder = Math.max(...list.map((v) => v.sortOrder ?? 0));
    return maxOrder + 1;
  });

  ngOnInit(): void {
    this.loadTypes();
  }

  loadTypes(selectId?: string): void {
    this.loadingTypes.set(true);
    this.attributeService
      .getAllTypes({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingTypes.set(false);
          if (!res.success) {
            this.uiService.error(
              res.message || 'Failed to load attribute types.',
            );
            return;
          }
          const list = res.data ?? [];
          this.types.set(list);

          const targetId =
            selectId ??
            (this.selectedTypeId() &&
            list.some((t) => t._id === this.selectedTypeId())
              ? this.selectedTypeId()
              : (list[0]?._id ?? null));

          if (targetId) {
            this.selectType(targetId);
          } else {
            this.selectedTypeId.set(null);
            this.values.set([]);
          }
        },
        error: (err) => {
          this.loadingTypes.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load attribute types.',
          );
        },
      });
  }

  selectType(typeId: string): void {
    this.selectedTypeId.set(typeId);
    this.editingValueId.set(null);
    this.loadValues(typeId);
  }

  loadValues(typeId: string): void {
    this.loadingValues.set(true);
    this.attributeService
      .getAllValues({ page: 1, pageSize: 500, attributeType: typeId })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingValues.set(false);
          if (!res.success) {
            this.uiService.error(
              res.message || 'Failed to load attribute values.',
            );
            return;
          }
          this.values.set(res.data ?? []);
        },
        error: (err) => {
          this.loadingValues.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load attribute values.',
          );
        },
      });
  }

  openAddType(): void {
    const maxOrder = this.types().reduce(
      (max, t) => Math.max(max, t.sortOrder ?? 0),
      0,
    );
    const data: AttributeTypeFormDialogData = {
      nextSortOrder: this.types().length > 0 ? maxOrder + 1 : 0,
    };
    const ref = this.dialog.open(AttributeTypeFormComponent, {
      width: '480px',
      maxWidth: '95vw',
      data,
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((created) => {
        if (created?._id) {
          this.loadTypes(created._id);
        }
      });
  }

  openEditType(typeItem: AttributeTypeItem, event: Event): void {
    event.stopPropagation();
    const data: AttributeTypeFormDialogData = { attributeType: typeItem };
    const ref = this.dialog.open(AttributeTypeFormComponent, {
      width: '480px',
      maxWidth: '95vw',
      data,
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((updated) => {
        if (updated?._id) {
          this.loadTypes(updated._id);
        }
      });
  }

  toggleTypeActive(typeItem: AttributeTypeItem, event: Event): void {
    event.stopPropagation();
    const nextActive = !typeItem.isActive;
    this.attributeService
      .setTypeActive(typeItem._id, nextActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(
              res.message || 'Failed to update attribute type status.',
            );
            return;
          }
          this.uiService.success(
            nextActive
              ? `${typeItem.name} activated.`
              : `${typeItem.name} deactivated.`,
          );
          this.loadTypes(typeItem._id);
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Failed to update attribute type status.',
          );
        },
      });
  }

  onValueQuickAdded(): void {
    const typeId = this.selectedTypeId();
    if (typeId) {
      this.loadValues(typeId);
    }
  }

  startEditValue(item: AttributeValueItem): void {
    this.editingValueId.set(item._id);
    this.editValueDraft.set(item.value);
  }

  cancelEditValue(): void {
    this.editingValueId.set(null);
    this.editValueDraft.set('');
  }

  saveEditValue(item: AttributeValueItem): void {
    const trimmed = this.editValueDraft().trim();
    if (!trimmed) {
      this.uiService.error('Value cannot be empty.');
      return;
    }

    const selected = this.selectedType();
    if (selected?.type === 'number' && !Number.isFinite(Number(trimmed))) {
      this.uiService.error('Value must be a valid number.');
      return;
    }

    this.savingEditValue.set(true);
    this.attributeService
      .updateValue(item._id, { value: trimmed })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.savingEditValue.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Failed to update value.');
            return;
          }
          this.editingValueId.set(null);
          this.uiService.success('Value updated.');
          const typeId = this.selectedTypeId();
          if (typeId) this.loadValues(typeId);
        },
        error: (err) => {
          this.savingEditValue.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to update value.',
          );
        },
      });
  }

  toggleValueActive(item: AttributeValueItem): void {
    const nextActive = !item.isActive;
    this.attributeService
      .setValueActive(item._id, nextActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(
              res.message || 'Failed to update value status.',
            );
            return;
          }
          this.uiService.success(
            nextActive
              ? `Value "${item.value}" activated.`
              : `Value "${item.value}" deactivated.`,
          );
          const typeId = this.selectedTypeId();
          if (typeId) this.loadValues(typeId);
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Failed to update value status.',
          );
        },
      });
  }

  moveValue(index: number, direction: -1 | 1): void {
    if (this.reordering()) return;
    const list = [...this.visibleValues()];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;

    const current = list[index];
    const target = list[targetIndex];

    // Reassign sequential sortOrder across visible list if two items share the same sortOrder
    const swapped = [...list];
    swapped[index] = target;
    swapped[targetIndex] = current;

    const updates = swapped
      .map((item, idx) => ({ item, nextOrder: idx }))
      .filter(({ item, nextOrder }) => item.sortOrder !== nextOrder)
      .map(({ item, nextOrder }) =>
        this.attributeService.updateValue(item._id, { sortOrder: nextOrder }),
      );

    if (updates.length === 0) return;

    this.reordering.set(true);
    forkJoin(updates)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.reordering.set(false);
          const typeId = this.selectedTypeId();
          if (typeId) this.loadValues(typeId);
        },
        error: (err) => {
          this.reordering.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to reorder values.',
          );
        },
      });
  }
}
