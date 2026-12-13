import { Pipe, PipeTransform } from '@angular/core';
import { formatTaka } from '../../core/utils/money.util';

@Pipe({
  name: 'taka',
  standalone: true,
})
export class TakaPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return formatTaka(value);
  }
}
