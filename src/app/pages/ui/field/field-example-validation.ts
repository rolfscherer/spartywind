import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-field-example-validation',
  standalone: true,
  imports: [HlmInput, HlmFieldImports, ReactiveFormsModule],
  template: `
    <div class="w-full max-w-sm space-y-8">
      <div hlmField>
        <label hlmFieldLabel for="email-success">Email (Valid)</label>
        <input
          hlmInput
          id="email-success"
          type="email"
          [formControl]="emailSuccess"
          placeholder="valid@example.com"
        />
        <p hlmFieldDescription>This field is correctly filled.</p>
      </div>

      <div hlmField [attr.data-invalid]="emailError.invalid && emailError.touched">
        <label hlmFieldLabel for="email-error" class="text-red-600 dark:text-red-400">
          Email (Invalid)
        </label>
        <input
          hlmInput
          id="email-error"
          type="email"
          [formControl]="emailError"
          placeholder="invalid-email"
          [attr.aria-invalid]="emailError.invalid && emailError.touched"
        />
        <p hlmFieldDescription>Enter a valid email address.</p>
        @if (emailError.invalid && emailError.touched) {
          <hlm-field-error>
            Please provide a valid email (e.g., user&#64;domain.com).
          </hlm-field-error>
        }
      </div>
    </div>
  `,
})
export class FieldExampleValidation {
  public emailSuccess = new FormControl('john@doe.com', [Validators.required, Validators.email]);
  public emailError = new FormControl('invalid-email', [Validators.required, Validators.email]);

  constructor() {
    this.emailError.markAsTouched();
  }
}
