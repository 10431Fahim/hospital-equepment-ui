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
import { QuotationPrintData } from '../../../interfaces/common/billing-document.interface';
import { QuotationService } from '../../../services/common/quotation.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import { ButtonComponent } from '../../../shared/ui';

@Component({
  selector: 'app-quotation-print',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    ButtonComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './quotation-print.component.html',
  styleUrl: '../../billing/invoice-print/invoice-print.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuotationPrintComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly quotationService = inject(QuotationService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PrinterIcon = Printer;

  readonly loading = signal(false);
  readonly doc = signal<QuotationPrintData | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) {
      this.loading.set(true);
      this.quotationService
        .getPrintData(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.loading.set(false);
            if (res.success && res.data) {
              this.doc.set(res.data);
            } else {
              this.uiService.error(res.message || 'Could not load quotation.');
            }
          },
          error: () => {
            this.loading.set(false);
            this.uiService.error('Could not load quotation.');
          },
        });
    }
  }

  print(): void {
    window.print();
  }

  goBack(): void {
    this.router.navigate(['/sales/quotations']);
  }
}
