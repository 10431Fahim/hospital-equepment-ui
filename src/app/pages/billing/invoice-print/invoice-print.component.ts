import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule, Printer } from 'lucide-angular';
import { BillingPrintData } from '../../../interfaces/common/billing-document.interface';
import { BillingDocumentService } from '../../../services/common/billing-document.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import { ButtonComponent } from '../../../shared/ui';

@Component({
  selector: 'app-invoice-print',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    ButtonComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './invoice-print.component.html',
  styleUrl: './invoice-print.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicePrintComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly billingDocumentService = inject(BillingDocumentService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PrinterIcon = Printer;

  readonly loading = signal(false);
  readonly doc = signal<BillingPrintData | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) {
      this.loadPrintData(id);
    }
  }

  private loadPrintData(id: string): void {
    this.loading.set(true);
    this.billingDocumentService
      .getPrintData(id, true)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.doc.set(res.data);
          } else {
            this.uiService.error(res.message || 'Could not load invoice.');
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load invoice.');
        },
      });
  }

  print(): void {
    window.print();
  }

  goBack(): void {
    const caseId = this.doc()?.case?._id;
    if (caseId) {
      this.router.navigate(['/sales/cases', caseId]);
    } else {
      this.router.navigate(['/sales/cases']);
    }
  }

  getTechnicianList(d: BillingPrintData): string {
    const names = (d.case.technicians ?? []).map((t) => t.name).filter(Boolean);
    return names.length ? names.join(', ') : '—';
  }
}
