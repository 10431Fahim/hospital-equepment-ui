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
import { ActivatedRoute, Router } from '@angular/router';
import {
  AlertTriangle,
  ArrowLeft,
  FileText,
  LucideAngularModule,
  Pencil,
  Printer,
  RotateCcw,
  Wallet,
  XCircle,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { BillingDocumentType } from '../../../interfaces/common/billing-document.interface';
import { SalesCaseItem } from '../../../interfaces/common/sales-case.interface';
import { SalesReturnItem } from '../../../interfaces/common/sales-return.interface';
import { BillingDocumentService } from '../../../services/common/billing-document.service';
import { SalesCaseService } from '../../../services/common/sales-case.service';
import { SalesReturnService } from '../../../services/common/sales-return.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  SalesCaseCancelDialogComponent,
  SalesCaseCancelDialogResult,
} from '../sales-case-cancel-dialog/sales-case-cancel-dialog.component';
import {
  canCancelSalesCase,
  canEditSalesCase,
  getCaseCollectedByLabel,
  getCaseDoctorName,
  getCaseHospitalName,
  getCaseLineProductName,
  getCaseLineVariantLabel,
  getCaseNo,
  getCasePaymentStatus,
  getCaseTechnicianNames,
  getCaseWarningLabel,
} from '../sales-case.utils';

@Component({
  selector: 'app-sales-case-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './sales-case-detail.component.html',
  styleUrl: './sales-case-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesCaseDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly salesCaseService = inject(SalesCaseService);
  private readonly salesReturnService = inject(SalesReturnService);
  private readonly billingDocumentService = inject(BillingDocumentService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;
  readonly RotateCcwIcon = RotateCcw;
  readonly PrinterIcon = Printer;
  readonly FileTextIcon = FileText;
  readonly AlertTriangleIcon = AlertTriangle;
  readonly WalletIcon = Wallet;

  readonly caseId = signal('');
  readonly loading = signal(false);
  readonly printingDoc = signal<BillingDocumentType | null>(null);
  readonly salesCase = signal<SalesCaseItem | null>(null);
  readonly returns = signal<SalesReturnItem[]>([]);

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly canSeeProfit = computed(() => this.permissionService.canSeeProfit());
  readonly canEditPerm = computed(() =>
    this.permissionService.can('cases', 'edit'),
  );
  readonly canCancelPerm = computed(() =>
    this.permissionService.can('cases', 'cancel'),
  );
  readonly canCreatePerm = computed(() =>
    this.permissionService.can('cases', 'create'),
  );

  readonly canEdit = computed(() => {
    const c = this.salesCase();
    return Boolean(c && this.canEditPerm() && canEditSalesCase(c));
  });

  readonly canCancel = computed(() => {
    const c = this.salesCase();
    return Boolean(c && this.canCancelPerm() && canCancelSalesCase(c));
  });

  readonly canReturn = computed(() => {
    const c = this.salesCase();
    return Boolean(c && this.canCreatePerm() && c.status === 'posted');
  });

  readonly paymentStatus = computed(() => {
    const c = this.salesCase();
    return c ? getCasePaymentStatus(c) : null;
  });

  readonly canCollect = computed(() => {
    const c = this.salesCase();
    const pay = this.paymentStatus();
    return Boolean(
      c &&
        c.status === 'posted' &&
        pay &&
        pay.due > 0 &&
        this.permissionService.can('collectionsPayments', 'create'),
    );
  });

  readonly getCaseNo = getCaseNo;
  readonly getCaseHospitalName = getCaseHospitalName;
  readonly getCaseDoctorName = getCaseDoctorName;
  readonly getCaseTechnicianNames = getCaseTechnicianNames;
  readonly getCaseCollectedByLabel = getCaseCollectedByLabel;
  readonly getCaseLineProductName = getCaseLineProductName;
  readonly getCaseLineVariantLabel = getCaseLineVariantLabel;
  readonly getCaseWarningLabel = getCaseWarningLabel;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.caseId.set(id);
    if (id) {
      this.loadAll(id);
    }
  }

  loadAll(id: string): void {
    this.loading.set(true);
    forkJoin({
      caseRes: this.salesCaseService.getSalesCaseById(id),
      returnsRes: this.salesReturnService.getAllSalesReturns({
        case: id,
        page: 1,
        pageSize: 100,
      }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ caseRes, returnsRes }) => {
          if (caseRes.success && caseRes.data) {
            this.salesCase.set(caseRes.data);
          } else {
            this.uiService.error(caseRes.message || 'Sales case not found.');
          }
          this.returns.set(returnsRes.data ?? []);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load sales case details.');
        },
      });
  }

  goBack(): void {
    this.router.navigate(['/sales/cases']);
  }

  editCase(): void {
    this.router.navigate(['/sales/cases', this.caseId(), 'edit']);
  }

  openReturnForm(): void {
    this.router.navigate(['/sales/returns/new'], {
      queryParams: { caseId: this.caseId() },
    });
  }

  collectPayment(): void {
    const c = this.salesCase();
    if (!c) return;
    const hospitalId =
      typeof c.hospital === 'string' ? c.hospital : c.hospital?._id || '';
    void this.router.navigate(['/money/collections-payments/new'], {
      queryParams: {
        type: 'collect-hospital',
        partyId: hospitalId,
        documentId: c._id,
      },
    });
  }

  printDocument(type: BillingDocumentType): void {
    const id = this.caseId();
    if (!id || this.printingDoc()) return;
    this.printingDoc.set(type);
    this.billingDocumentService
      .generate(id, type)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.printingDoc.set(null);
          if (res.success && res.data?._id) {
            this.router.navigate(['/billing', type, res.data._id]);
          } else {
            this.uiService.error(
              res.message || `Could not generate ${type}.`,
            );
          }
        },
        error: (err) => {
          this.printingDoc.set(null);
          this.uiService.error(
            err?.error?.message || `Could not generate ${type}.`,
          );
        },
      });
  }

  cancelCase(): void {
    const c = this.salesCase();
    if (!c) return;
    const dialogRef = this.dialog.open<
      SalesCaseCancelDialogComponent,
      { itemLabel: string; subtitle?: string },
      SalesCaseCancelDialogResult
    >(SalesCaseCancelDialogComponent, {
      data: {
        itemLabel: getCaseNo(c),
        subtitle: getCaseHospitalName(c),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.salesCaseService
          .cancelSalesCase(c._id, result.reason)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Sales case cancelled.');
                this.loadAll(c._id);
              } else {
                this.uiService.error(res.message || 'Could not cancel case.');
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel case.',
              );
            },
          });
      });
  }

  cancelReturn(ret: SalesReturnItem): void {
    const dialogRef = this.dialog.open<
      SalesCaseCancelDialogComponent,
      {
        title: string;
        itemLabel: string;
        message: string;
        keepLabel: string;
        confirmLabel: string;
      },
      SalesCaseCancelDialogResult
    >(SalesCaseCancelDialogComponent, {
      data: {
        title: 'Cancel sales return',
        itemLabel: ret.creditNoteNo,
        message:
          'Cancelling reverses the stock return and credit note adjustment.',
        keepLabel: 'Keep return',
        confirmLabel: 'Cancel return',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.salesReturnService
          .cancelSalesReturn(ret._id, result.reason)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Sales return cancelled.');
                this.loadAll(this.caseId());
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel sales return.',
                );
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel sales return.',
              );
            },
          });
      });
  }

  getReturnQty(ret: SalesReturnItem): number {
    return (ret.lines ?? []).reduce((sum, l) => sum + Number(l.quantity || 0), 0);
  }
}
