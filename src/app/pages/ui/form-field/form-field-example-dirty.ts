import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorStateMatcher, ShowOnDirtyErrorStateMatcher } from '@spartan-ng/brain/forms';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-form-field-example-dirty',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    HlmFormFieldImports,
    HlmSelectImports,
    HlmInput,
    BrnSelectImports,
    HlmButton,
  ],
  providers: [{ provide: ErrorStateMatcher, useClass: ShowOnDirtyErrorStateMatcher }],
  template: `
    <div class="max-w-sm space-y-4">
      <div
        class="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800 text-sm text-yellow-800 dark:text-yellow-200 mb-6"
      >
        <p class="font-semibold mb-1">Immediate Validation Mode</p>
        Errors will appear as soon as you start typing (dirty), rather than waiting for the field to
        be blurred (touched).
      </div>

      <form [formGroup]="form" class="space-y-6">
        <hlm-form-field>
          <label
            hlmLabel
            for="dirty-name"
            class="font-semibold text-orange-600 dark:text-orange-400"
          >
            Username
          </label>
          <input
            id="dirty-name"
            formControlName="name"
            class="w-full"
            hlmInput
            type="text"
            placeholder="Type here..."
          />
          <hlm-error>Required field (shows immediately on input).</hlm-error>
        </hlm-form-field>

        <hlm-form-field>
          <label
            hlmLabel
            for="dirty-fruit"
            class="font-semibold text-green-600 dark:text-green-400"
          >
            Selection
          </label>
          <brn-select
            id="dirty-fruit"
            class="inline-block w-full"
            placeholder="Choose an option"
            formControlName="fruit"
          >
            <hlm-select-trigger class="w-full">
              <hlm-select-value />
            </hlm-select-trigger>
            <hlm-select-content>
              @for (option of options; track option.value) {
                <hlm-option [value]="option.value">{{ option.label }}</hlm-option>
              }
            </hlm-select-content>
          </brn-select>
          <hlm-error>Selection is required.</hlm-error>
        </hlm-form-field>

        <button type="submit" hlmBtn class="w-full">Validate Form</button>
      </form>
    </div>
  `,
})
export class FormFieldExampleDirty {
  private readonly _formBuilder = inject(FormBuilder);

  public form = this._formBuilder.group({
    name: ['', Validators.required],
    fruit: ['', Validators.required],
  });

  public options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];
}
