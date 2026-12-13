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
import { ActivatedRoute, Router } from '@angular/router';
import {
  ArrowLeft,
  LucideAngularModule,
  Plus,
  Save,
  Trash2,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { CreateQuotationPayload } from '../../../interfaces/common/billing-document.interface';
import { DoctorItem } from '../../../interfaces/common/doctor.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import {
  ProductItem,
  ProductVariantItem,
} from '../../../interfaces/common/product.interface';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { ProductService } from '../../../services/common/product.service';
import { QuotationService } from '../../../services/common/quotation.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

interface QuotationFormLine {
  product: string;
  variant: string;
  sizeLabel: string;
  quantity: number;
  unitPrice: number;
}

@Component({
  selector: 'app-quotation-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    DateInputComponent,
    SelectComponent,
    TakaPipe,
  ],
  templateUrl: './quotation-form.component.html',
  styleUrl: './quotation-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuotationFormComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly quotationService = inject(QuotationService);
  private readonly hospitalService = inject(HospitalService);
  private readonly doctorService = inject(DoctorService);
  private readonly productService = inject(ProductService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly Trash2Icon = Trash2;
  readonly SaveIcon = Save;

  readonly editId = signal<string | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly hospitals = signal<HospitalItem[]>([]);
  readonly doctors = signal<DoctorItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly variantsByProduct = signal<Record<string, ProductVariantItem[]>>({});
  readonly lines = signal<QuotationFormLine[]>([this.emptyLine()]);

  date = this.todayIso();
  validUntil = '';
  hospitalId = '';
  doctorId = '';
  patientName = '';
  patientId = '';
  note = '';

  readonly hospitalOptions = computed<SelectOption<string>[]>(() =>
    [...this.hospitals()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((h) => ({ value: h._id, label: h.shortName || h.name })),
  );

  readonly doctorOptions = computed<SelectOption<string>[]>(() =>
    [...this.doctors()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((d) => ({ value: d._id, label: d.name })),
  );

  readonly productOptions = computed<SelectOption<string>[]>(() =>
    [...this.products()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((p) => ({ value: p._id, label: p.name })),
  );

  readonly totalAmount = computed(() =>
    this.lines().reduce(
      (sum, l) => sum + Number(l.quantity || 0) * Number(l.unitPrice || 0),
      0,
    ),
  );

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.editId.set(id);
    this.loading.set(true);

    forkJoin({
      hospitals: this.hospitalService.getAllHospitals({ page: 1, pageSize: 200 }),
      doctors: this.doctorService.getAllDoctors({ page: 1, pageSize: 200 }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ hospitals, doctors, products }) => {
          this.hospitals.set(hospitals.data ?? []);
          this.doctors.set(doctors.data ?? []);
          this.products.set(products.data ?? []);
          if (id) {
            this.loadQuotation(id);
          } else {
            this.loading.set(false);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load reference data.');
        },
      });
  }

  private loadQuotation(id: string): void {
    this.quotationService
      .getQuotationById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            const q = res.data;
            this.date = q.date ? q.date.slice(0, 10) : this.todayIso();
            this.validUntil = q.validUntil ? q.validUntil.slice(0, 10) : '';
            this.hospitalId =
              typeof q.hospital === 'string' ? q.hospital : q.hospital?._id || '';
            this.doctorId = !q.doctor
              ? ''
              : typeof q.doctor === 'string'
                ? q.doctor
                : q.doctor._id;
            this.patientName = q.patientName || '';
            this.patientId = q.patientId || '';
            this.note = q.note || '';
            this.lines.set(
              (q.lines ?? []).map((l) => {
                const productId =
                  typeof l.product === 'string' ? l.product : l.product?._id || '';
                if (productId) {
                  this.loadVariants(productId);
                }
                return {
                  product: productId,
                  variant: !l.variant
                    ? ''
                    : typeof l.variant === 'string'
                      ? l.variant
                      : l.variant._id,
                  sizeLabel: l.sizeLabel || '',
                  quantity: Number(l.quantity || 1),
                  unitPrice: Number(l.unitPrice || 0),
                };
              }),
            );
          } else {
            this.uiService.error(res.message || 'Quotation not found.');
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load quotation.');
        },
      });
  }

  private loadVariants(productId: string): void {
    if (!productId || this.variantsByProduct()[productId]) return;
    this.productService
      .getVariantsByProduct(productId, { page: 1, pageSize: 200, isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.variantsByProduct.update((prev) => ({
            ...prev,
            [productId]: res.data ?? [],
          }));
        },
      });
  }

  getVariantOptions(productId: string): SelectOption<string>[] {
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.map((v) => ({
      value: v._id,
      label: v.sizeLabel || 'Default',
    }));
  }

  onProductChange(index: number, productId: string): void {
    const product = this.products().find((p) => p._id === productId);
    const defaultPrice = Number(product?.defaultSellingPrice ?? 0);
    if (productId) {
      this.loadVariants(productId);
    }
    this.lines.update((rows) =>
      rows.map((r, i) =>
        i === index
          ? {
              ...r,
              product: productId,
              variant: '',
              sizeLabel: '',
              unitPrice: defaultPrice,
            }
          : r,
      ),
    );
  }

  onVariantChange(index: number, variantId: string): void {
    const line = this.lines()[index];
    const variants = this.variantsByProduct()[line?.product ?? ''] ?? [];
    const variant = variants.find((v) => v._id === variantId);
    this.lines.update((rows) =>
      rows.map((r, i) =>
        i === index
          ? {
              ...r,
              variant: variantId,
              sizeLabel: variant?.sizeLabel || '',
            }
          : r,
      ),
    );
  }

  updateLine(index: number, patch: Partial<QuotationFormLine>): void {
    this.lines.update((rows) =>
      rows.map((r, i) => (i === index ? { ...r, ...patch } : r)),
    );
  }

  addLine(): void {
    this.lines.update((rows) => [...rows, this.emptyLine()]);
  }

  removeLine(index: number): void {
    if (this.lines().length <= 1) return;
    this.lines.update((rows) => rows.filter((_, i) => i !== index));
  }

  save(): void {
    if (!this.hospitalId) {
      this.uiService.info('Please select a hospital.');
      return;
    }
    const validLines = this.lines().filter((l) => l.product && l.quantity > 0);
    if (!validLines.length) {
      this.uiService.info('Add at least one product line.');
      return;
    }

    const payload: CreateQuotationPayload = {
      date: this.date || undefined,
      validUntil: this.validUntil || null,
      hospital: this.hospitalId,
      doctor: this.doctorId || null,
      patientName: this.patientName.trim() || undefined,
      patientId: this.patientId.trim() || undefined,
      note: this.note.trim() || undefined,
      lines: validLines.map((l) => ({
        product: l.product,
        variant: l.variant || null,
        sizeLabel: l.sizeLabel || undefined,
        quantity: Math.max(1, Math.floor(Number(l.quantity) || 1)),
        unitPrice: Math.max(0, Math.round(Number(l.unitPrice) || 0)),
      })),
    };

    this.saving.set(true);
    const id = this.editId();
    const req$ = id
      ? this.quotationService.updateQuotation(id, payload)
      : this.quotationService.addQuotation(payload);

    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.uiService.success(id ? 'Quotation updated.' : 'Quotation saved.');
          this.router.navigate(['/sales/quotations']);
        } else {
          this.uiService.error(res.message || 'Could not save quotation.');
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Could not save quotation.',
        );
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/sales/quotations']);
  }

  private emptyLine(): QuotationFormLine {
    return {
      product: '',
      variant: '',
      sizeLabel: '',
      quantity: 1,
      unitPrice: 0,
    };
  }

  private todayIso(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
}
