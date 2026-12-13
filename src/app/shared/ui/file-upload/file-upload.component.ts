import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import {
  Camera,
  ExternalLink,
  FileText,
  LucideAngularModule,
  Trash2,
  Upload,
} from 'lucide-angular';
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import { AttachmentService } from '../../../services/common/attachment.service';
import { UiService } from '../../../services/core/ui.service';

const DEFAULT_ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf';

const EXTENSION_TO_MIME: Record<string, string[]> = {
  '.jpg': ['image/jpeg'],
  '.jpeg': ['image/jpeg'],
  '.png': ['image/png'],
  '.webp': ['image/webp'],
  '.pdf': ['application/pdf'],
};

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileUploadComponent implements OnChanges {
  private readonly attachmentService = inject(AttachmentService);
  private readonly uiService = inject(UiService);

  @ViewChild('fileInput') private fileInput?: ElementRef<HTMLInputElement>;
  @ViewChild('cameraInput') private cameraInput?: ElementRef<HTMLInputElement>;

  @Input() label = 'Attachments';
  @Input() hint = '';
  @Input() accept = DEFAULT_ACCEPT;
  @Input() multiple = false;
  @Input() maxSizeMb = 10;
  @Input() existingAttachments: AttachmentItem[] = [];
  @Input() linkedModule?: string;
  @Input() linkedId?: string;
  @Input() capture: string | boolean = 'environment';
  @Input() disabled = false;

  @Output() attachmentsChange = new EventEmitter<AttachmentItem[]>();

  readonly UploadIcon = Upload;
  readonly CameraIcon = Camera;
  readonly FileTextIcon = FileText;
  readonly TrashIcon = Trash2;
  readonly ExternalLinkIcon = ExternalLink;

  readonly attachments = signal<AttachmentItem[]>([]);
  readonly uploading = signal(false);
  readonly dragOver = signal(false);
  readonly errorMessage = signal('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['existingAttachments']) {
      const incoming = Array.isArray(this.existingAttachments)
        ? this.existingAttachments.filter((item) => Boolean(item?.url))
        : [];
      this.attachments.set([...incoming]);
    }
  }

  get acceptsImages(): boolean {
    const tokens = this.getAcceptTokens();
    return (
      tokens.length === 0 ||
      tokens.some(
        (t) =>
          t.startsWith('image/') ||
          t === '.jpg' ||
          t === '.jpeg' ||
          t === '.png' ||
          t === '.webp',
      )
    );
  }

  get captureAttr(): string | null {
    if (this.capture === false || this.capture === 'false' || !this.acceptsImages) {
      return null;
    }
    if (this.capture === true || this.capture === '') {
      return 'environment';
    }
    return String(this.capture);
  }

  get displayHint(): string {
    if (this.hint.trim()) {
      return this.hint;
    }
    const typeLabel = this.acceptsPdfOnly()
      ? 'PDF'
      : this.acceptsImagesOnly()
        ? 'JPG, PNG, or WEBP'
        : 'JPG, PNG, WEBP, or PDF';
    return `${typeLabel} up to ${this.maxSizeMb} MB${this.multiple ? ' each' : ''}`;
  }

  openFilePicker(): void {
    if (this.disabled || this.uploading()) {
      return;
    }
    this.fileInput?.nativeElement.click();
  }

  openCameraPicker(): void {
    if (this.disabled || this.uploading()) {
      return;
    }
    this.cameraInput?.nativeElement.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const files = input?.files ? Array.from(input.files) : [];
    if (input) {
      input.value = '';
    }
    if (files.length > 0) {
      this.handleFiles(files);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    if (!this.disabled && !this.uploading()) {
      this.dragOver.set(true);
    }
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    if (this.disabled || this.uploading()) {
      return;
    }
    const files = event.dataTransfer?.files ? Array.from(event.dataTransfer.files) : [];
    if (files.length > 0) {
      this.handleFiles(this.multiple ? files : [files[0]]);
    }
  }

  confirmRemove(index: number): void {
    if (this.disabled || this.uploading()) {
      return;
    }
    const item = this.attachments()[index];
    if (!item) {
      return;
    }

    this.uiService
      .confirm({
        title: 'Remove attachment',
        message: `Remove "${item.originalName || 'this file'}"?`,
        confirmLabel: 'Remove',
        cancelLabel: 'Cancel',
        tone: 'danger',
      })
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        const next = this.attachments().filter((_, i) => i !== index);
        this.attachments.set(next);
        this.errorMessage.set('');
        this.attachmentsChange.emit(next);
      });
  }

  isImage(item: AttachmentItem): boolean {
    const mime = (item.mimeType || '').toLowerCase();
    if (mime.startsWith('image/')) {
      return true;
    }
    const url = (item.url || '').toLowerCase().split('?')[0];
    return /\.(jpg|jpeg|png|webp|gif|svg)$/.test(url);
  }

  resolveUrl(url: string): string {
    return this.attachmentService.resolveUrl(url);
  }

  formatSize(bytes: number): string {
    if (!bytes || bytes <= 0) {
      return '';
    }
    if (bytes < 1024) {
      return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  private handleFiles(selected: File[]): void {
    this.errorMessage.set('');
    const filesToProcess = this.multiple ? selected : [selected[0]];
    const maxBytes = this.maxSizeMb * 1024 * 1024;
    const errors: string[] = [];
    const validFiles: File[] = [];

    for (const file of filesToProcess) {
      if (!this.isFileTypeAllowed(file)) {
        errors.push(`"${file.name}" is not an allowed file type.`);
        continue;
      }
      if (file.size > maxBytes) {
        errors.push(`"${file.name}" exceeds the ${this.maxSizeMb} MB limit.`);
        continue;
      }
      validFiles.push(file);
    }

    if (errors.length > 0) {
      const msg = errors.join(' ');
      this.errorMessage.set(msg);
      this.uiService.error(msg);
      if (validFiles.length === 0) {
        return;
      }
    }

    this.uploading.set(true);
    this.attachmentService
      .upload(validFiles, {
        linkedModule: this.linkedModule,
        linkedId: this.linkedId,
      })
      .subscribe({
        next: (res) => {
          const uploaded = Array.isArray(res.data) ? res.data : [];
          const next = this.multiple
            ? [...this.attachments(), ...uploaded]
            : uploaded.slice(0, 1);
          this.attachments.set(next);
          this.uploading.set(false);
          this.attachmentsChange.emit(next);
        },
        error: (err) => {
          this.uploading.set(false);
          const msg =
            err?.error?.message ||
            'Upload failed. Check your connection and try again.';
          this.errorMessage.set(msg);
          this.uiService.error(msg);
        },
      });
  }

  private isFileTypeAllowed(file: File): boolean {
    const tokens = this.getAcceptTokens();
    if (tokens.length === 0) {
      return true;
    }

    const mime = (file.type || '').toLowerCase().trim();
    const ext = this.getFileExtension(file.name);

    for (const token of tokens) {
      if (token.startsWith('.')) {
        if (ext === token) {
          return true;
        }
        const mimesForExt = EXTENSION_TO_MIME[token] || [];
        if (mime && mimesForExt.includes(mime)) {
          return true;
        }
      } else if (token.endsWith('/*')) {
        const prefix = token.slice(0, -1);
        if (mime.startsWith(prefix)) {
          return true;
        }
      } else if (mime === token) {
        return true;
      } else if (!mime && ext) {
        const mimesForExt = EXTENSION_TO_MIME[ext] || [];
        if (mimesForExt.includes(token)) {
          return true;
        }
      }
    }

    return false;
  }

  private getAcceptTokens(): string[] {
    return (this.accept || '')
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }

  private getFileExtension(name: string): string {
    const idx = name.lastIndexOf('.');
    return idx >= 0 ? name.slice(idx).toLowerCase() : '';
  }

  private acceptsImagesOnly(): boolean {
    const tokens = this.getAcceptTokens();
    return (
      tokens.length > 0 &&
      tokens.every(
        (t) =>
          t.startsWith('image/') ||
          t === '.jpg' ||
          t === '.jpeg' ||
          t === '.png' ||
          t === '.webp',
      )
    );
  }

  private acceptsPdfOnly(): boolean {
    const tokens = this.getAcceptTokens();
    return (
      tokens.length > 0 &&
      tokens.every((t) => t === 'application/pdf' || t === '.pdf')
    );
  }
}
