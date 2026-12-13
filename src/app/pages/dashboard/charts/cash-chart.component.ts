import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  signal,
} from '@angular/core';
import { formatTaka } from '../../../core/utils/money.util';
import { MonthlyCashFlowPoint } from '../../../interfaces/common/dashboard.interface';

interface LineNode {
  point: MonthlyCashFlowPoint;
  x: number;
  inY: number;
  outY: number;
  inLabel: string;
  outLabel: string;
  slotX: number;
  slotWidth: number;
}

@Component({
  selector: 'app-cash-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="chart-card" aria-label="Monthly cash in versus cash out">
      <header class="chart-card__header">
        <div>
          <h2 class="chart-card__title">Cash in vs cash out</h2>
          @if (selectedPoint(); as sel) {
            <p class="chart-card__readout">
              <strong>{{ sel.label }}:</strong>
              In {{ formatMoney(sel.cashIn) }} · Out {{ formatMoney(sel.cashOut) }}
            </p>
          } @else {
            <p class="chart-card__subtitle">Tap any month to open cash flow</p>
          }
        </div>
        <div class="chart-legend">
          <span class="chart-legend__item">
            <span class="chart-legend__swatch chart-legend__swatch--in"></span>
            Cash in
          </span>
          <span class="chart-legend__item">
            <span class="chart-legend__swatch chart-legend__swatch--out"></span>
            Cash out
          </span>
        </div>
      </header>

      @if (points().length === 0) {
        <div class="chart-empty">No cash flow data in this period.</div>
      } @else {
        <div class="chart-scroll">
          <svg
            class="chart-svg"
            [attr.viewBox]="'0 0 ' + svgWidth() + ' ' + svgHeight"
            [style.minWidth.px]="svgWidth()"
            role="img"
            aria-label="Line chart of monthly cash in and cash out"
          >
            @for (tick of yTicks(); track tick.y) {
              <line
                [attr.x1]="padLeft"
                [attr.x2]="svgWidth() - padRight"
                [attr.y1]="tick.y"
                [attr.y2]="tick.y"
                class="chart-grid-line"
              />
              <text
                [attr.x]="padLeft - 6"
                [attr.y]="tick.y + 3"
                text-anchor="end"
                class="chart-axis-label"
              >
                {{ tick.label }}
              </text>
            }

            <line
              [attr.x1]="padLeft"
              [attr.x2]="svgWidth() - padRight"
              [attr.y1]="baselineY"
              [attr.y2]="baselineY"
              class="chart-baseline"
            />

            <!-- Lines -->
            <polyline
              [attr.points]="inPolyline()"
              fill="none"
              class="chart-line chart-line--in"
            />
            <polyline
              [attr.points]="outPolyline()"
              fill="none"
              class="chart-line chart-line--out"
            />

            <!-- Nodes and direct labels -->
            @for (node of nodes(); track node.point.month) {
              <g
                class="chart-node-group"
                tabindex="0"
                role="button"
                [attr.aria-label]="node.point.label + ' cash in ' + formatMoney(node.point.cashIn) + ' cash out ' + formatMoney(node.point.cashOut)"
                (mouseenter)="selectedPoint.set(node.point)"
                (focus)="selectedPoint.set(node.point)"
                (click)="onSelect(node.point)"
                (keydown.enter)="onSelect(node.point)"
              >
                <rect
                  [attr.x]="node.slotX"
                  [attr.y]="padTop"
                  [attr.width]="node.slotWidth"
                  [attr.height]="plotHeight + 24"
                  class="chart-hit-target"
                />

                <circle
                  [attr.cx]="node.x"
                  [attr.cy]="node.inY"
                  r="4"
                  class="chart-dot chart-dot--in"
                >
                  <title>{{ node.point.label }} Cash in: {{ formatMoney(node.point.cashIn) }}</title>
                </circle>
                @if (node.point.cashIn !== 0) {
                  <text
                    [attr.x]="node.x"
                    [attr.y]="node.inY - 7"
                    text-anchor="middle"
                    class="chart-value-label chart-value-label--in"
                  >
                    {{ node.inLabel }}
                  </text>
                }

                <circle
                  [attr.cx]="node.x"
                  [attr.cy]="node.outY"
                  r="4"
                  class="chart-dot chart-dot--out"
                >
                  <title>{{ node.point.label }} Cash out: {{ formatMoney(node.point.cashOut) }}</title>
                </circle>
                @if (node.point.cashOut !== 0) {
                  <text
                    [attr.x]="node.x"
                    [attr.y]="Math.abs(node.inY - node.outY) < 14 && node.outY >= node.inY ? node.outY + 13 : node.outY - 7"
                    text-anchor="middle"
                    class="chart-value-label chart-value-label--out"
                  >
                    {{ node.outLabel }}
                  </text>
                }

                <text
                  [attr.x]="node.x"
                  [attr.y]="svgHeight - 8"
                  text-anchor="middle"
                  class="chart-axis-label"
                >
                  {{ shortMonth(node.point.label) }}
                </text>
              </g>
            }
          </svg>
        </div>
      }
    </section>
  `,
  styles: [
    `
      .chart-card {
        background-color: var(--color-surface);
        border: var(--border-width) solid var(--color-border);
        border-radius: var(--radius);
        padding: var(--space-4);
      }

      .chart-card__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--space-3);
        flex-wrap: wrap;
        margin-bottom: var(--space-3);
      }

      .chart-card__title {
        margin: 0;
        font-size: 15px;
        font-weight: 600;
        color: var(--color-ink);
      }

      .chart-card__subtitle,
      .chart-card__readout {
        margin: 2px 0 0 0;
        font-size: 12px;
        color: var(--color-muted);
        font-variant-numeric: tabular-nums;
      }

      .chart-card__readout strong {
        color: var(--color-ink);
      }

      .chart-legend {
        display: inline-flex;
        align-items: center;
        gap: var(--space-3);
        font-size: 12px;
        color: var(--color-muted);
      }

      .chart-legend__item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .chart-legend__swatch {
        width: 12px;
        height: 3px;
        border-radius: 1px;
        display: inline-block;
      }

      .chart-legend__swatch--in {
        background-color: var(--color-positive);
      }

      .chart-legend__swatch--out {
        background-color: var(--color-danger);
      }

      .chart-scroll {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      .chart-svg {
        display: block;
        width: 100%;
        height: auto;
      }

      .chart-grid-line {
        stroke: var(--color-border);
        stroke-width: 1;
        stroke-dasharray: 2 3;
      }

      .chart-baseline {
        stroke: var(--color-border);
        stroke-width: 1;
      }

      .chart-axis-label {
        fill: var(--color-muted);
        font-size: 10px;
        font-variant-numeric: tabular-nums;
      }

      .chart-line {
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .chart-line--in {
        stroke: var(--color-positive);
      }

      .chart-line--out {
        stroke: var(--color-danger);
      }

      .chart-dot {
        stroke: var(--color-surface);
        stroke-width: 1.5;
      }

      .chart-dot--in {
        fill: var(--color-positive);
      }

      .chart-dot--out {
        fill: var(--color-danger);
      }

      .chart-value-label {
        font-size: 9px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }

      .chart-value-label--in {
        fill: var(--color-positive);
      }

      .chart-value-label--out {
        fill: var(--color-danger);
      }

      .chart-hit-target {
        fill: transparent;
      }

      .chart-node-group {
        cursor: pointer;
        outline: none;
      }

      .chart-node-group:hover .chart-hit-target,
      .chart-node-group:focus-visible .chart-hit-target {
        fill: rgba(31, 95, 91, 0.05);
      }

      .chart-empty {
        padding: var(--space-6) 0;
        text-align: center;
        font-size: 13px;
        color: var(--color-muted);
      }
    `,
  ],
})
export class CashChartComponent {
  readonly Math = Math;
  readonly points = signal<MonthlyCashFlowPoint[]>([]);
  readonly selectedPoint = signal<MonthlyCashFlowPoint | null>(null);

  @Input() set data(value: MonthlyCashFlowPoint[] | undefined | null) {
    this.points.set(Array.isArray(value) ? value : []);
    this.selectedPoint.set(null);
  }

  @Output() pointClick = new EventEmitter<MonthlyCashFlowPoint>();

  readonly padLeft = 44;
  readonly padRight = 14;
  readonly padTop = 20;
  readonly padBottom = 26;
  readonly svgHeight = 220;
  readonly plotHeight = this.svgHeight - this.padTop - this.padBottom;
  readonly baselineY = this.padTop + this.plotHeight;

  readonly svgWidth = computed(() => {
    const count = Math.max(1, this.points().length);
    return Math.max(460, this.padLeft + this.padRight + count * 48);
  });

  readonly maxValue = computed(() => {
    let max = 0;
    for (const p of this.points()) {
      max = Math.max(max, p.cashIn || 0, p.cashOut || 0);
    }
    return max > 0 ? max * 1.15 : 100;
  });

  readonly yTicks = computed(() => {
    const max = this.maxValue();
    return [0.25, 0.5, 0.75, 1].map((ratio) => ({
      y: Math.round(this.baselineY - ratio * this.plotHeight),
      label: this.formatCompact(max * ratio),
    }));
  });

  readonly nodes = computed<LineNode[]>(() => {
    const pts = this.points();
    if (!pts.length) {
      return [];
    }
    const plotW = this.svgWidth() - this.padLeft - this.padRight;
    const slotW = plotW / pts.length;
    const max = this.maxValue();

    return pts.map((point, index) => {
      const slotX = this.padLeft + index * slotW;
      const x = slotX + slotW / 2;
      const inVal = Math.max(0, point.cashIn || 0);
      const outVal = Math.max(0, point.cashOut || 0);
      const inY = this.baselineY - (inVal / max) * this.plotHeight;
      const outY = this.baselineY - (outVal / max) * this.plotHeight;

      return {
        point,
        x,
        inY,
        outY,
        inLabel: this.formatCompact(inVal),
        outLabel: this.formatCompact(outVal),
        slotX,
        slotWidth: slotW,
      };
    });
  });

  readonly inPolyline = computed(() =>
    this.nodes()
      .map((n) => `${n.x},${n.inY}`)
      .join(' '),
  );

  readonly outPolyline = computed(() =>
    this.nodes()
      .map((n) => `${n.x},${n.outY}`)
      .join(' '),
  );

  onSelect(point: MonthlyCashFlowPoint): void {
    this.selectedPoint.set(point);
    this.pointClick.emit(point);
  }

  formatMoney(value: number | undefined): string {
    return formatTaka(value ?? 0);
  }

  shortMonth(label: string): string {
    return label.split(' ')[0] || label;
  }

  private formatCompact(value: number): string {
    const abs = Math.abs(value);
    if (abs >= 10_000_000) {
      return `${(abs / 10_000_000).toFixed(1)}Cr`;
    }
    if (abs >= 100_000) {
      return `${(abs / 100_000).toFixed(1)}L`;
    }
    if (abs >= 1_000) {
      return `${Math.round(abs / 1_000)}K`;
    }
    return `${Math.round(abs)}`;
  }
}
