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
import { MonthlySalesProfitPoint } from '../../../interfaces/common/dashboard.interface';

interface BarGroup {
  point: MonthlySalesProfitPoint;
  xCenter: number;
  salesX: number;
  salesY: number;
  salesH: number;
  salesLabel: string;
  profitX: number;
  profitY: number;
  profitH: number;
  profitLabel: string;
  profitNegative: boolean;
  barWidth: number;
  slotWidth: number;
  slotX: number;
}

@Component({
  selector: 'app-sales-profit-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="chart-card" aria-label="Monthly sales versus profit">
      <header class="chart-card__header">
        <div>
          <h2 class="chart-card__title">Monthly sales vs profit</h2>
          @if (selectedPoint(); as sel) {
            <p class="chart-card__readout">
              <strong>{{ sel.label }}:</strong>
              Sales {{ formatMoney(sel.sales) }}
              @if (sel.grossProfit !== undefined) {
                <span> · Gross profit {{ formatMoney(sel.grossProfit) }}</span>
              }
            </p>
          } @else {
            <p class="chart-card__subtitle">Tap any month to open the report</p>
          }
        </div>
        <div class="chart-legend">
          <span class="chart-legend__item">
            <span class="chart-legend__swatch chart-legend__swatch--sales"></span>
            Sales
          </span>
          @if (hasProfit()) {
            <span class="chart-legend__item">
              <span class="chart-legend__swatch chart-legend__swatch--profit"></span>
              Gross profit
            </span>
          }
        </div>
      </header>

      @if (points().length === 0) {
        <div class="chart-empty">No monthly sales data in this period.</div>
      } @else {
        <div class="chart-scroll">
          <svg
            class="chart-svg"
            [attr.viewBox]="'0 0 ' + svgWidth() + ' ' + svgHeight"
            [style.minWidth.px]="svgWidth()"
            role="img"
            aria-label="Bar chart of monthly sales and gross profit"
          >
            <!-- Baseline & horizontal guides -->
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

            <!-- Bar groups -->
            @for (bar of bars(); track bar.point.month) {
              <g
                class="chart-bar-group"
                tabindex="0"
                role="button"
                [attr.aria-label]="bar.point.label + ' sales ' + formatMoney(bar.point.sales)"
                (mouseenter)="selectedPoint.set(bar.point)"
                (focus)="selectedPoint.set(bar.point)"
                (click)="onSelect(bar.point)"
                (keydown.enter)="onSelect(bar.point)"
              >
                <rect
                  [attr.x]="bar.slotX"
                  [attr.y]="padTop"
                  [attr.width]="bar.slotWidth"
                  [attr.height]="plotHeight + 24"
                  class="chart-hit-target"
                />

                <!-- Sales bar -->
                <rect
                  [attr.x]="bar.salesX"
                  [attr.y]="bar.salesY"
                  [attr.width]="bar.barWidth"
                  [attr.height]="bar.salesH"
                  rx="2"
                  class="chart-bar chart-bar--sales"
                >
                  <title>{{ bar.point.label }} Sales: {{ formatMoney(bar.point.sales) }}</title>
                </rect>
                @if (bar.point.sales !== 0) {
                  <text
                    [attr.x]="bar.salesX + bar.barWidth / 2"
                    [attr.y]="bar.salesY - 4"
                    text-anchor="middle"
                    class="chart-value-label"
                  >
                    {{ bar.salesLabel }}
                  </text>
                }

                <!-- Profit bar (if visible) -->
                @if (hasProfit() && bar.point.grossProfit !== undefined) {
                  <rect
                    [attr.x]="bar.profitX"
                    [attr.y]="bar.profitY"
                    [attr.width]="bar.barWidth"
                    [attr.height]="bar.profitH"
                    rx="2"
                    class="chart-bar"
                    [class.chart-bar--profit]="!bar.profitNegative"
                    [class.chart-bar--loss]="bar.profitNegative"
                  >
                    <title>
                      {{ bar.point.label }} Gross profit: {{ formatMoney(bar.point.grossProfit) }}
                    </title>
                  </rect>
                  @if (bar.point.grossProfit !== 0) {
                    <text
                      [attr.x]="bar.profitX + bar.barWidth / 2"
                      [attr.y]="bar.profitNegative ? bar.profitY + bar.profitH + 10 : bar.profitY - 4"
                      text-anchor="middle"
                      class="chart-value-label"
                      [class.chart-value-label--loss]="bar.profitNegative"
                    >
                      {{ bar.profitLabel }}
                    </text>
                  }
                }

                <!-- Month label -->
                <text
                  [attr.x]="bar.xCenter"
                  [attr.y]="svgHeight - 8"
                  text-anchor="middle"
                  class="chart-axis-label"
                >
                  {{ shortMonth(bar.point.label) }}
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
        width: 10px;
        height: 10px;
        border-radius: 2px;
        display: inline-block;
      }

      .chart-legend__swatch--sales {
        background-color: var(--color-accent);
      }

      .chart-legend__swatch--profit {
        background-color: var(--color-positive);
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

      .chart-value-label {
        fill: var(--color-ink);
        font-size: 9px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }

      .chart-value-label--loss {
        fill: var(--color-danger);
      }

      .chart-hit-target {
        fill: transparent;
      }

      .chart-bar-group {
        cursor: pointer;
        outline: none;
      }

      .chart-bar-group:hover .chart-hit-target,
      .chart-bar-group:focus-visible .chart-hit-target {
        fill: rgba(31, 95, 91, 0.05);
      }

      .chart-bar--sales {
        fill: var(--color-accent);
      }

      .chart-bar--profit {
        fill: var(--color-positive);
      }

      .chart-bar--loss {
        fill: var(--color-danger);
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
export class SalesProfitChartComponent {
  readonly points = signal<MonthlySalesProfitPoint[]>([]);
  readonly selectedPoint = signal<MonthlySalesProfitPoint | null>(null);

  @Input() set data(value: MonthlySalesProfitPoint[] | undefined | null) {
    this.points.set(Array.isArray(value) ? value : []);
    this.selectedPoint.set(null);
  }

  @Output() pointClick = new EventEmitter<MonthlySalesProfitPoint>();

  readonly padLeft = 44;
  readonly padRight = 12;
  readonly padTop = 20;
  readonly padBottom = 26;
  readonly svgHeight = 220;
  readonly plotHeight = this.svgHeight - this.padTop - this.padBottom;
  readonly baselineY = this.padTop + this.plotHeight;

  readonly hasProfit = computed(() =>
    this.points().some((p) => p.grossProfit !== undefined),
  );

  readonly svgWidth = computed(() => {
    const count = Math.max(1, this.points().length);
    return Math.max(460, this.padLeft + this.padRight + count * 48);
  });

  readonly maxValue = computed(() => {
    let max = 0;
    for (const p of this.points()) {
      max = Math.max(max, Math.abs(p.sales || 0), Math.abs(p.grossProfit || 0));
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

  readonly bars = computed<BarGroup[]>(() => {
    const pts = this.points();
    if (!pts.length) {
      return [];
    }
    const plotW = this.svgWidth() - this.padLeft - this.padRight;
    const slotW = plotW / pts.length;
    const showProfit = this.hasProfit();
    const barW = showProfit
      ? Math.max(10, Math.min(18, (slotW - 14) / 2))
      : Math.max(14, Math.min(28, slotW - 16));
    const gap = showProfit ? 3 : 0;
    const max = this.maxValue();

    return pts.map((point, index) => {
      const slotX = this.padLeft + index * slotW;
      const xCenter = slotX + slotW / 2;
      const groupW = showProfit ? barW * 2 + gap : barW;
      const salesX = xCenter - groupW / 2;
      const salesVal = Math.max(0, point.sales || 0);
      const salesH = Math.max(salesVal > 0 ? 2 : 0, (salesVal / max) * this.plotHeight);
      const salesY = this.baselineY - salesH;

      const rawProfit = point.grossProfit ?? 0;
      const profitNegative = rawProfit < 0;
      const profitAbs = Math.abs(rawProfit);
      const profitH = Math.max(
        profitAbs > 0 ? 2 : 0,
        Math.min(this.plotHeight, (profitAbs / max) * this.plotHeight),
      );
      const profitX = salesX + barW + gap;
      const profitY = profitNegative ? this.baselineY : this.baselineY - profitH;

      return {
        point,
        xCenter,
        salesX,
        salesY,
        salesH,
        salesLabel: this.formatCompact(point.sales || 0),
        profitX,
        profitY,
        profitH,
        profitLabel: this.formatCompact(rawProfit),
        profitNegative,
        barWidth: barW,
        slotWidth: slotW,
        slotX,
      };
    });
  });

  onSelect(point: MonthlySalesProfitPoint): void {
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
    const sign = value < 0 ? '-' : '';
    const abs = Math.abs(value);
    if (abs >= 10_000_000) {
      return `${sign}${(abs / 10_000_000).toFixed(1)}Cr`;
    }
    if (abs >= 100_000) {
      return `${sign}${(abs / 100_000).toFixed(1)}L`;
    }
    if (abs >= 1_000) {
      return `${sign}${Math.round(abs / 1_000)}K`;
    }
    return `${sign}${Math.round(abs)}`;
  }
}
