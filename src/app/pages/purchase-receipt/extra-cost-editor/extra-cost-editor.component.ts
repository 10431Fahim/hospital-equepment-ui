import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { LucideAngularModule, Plus, Trash2 } from 'lucide-angular';
import {
  CostAllocationMethod,
  ExtraCostPaidTo,
  ExtraCostType,
} from '../../../interfaces/common/purchase-receipt.interface';
import {
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { createExtraCostFormGroup } from '../purchase-receipt.utils';

@Component({
  selector: 'app-extra-cost-editor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './extra-cost-editor.component.html',
  styleUrl: './extra-cost-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExtraCostEditorComponent {
  private readonly fb = inject(FormBuilder);

  @Input({ required: true }) parentForm!: FormGroup;
  @Input() submitted = false;
  @Output() changed = new EventEmitter<void>();

  readonly PlusIcon = Plus;
  readonly Trash2Icon = Trash2;

  readonly extraCostTypeOptions: SelectOption<ExtraCostType>[] = [
    { label: 'Freight', value: 'freight' },
    { label: 'Customs / duty', value: 'customs' },
    { label: 'Clearing', value: 'clearing' },
    { label: 'Bank charge', value: 'bank-charge' },
    { label: 'Other', value: 'other' },
  ];

  readonly paidToOptions: SelectOption<ExtraCostPaidTo>[] = [
    { label: 'Other party', value: 'other' },
    { label: 'Supplier', value: 'supplier' },
  ];

  readonly allocationMethodOptions: SelectOption<CostAllocationMethod>[] = [
    { label: 'Share by value (line amount)', value: 'value' },
    { label: 'Share by quantity', value: 'quantity' },
  ];

  get extraCostsArray(): FormArray<FormGroup> {
    return this.parentForm.get('extraCosts') as FormArray<FormGroup>;
  }

  addExtraCost(): void {
    this.extraCostsArray.push(createExtraCostFormGroup(this.fb));
    this.changed.emit();
  }

  removeExtraCost(index: number): void {
    this.extraCostsArray.removeAt(index);
    this.changed.emit();
  }

  onValueChanged(): void {
    this.changed.emit();
  }

  extraCostError(row: FormGroup, controlName: 'type' | 'amount'): string {
    const ctrl = row.controls[controlName];
    if (!ctrl || !ctrl.errors || (!ctrl.touched && !this.submitted)) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    if (ctrl.errors['min']) {
      return 'Must be 0 or more';
    }
    if (ctrl.errors['pattern']) {
      return 'Whole Taka only';
    }
    return 'Invalid value';
  }
}
