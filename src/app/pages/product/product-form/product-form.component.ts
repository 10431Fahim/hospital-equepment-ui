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
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule, Save } from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import {
  AttributeTypeItem,
  AttributeTypeSummary,
} from '../../../interfaces/common/attribute.interface';
import { CategoryItem } from '../../../interfaces/common/category.interface';
import {
  ProductItem,
  SaveProductPayload,
} from '../../../interfaces/common/product.interface';
import { UnitItem } from '../../../interfaces/common/setup.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { CategoryService } from '../../../services/common/category.service';
import { ProductService } from '../../../services/common/product.service';
import { SetupService } from '../../../services/common/setup.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  FileUploadComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { ProductVariantsComponent } from '../product-variants/product-variants.component';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    FileUploadComponent,
    BadgeComponent,
    ProductVariantsComponent,
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly attributeService = inject(AttributeService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly SaveIcon = Save;

  readonly productId = signal<string>('');
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly product = signal<ProductItem | null>(null);
  readonly categories = signal<CategoryItem[]>([]);
  readonly attributeTypes = signal<AttributeTypeItem[]>([]);
  readonly units = signal<UnitItem[]>([]);
  readonly selectedCategoryId = signal<string>('');
  readonly selectedSubCategoryId = signal<string>('');
  readonly photoAttachments = signal<AttachmentItem[]>([]);

  readonly isEditMode = computed(() => Boolean(this.productId()));

  readonly canSave = computed(() =>
    this.isEditMode()
      ? this.permissionService.can('products', 'edit')
      : this.permissionService.can('products', 'create'),
  );

  readonly topCategoryOptions = computed<SelectOption<string>[]>(() =>
    this.categories()
      .filter((c) => !c.parent && (c.isActive || c._id === this.selectedCategoryId()))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((c) => ({
        label: c.isActive ? c.name : `${c.name} (Inactive)`,
        value: c._id,
      })),
  );

  readonly subCategoryOptions = computed<SelectOption<string>[]>(() => {
    const parentId = this.selectedCategoryId();
    if (!parentId) return [];
    const currentSubId = this.selectedSubCategoryId();
    return this.categories()
      .filter((c) => {
        const pId =
          typeof c.parent === 'object' && c.parent !== null
            ? c.parent._id
            : typeof c.parent === 'string'
              ? c.parent
              : '';
        return pId === parentId && (c.isActive || c._id === currentSubId);
      })
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((c) => ({
        label: c.isActive ? c.name : `${c.name} (Inactive)`,
        value: c._id,
      }));
  });

  readonly unitOptions = computed<SelectOption<string>[]>(() => {
    const activeUnits = this.units()
      .filter((u) => u.isActive)
      .sort((a, b) => a.name.localeCompare(b.name));

    const currentUnit = this.form.controls.unit.value;
    const options: SelectOption<string>[] = activeUnits.map((u) => ({
      label: u.shortName ? `${u.name} (${u.shortName})` : u.name,
      value: u.name,
    }));

    if (options.length === 0) {
      options.push({ label: 'piece', value: 'piece' });
    }

    if (currentUnit && !options.some((o) => o.value === currentUnit)) {
      options.unshift({ label: currentUnit, value: currentUnit });
    }

    return options;
  });

  readonly serialTrackingOptions: SelectOption<string>[] = [
    { label: 'Use category default', value: '' },
    { label: 'Enabled (track serial per unit)', value: 'true' },
    { label: 'Disabled', value: 'false' },
  ];

  readonly activeCategoryAttributes = computed<AttributeTypeSummary[]>(() => {
    const cats = this.categories();
    const attrMap = new Map(this.attributeTypes().map((a) => [a._id, a]));
    const cat = cats.find((c) => c._id === this.selectedCategoryId());
    const subCat = cats.find((c) => c._id === this.selectedSubCategoryId());

    const collected = new Map<string, AttributeTypeSummary>();
    const addFromCategory = (item?: CategoryItem) => {
      if (!item) return;
      for (const attr of item.attributes ?? []) {
        if (typeof attr === 'string') {
          const resolved = attrMap.get(attr);
          if (resolved) {
            collected.set(resolved._id, resolved);
          }
        } else if (attr && attr._id) {
          collected.set(attr._id, attr);
        }
      }
    };

    addFromCategory(cat);
    addFromCategory(subCat);
    return Array.from(collected.values());
  });

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]],
    code: ['', [Validators.maxLength(64)]],
    category: ['', [Validators.required]],
    subCategory: [''],
    brand: ['', [Validators.maxLength(120)]],
    model: ['', [Validators.maxLength(120)]],
    unit: ['piece', [Validators.maxLength(40)]],
    defaultSellingPrice: [0, [Validators.min(0)]],
    reorderLevel: [0, [Validators.min(0)]],
    serialTracking: [''],
    note: ['', [Validators.maxLength(1000)]],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) {
      this.productId.set(id);
    }

    this.form.controls.category.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((catId) => {
        if (catId !== this.selectedCategoryId()) {
          this.selectedCategoryId.set(catId);
          this.selectedSubCategoryId.set('');
          this.form.controls.subCategory.setValue('', { emitEvent: false });
        }
      });

    this.form.controls.subCategory.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((subId) => {
        this.selectedSubCategoryId.set(subId);
      });

    this.loadLookups(id);
  }

  private loadLookups(productId: string): void {
    this.loading.set(true);
    forkJoin({
      categories: this.categoryService.getAllCategories({ page: 1, pageSize: 200 }),
      attributes: this.attributeService.getAllTypes({ page: 1, pageSize: 200 }),
      units: this.setupService.getUnits({ page: 1, pageSize: 200 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ categories, attributes, units }) => {
          this.categories.set(categories.data ?? []);
          this.attributeTypes.set(attributes.data ?? []);
          this.units.set(units.data ?? []);

          if (productId) {
            this.loadProduct(productId);
          } else {
            this.loading.set(false);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load product setup options.');
        },
      });
  }

  private loadProduct(id: string): void {
    this.productService
      .getProductById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (!res.success || !res.data) {
            this.uiService.error(res.message || 'Product not found.');
            this.goBack();
            return;
          }
          this.applyProduct(res.data);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load product.');
          this.goBack();
        },
      });
  }

  private applyProduct(item: ProductItem): void {
    this.product.set(item);
    const catId =
      typeof item.category === 'string'
        ? item.category
        : item.category?._id || '';
    const subId =
      typeof item.subCategory === 'string'
        ? item.subCategory
        : item.subCategory?._id || '';

    this.selectedCategoryId.set(catId);
    this.selectedSubCategoryId.set(subId);

    this.form.patchValue(
      {
        name: item.name ?? '',
        code: item.code ?? '',
        category: catId,
        subCategory: subId,
        brand: item.brand ?? '',
        model: item.model ?? '',
        unit: item.unit || 'piece',
        defaultSellingPrice: item.defaultSellingPrice ?? 0,
        reorderLevel: item.reorderLevel ?? 0,
        serialTracking:
          item.serialTracking === true
            ? 'true'
            : item.serialTracking === false
              ? 'false'
              : '',
        note: item.note ?? '',
      },
      { emitEvent: false },
    );

    if (item.photo) {
      this.photoAttachments.set([
        {
          _id: item._id,
          url: item.photo,
          originalName: `${item.name} photo`,
          mimeType: 'image/jpeg',
          size: 0,
        },
      ]);
    } else {
      this.photoAttachments.set([]);
    }
  }

  onPhotoChange(attachments: AttachmentItem[]): void {
    this.photoAttachments.set(attachments);
  }

  getError(
    controlName: 'name' | 'category' | 'defaultSellingPrice' | 'reorderLevel',
  ): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.invalid || (!ctrl.touched && !this.submitted())) {
      return '';
    }
    if (ctrl.hasError('required')) {
      return controlName === 'name'
        ? 'Product name is required.'
        : 'Select a category.';
    }
    if (ctrl.hasError('min')) {
      return controlName === 'defaultSellingPrice'
        ? 'Default selling price must be 0 or more.'
        : 'Reorder level must be 0 or more.';
    }
    if (ctrl.hasError('maxlength')) {
      return 'Value is too long.';
    }
    return 'Invalid value.';
  }

  save(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const serialTracking =
      v.serialTracking === 'true'
        ? true
        : v.serialTracking === 'false'
          ? false
          : null;

    const payload: SaveProductPayload = {
      name: v.name.trim(),
      category: v.category,
      subCategory: v.subCategory ? v.subCategory : null,
      brand: v.brand.trim(),
      model: v.model.trim(),
      unit: v.unit.trim() || 'piece',
      defaultSellingPrice: Math.round(Number(v.defaultSellingPrice) || 0),
      reorderLevel: Math.round(Number(v.reorderLevel) || 0),
      photo: this.photoAttachments()[0]?.url || '',
      note: v.note.trim(),
      serialTracking,
    };

    if (v.code.trim()) {
      payload.code = v.code.trim();
    }

    this.saving.set(true);
    const id = this.productId();
    const req$ = id
      ? this.productService.updateProduct(id, payload)
      : this.productService.createProduct(payload);

    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || 'Could not save product.');
          return;
        }
        this.uiService.success(
          res.message || (id ? 'Product updated.' : 'Product created.'),
        );
        if (!id && res.data._id) {
          this.router.navigate(['/setup/products', res.data._id], {
            replaceUrl: true,
          });
        } else {
          this.applyProduct(res.data);
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || 'Could not save product.');
      },
    });
  }

  toggleActive(): void {
    const current = this.product();
    if (!current) return;

    if (current.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate product',
          message: `Deactivate "${current.name}"? It will no longer appear in new purchases or cases.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(current._id, false);
          }
        });
      return;
    }

    this.applySetActive(current._id, true);
  }

  private applySetActive(id: string, isActive: boolean): void {
    this.productService
      .setProductActive(id, isActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.uiService.success(
              res.message ||
                (isActive ? 'Product activated.' : 'Product deactivated.'),
            );
            this.product.set(res.data);
          } else {
            this.uiService.error(
              res.message || 'Could not update product status.',
            );
          }
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not update product status.',
          );
        },
      });
  }

  goBack(): void {
    this.router.navigate(['/setup/products']);
  }
}
