import { Pipe, PipeTransform } from '@angular/core';
import { formatDateDMY } from '../../core/utils/money.util';

@Pipe({
  name: 'dateDmy',
  standalone: true,
})
export class DateDmyPipe implements PipeTransform {
  transform(value: Date | string | number | null | undefined): string {
    return formatDateDMY(value);
  }
}
