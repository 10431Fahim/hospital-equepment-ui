import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Download, LucideAngularModule, Upload } from 'lucide-angular';
import { ImportType } from '../../../interfaces/common/import.interface';
import { ImportService } from '../../../services/common/import.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent, PageHeaderComponent } from '../../../shared/ui';

interface ImportCardConfig {
  type: ImportType;
  title: string;
  description: string;
  details: string;
}

@Component({
  selector: 'app-import-hub',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
  ],
  templateUrl: './import-hub.component.html',
  styleUrl: './import-hub.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportHubComponent {
  private readonly router = inject(Router);
  private readonly importService = inject(ImportService);
  private readonly uiService = inject(UiService);

  readonly UploadIcon = Upload;
  readonly DownloadIcon = Download;

  readonly downloadingType = signal<ImportType | null>(null);

  readonly cards: ImportCardConfig[] = [
    {
      type: 'sales-sheet',
      title: 'Sales sheets',
      description:
        'Import hospital sales workbooks as cases. One hospital per sheet, header in row 6, data from row 7.',
      details:
        'Skips empty and total rows, highlights doubtful dates for day/month swap, and previews errors before saving.',
    },
    {
      type: 'opening-balances',
      title: 'Opening balances',
      description:
        'Set starting due or advance balances for hospitals, doctors, technicians, and suppliers.',
      details:
        'Matches each party by name and type, lets you fix unmatched parties inline, and updates opening balances.',
    },
    {
      type: 'opening-stock',
      title: 'Opening stock',
      description:
        'Import initial product lots, quantities, unit costs, expiry dates, and warehouse locations.',
      details:
        'Validates products, variants, warehouses, and duplicate lot numbers before creating stock lots.',
    },
  ];

  startImport(type: ImportType): void {
    void this.router.navigate(['/setup/import', type]);
  }

  downloadTemplate(type: ImportType): void {
    if (this.downloadingType()) {
      return;
    }
    this.downloadingType.set(type);
    this.importService.downloadTemplate(type).subscribe({
      next: () => {
        this.downloadingType.set(null);
        this.uiService.success('Template downloaded');
      },
      error: (err) => {
        this.downloadingType.set(null);
        this.uiService.error(
          err?.error?.message || 'Failed to download template',
        );
      },
    });
  }
}
