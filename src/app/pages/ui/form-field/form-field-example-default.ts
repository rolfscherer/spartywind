import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-form-field-example-default',
  standalone: true,
  imports: [HlmInput, HlmFormFieldImports, ReactiveFormsModule],
  template: `
    <hlm-form-field>
      <input
        class="w-80"
        hlmInput
        [formControl]="control"
        type="email"
        placeholder="Enter your email"
      />
      <hlm-hint class="text-blue-600 dark:text-blue-400">
        We'll never share your email with anyone else.
      </hlm-hint>
      <hlm-error>A valid email address is required.</hlm-error>
    </hlm-form-field>
  `,
})
export class FormFieldExampleDefault {
  public control = new FormControl('', [Validators.required, Validators.email]);
}
