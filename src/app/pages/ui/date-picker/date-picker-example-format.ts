import { Component } from '@angular/core';
import { HlmDatePickerImports, provideHlmDatePickerConfig } from '@spartan-ng/helm/date-picker';
import { HlmLabel } from '@spartan-ng/helm/label';
import { DateTime } from 'luxon';

@Component({
  selector: 'app-date-picker-example-format',
  standalone: true,
  imports: [HlmDatePickerImports, HlmLabel],
  providers: [
    // Global formatDate config for this component
    provideHlmDatePickerConfig({
      formatDate: (date: Date) => DateTime.fromJSDate(date).toFormat('dd/MM/yyyy'),
    }),
  ],
  template: `
    <div class="flex flex-col gap-3 max-w-sm">
      <label
        for="date-format"
        hlmLabel
        class="px-1 font-semibold text-purple-600 dark:text-purple-400"
      >
        Custom Format (Luxon)
      </label>
      <hlm-date-picker
        buttonId="date-format"
        [min]="minDate"
        [max]="maxDate"
        [formatDate]="customFormat"
      >
        <span>Pick a formatted date</span>
      </hlm-date-picker>
      <p class="text-xs text-muted-foreground px-1">
        This example uses Luxon for advanced date formatting (e.g., "MMMM dd, yyyy").
      </p>
    </div>
  `,
})
export class DatePickerExampleFormat {
  public minDate = new Date(2023, 0, 1);
  public maxDate = new Date(2030, 11, 31);

  /** Overrides global formatDate with a more descriptive one */
  public customFormat = (date: Date) => DateTime.fromJSDate(date).toFormat('MMMM dd, yyyy');
}
