import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmTextarea } from '@spartan-ng/helm/textarea';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-textarea-example-form',
  standalone: true,
  imports: [ReactiveFormsModule, HlmTextarea, HlmLabel, HlmButton, HlmFormFieldImports],
  template: `
    <form class="space-y-6 w-full max-w-sm" [formGroup]="form" (ngSubmit)="submit()">
      <hlm-form-field>
        <label hlmLabel for="bio">Bio</label>
        <textarea
          hlmTextarea
          class="min-h-[100px]"
          id="bio"
          placeholder="Tell us a little bit about yourself"
          formControlName="bio"
        ></textarea>
        <hlm-hint>You can <span>&#64;mention</span> other users and organizations.</hlm-hint>
        @if (form.get('bio')?.errors?.['required'] && form.get('bio')?.touched) {
          <hlm-error>Your bio is required.</hlm-error>
        }
      </hlm-form-field>
      <button hlmBtn type="submit" [disabled]="form.invalid">Submit</button>
    </form>
  `,
})
export class TextareaExampleForm {
  private readonly _formBuilder = inject(FormBuilder);

  public form = this._formBuilder.group({
    bio: ['', [Validators.required, Validators.minLength(10)]],
  });

  submit() {
    if (this.form.valid) {
      console.log('Form Submitted:', this.form.value);
    }
  }
}
