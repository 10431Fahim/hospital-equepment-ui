import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewChild,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Camera,
  CameraOff,
  LucideAngularModule,
  QrCode,
  Search,
  X,
} from 'lucide-angular';
import { ButtonComponent } from '../button/button.component';

interface DetectedBarcode {
  rawValue?: string;
}

interface BarcodeDetectorInstance {
  detect(source: HTMLVideoElement): Promise<DetectedBarcode[]>;
}

interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorInstance;
  getSupportedFormats?: () => Promise<string[]>;
}

interface ZxingControls {
  stop: () => void;
}

interface ZxingReader {
  decodeFromVideoElement(
    video: HTMLVideoElement,
    callback: (
      result: { getText(): string } | undefined,
      error: unknown,
    ) => void,
  ): Promise<ZxingControls>;
}

const DEFAULT_FORMATS = [
  'code_128',
  'code_39',
  'ean_13',
  'ean_8',
  'qr_code',
  'upc_a',
  'upc_e',
  'data_matrix',
];

@Component({
  selector: 'app-barcode-scanner',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, ButtonComponent],
  templateUrl: './barcode-scanner.component.html',
  styleUrl: './barcode-scanner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarcodeScannerComponent implements AfterViewInit, OnDestroy {
  @Input() title = 'Scan barcode or QR';
  @Input() autoStart = true;
  @Input() stopOnScan = true;
  @Output() scanned = new EventEmitter<string>();
  @Output() closed = new EventEmitter<void>();

  @ViewChild('videoEl') videoRef?: ElementRef<HTMLVideoElement>;

  readonly CameraIcon = Camera;
  readonly CameraOffIcon = CameraOff;
  readonly QrCodeIcon = QrCode;
  readonly SearchIcon = Search;
  readonly XIcon = X;

  readonly scanning = signal(false);
  readonly errorMessage = signal('');
  readonly engineLabel = signal('');
  manualCode = '';

  private stream: MediaStream | null = null;
  private rafId: number | null = null;
  private zxingControls: ZxingControls | null = null;
  private lastScannedCode = '';
  private lastScannedAt = 0;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (this.autoStart) {
      void this.startCamera();
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.stopCamera();
  }

  async startCamera(): Promise<void> {
    this.stopCamera();
    this.errorMessage.set('');

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      this.errorMessage.set(
        'Camera access is not available in this browser. Enter the barcode manually below.',
      );
      return;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });

      if (this.destroyed) {
        this.stopCamera();
        return;
      }

      const video = this.videoRef?.nativeElement;
      if (!video) {
        return;
      }

      video.srcObject = this.stream;
      await video.play();
      this.scanning.set(true);

      const detectorCtor = (
        window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }
      ).BarcodeDetector;

      if (detectorCtor) {
        await this.startNativeDetector(video, detectorCtor);
      } else {
        await this.startZxingFallback(video);
      }
    } catch {
      this.stopCamera();
      this.errorMessage.set(
        'Could not open camera. Check camera permissions or enter the barcode manually below.',
      );
    }
  }

  stopCamera(): void {
    this.scanning.set(false);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.zxingControls) {
      try {
        this.zxingControls.stop();
      } catch {
        // Ignore stop errors
      }
      this.zxingControls = null;
    }
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    const video = this.videoRef?.nativeElement;
    if (video) {
      video.srcObject = null;
    }
  }

  submitManualCode(): void {
    const trimmed = this.manualCode.trim();
    if (!trimmed) {
      return;
    }
    this.manualCode = '';
    this.emitCode(trimmed);
  }

  close(): void {
    this.stopCamera();
    this.closed.emit();
  }

  private async startNativeDetector(
    video: HTMLVideoElement,
    DetectorCtor: BarcodeDetectorConstructor,
  ): Promise<void> {
    this.engineLabel.set('Native BarcodeDetector');
    let formats = DEFAULT_FORMATS;
    if (DetectorCtor.getSupportedFormats) {
      try {
        const supported = await DetectorCtor.getSupportedFormats();
        if (supported.length > 0) {
          formats = DEFAULT_FORMATS.filter((f) => supported.includes(f));
          if (formats.length === 0) {
            formats = supported;
          }
        }
      } catch {
        formats = DEFAULT_FORMATS;
      }
    }

    const detector = new DetectorCtor({ formats });
    const tick = async () => {
      if (!this.scanning() || this.destroyed) {
        return;
      }
      if (video.readyState >= 2) {
        try {
          const barcodes = await detector.detect(video);
          const first = barcodes.find((b) => Boolean(b.rawValue?.trim()));
          if (first?.rawValue) {
            this.emitCode(first.rawValue.trim());
            if (!this.scanning()) {
              return;
            }
          }
        } catch {
          // Ignore single-frame detection errors
        }
      }
      this.rafId = requestAnimationFrame(() => {
        void tick();
      });
    };

    this.rafId = requestAnimationFrame(() => {
      void tick();
    });
  }

  private async startZxingFallback(video: HTMLVideoElement): Promise<void> {
    try {
      const zxingPackage = '@zxing/browser';
      const mod = (await import(/* @vite-ignore */ zxingPackage)) as {
        BrowserMultiFormatReader?: new () => ZxingReader;
      };
      if (!mod.BrowserMultiFormatReader) {
        throw new Error('BrowserMultiFormatReader unavailable');
      }
      this.engineLabel.set('ZXing scanner');
      const reader = new mod.BrowserMultiFormatReader();
      this.zxingControls = await reader.decodeFromVideoElement(
        video,
        (result) => {
          const text = result?.getText()?.trim();
          if (text) {
            this.emitCode(text);
          }
        },
      );
    } catch {
      this.stopCamera();
      this.errorMessage.set(
        'Camera barcode decoding is not supported in this browser. Enter the barcode manually below.',
      );
    }
  }

  private emitCode(code: string): void {
    const now = Date.now();
    if (code === this.lastScannedCode && now - this.lastScannedAt < 1500) {
      return;
    }
    this.lastScannedCode = code;
    this.lastScannedAt = now;
    if (this.stopOnScan) {
      this.stopCamera();
    }
    this.scanned.emit(code);
  }
}
