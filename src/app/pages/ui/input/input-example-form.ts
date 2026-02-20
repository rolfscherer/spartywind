import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-form',
  imports: [HlmInput, HlmLabel, HlmButton, HlmFormFieldImports, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      class="space-y-6 w-full max-w-sm bg-muted/30 p-6 rounded-xl border border-border"
      [formGroup]="form"
      (ngSubmit)="submit()"
    >
      <div hlmFormField class="w-full">
        <label hlmLabel for="username" class="font-semibold">Display Name</label>
        <input
          hlmInput
          type="text"
          id="username"
          placeholder="e.g. spartan_01"
          formControlName="username"
          class="w-full"
        />
        <hlm-hint>This is your public identity on our platform.</hlm-hint>
        @if (form.get('username')?.invalid && form.get('username')?.touched) {
          <hlm-error>A username is required to continue.</hlm-error>
        }
      </div>
      <button hlmBtn type="submit" class="w-full bg-primary" [disabled]="form.invalid">
        Create Account
      </button>
    </form>
  `,
})
export class InputExampleForm {
  private readonly _formBuilder = inject(FormBuilder);
  public form = this._formBuilder.group({
    username: [null, Validators.required],
  });

  submit() {
    if (this.form.valid) {
      console.log('Form Submitted:', this.form.value);
    }
  }
}
