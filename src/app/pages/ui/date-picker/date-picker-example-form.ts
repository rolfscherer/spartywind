import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDatePickerImports } from '@spartan-ng/helm/date-picker';
import { HlmLabel } from '@spartan-ng/helm/label';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-date-picker-example-form',
  standalone: true,
  imports: [HlmDatePickerImports, ReactiveFormsModule, HlmButton, HlmLabel, JsonPipe],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-6 max-w-sm">
      <div class="flex flex-col gap-2">
        <label for="birthday" hlmLabel class="px-1 font-semibold text-blue-600 dark:text-blue-400">
          Booking Date
        </label>
        <hlm-date-picker
          buttonId="birthday"
          [min]="minDate"
          [max]="maxDate"
          formControlName="date"
          [autoCloseOnSelect]="true"
        >
          <span>Pick a date</span>
        </hlm-date-picker>
        <p class="text-xs text-muted-foreground px-1">
          Select a date for your upcoming reservation.
        </p>
      </div>

      <div class="flex flex-col gap-2">
        <button type="submit" hlmBtn [disabled]="form.invalid">Submit Booking</button>
      </div>

      @if (form.value.date) {
        <div
          class="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-xs font-mono border border-blue-100 dark:border-blue-800"
        >
          <span class="font-bold">Form Value:</span> {{ form.value | json }}
        </div>
      }
    </form>
  `,
})
export class DatePickerExampleForm {
  private readonly _formBuilder = inject(FormBuilder);

  public form = this._formBuilder.group({
    date: [null, Validators.required],
  });

  public minDate = new Date(2023, 0, 1);
  public maxDate = new Date(2030, 11, 31);

  submit() {
    console.log('Form submitted:', this.form.value);
  }
}
