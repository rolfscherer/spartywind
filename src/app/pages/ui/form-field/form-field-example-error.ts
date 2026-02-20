import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-form-field-example-error',
  standalone: true,
  imports: [ReactiveFormsModule, HlmFormFieldImports, HlmInput],
  template: `
    <hlm-form-field>
      <input
        aria-label="Your Name"
        class="w-80 border-red-200 dark:border-red-900"
        [formControl]="name"
        hlmInput
        type="text"
        placeholder="Enter your name"
      />
      <hlm-error class="text-red-600 dark:text-red-400 font-medium">
        Your name is required to continue.
      </hlm-error>
    </hlm-form-field>
  `,
})
export class FormFieldExampleError implements OnInit {
  public name = new FormControl('', Validators.required);

  ngOnInit(): void {
    this.name.markAsTouched();
  }
}
