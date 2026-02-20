import { Component } from '@angular/core';
import { HlmDatePickerImports } from '@spartan-ng/helm/date-picker';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-date-picker-example-default',
  standalone: true,
  imports: [HlmDatePickerImports, HlmLabel],
  template: `
    <div class="flex flex-col gap-3 max-w-sm">
      <label for="date" hlmLabel class="px-1 font-semibold">Date of birth</label>
      <hlm-date-picker buttonId="date" [min]="minDate" [max]="maxDate" [autoCloseOnSelect]="true">
        <span>Select your birth date</span>
      </hlm-date-picker>
      <p class="text-xs text-muted-foreground px-1">Please select a date between 2023 and 2030.</p>
    </div>
  `,
})
export class DatePickerExampleDefault {
  public minDate = new Date(2023, 0, 1);
  public maxDate = new Date(2030, 11, 31);
}
