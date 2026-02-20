import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-form-field-example-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    HlmFormFieldImports,
    HlmSelectImports,
    HlmInput,
    BrnSelectImports,
    HlmButton,
  ],
  template: `
    <form [formGroup]="form" class="space-y-6 max-w-sm">
      <hlm-form-field>
        <label hlmLabel for="form-name" class="font-semibold text-blue-600 dark:text-blue-400">
          Full Name
        </label>
        <input
          id="form-name"
          formControlName="name"
          class="w-full"
          hlmInput
          type="text"
          placeholder="e.g. John Doe"
        />
        <hlm-hint>Enter your legal name as it appears on your ID.</hlm-hint>
        <hlm-error>Your name is required.</hlm-error>
      </hlm-form-field>

      <hlm-form-field>
        <label hlmLabel for="form-fruit" class="font-semibold text-purple-600 dark:text-purple-400">
          Favorite Fruit
        </label>
        <brn-select
          id="form-fruit"
          class="inline-block w-full"
          placeholder="Select some fruit"
          formControlName="fruit"
        >
          <hlm-select-trigger class="w-full">
            <hlm-select-value />
          </hlm-select-trigger>
          <hlm-select-content>
            <hlm-select-label>Fruits</hlm-select-label>
            @for (option of options; track option.value) {
              <hlm-option [value]="option.value">{{ option.label }}</hlm-option>
            }
          </hlm-select-content>
        </brn-select>
        <hlm-hint>We'll use this to customize your experience.</hlm-hint>
        <hlm-error>Please select a fruit.</hlm-error>
      </hlm-form-field>

      <button type="submit" hlmBtn class="w-full bg-blue-600 hover:bg-blue-700 text-white">
        Submit Preferences
      </button>
    </form>
  `,
})
export class FormFieldExampleForm {
  private readonly _formBuilder = inject(FormBuilder);

  public form = this._formBuilder.group({
    name: ['', Validators.required],
    fruit: ['', Validators.required],
  });

  public options = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];
}
