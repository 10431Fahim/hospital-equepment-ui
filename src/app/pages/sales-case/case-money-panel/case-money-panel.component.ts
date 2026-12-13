import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  CaseCalculationResult,
  HospitalChargeMode,
} from '../../../core/utils/case-calculation.util';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import { InputComponent } from '../../../shared/ui';

@Component({
  selector: 'app-case-money-panel',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputComponent, TakaPipe],
  templateUrl: './case-money-panel.component.html',
  styleUrl: './case-money-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseMoneyPanelComponent {
  @Input({ required: true }) moneyGroup!: FormGroup;
  @Input({ required: true }) calcResult!: CaseCalculationResult;
  @Input() hospitalHasSpecialDiscount = false;
  @Input() canSeeProfit = false;

  readonly chargeModes: ReadonlyArray<{ label: string; value: HospitalChargeMode }> = [
    { label: 'Percent (%)', value: 'percent' },
    { label: 'Fixed (৳)', value: 'fixed' },
    { label: 'Manual (৳)', value: 'manual' },
  ];

  get currentChargeMode(): HospitalChargeMode {
    return (this.moneyGroup.get('hospitalChargeMode')?.value as HospitalChargeMode) ?? 'percent';
  }

  get specialDiscountEnabled(): boolean {
    return Boolean(this.moneyGroup.get('specialDiscountEnabled')?.value);
  }

  setChargeMode(mode: HospitalChargeMode): void {
    this.moneyGroup.get('hospitalChargeMode')?.setValue(mode);
    if (mode === 'manual' && this.calcResult) {
      // Pre-fill manual amount with current calculated charge if switching from percent
      const currentVal = Number(this.moneyGroup.get('hospitalChargeValue')?.value ?? 0);
      if (this.currentChargeMode !== 'manual' && currentVal <= 100) {
        this.moneyGroup.get('hospitalChargeValue')?.setValue(this.calcResult.hospitalChargeAmount);
      }
    }
  }

  onToggleSpecialDiscount(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.moneyGroup.get('specialDiscountEnabled')?.setValue(checked);
  }

  numValue(controlName: string): number {
    const val = Number(this.moneyGroup.get(controlName)?.value ?? 0);
    return Number.isFinite(val) ? val : 0;
  }
}
