import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmDatePickerImports } from '@spartan-ng/helm/date-picker';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-date-picker-example-range',
  standalone: true,
  imports: [HlmDatePickerImports, FormsModule, HlmLabel],
  template: `
    <div class="flex flex-col gap-3 max-w-sm">
      <h4 hlmLabel class="px-1 font-semibold text-green-600 dark:text-green-400">
        Vacation Period
      </h4>
      <hlm-date-range-picker
        buttonId="vacation-range"
        [min]="minDate"
        [max]="maxDate"
        [autoCloseOnEndSelection]="true"
        class="border-green-200 focus-within:border-green-500"
      >
        <span>Select your travel dates</span>
      </hlm-date-range-picker>
      <p class="text-xs text-muted-foreground px-1 italic">
        Select both a start and an end date for your trip.
      </p>
    </div>
  `,
})
export class DatePickerExampleRange {
  public minDate = new Date(2023, 0, 1);
  public maxDate = new Date(2030, 11, 31);
}
