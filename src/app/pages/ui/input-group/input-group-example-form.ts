import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideInfo } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-input-group-example-form',
  standalone: true,
  imports: [ReactiveFormsModule, HlmInputGroupImports, HlmLabel, HlmIcon, HlmTooltip, NgIcon],
  providers: [provideIcons({ lucideInfo })],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-8">
      <div hlmInputGroup class="border-blue-200 focus-within:border-blue-500">
        <input
          hlmInputGroupInput
          id="email-form"
          placeholder="spartan-ng@github.com"
          formControlName="email"
        />
        <div hlmInputGroupAddon align="block-start" class="bg-blue-50/50 dark:bg-blue-950/20">
          <label for="email-form" class="text-blue-700 dark:text-blue-300 font-semibold" hlmLabel
            >Email Address</label
          >
          <button
            hlmInputGroupButton
            [hlmTooltip]="tooltip"
            variant="ghost"
            aria-label="Help"
            class="ml-auto rounded-full text-blue-600"
            size="icon-xs"
          >
            <ng-icon hlm name="lucideInfo" />
          </button>
          <ng-template #tooltip>We'll use this to send you notifications</ng-template>
        </div>
        <div hlmInputGroupAddon align="block-end">
          <button
            hlmInputGroupButton
            class="ml-auto bg-blue-600 text-white hover:bg-blue-700"
            size="sm"
            variant="default"
            type="submit"
            [disabled]="form.invalid"
          >
            Register Account
          </button>
        </div>
      </div>
    </form>

    @if (form.touched && form.invalid) {
      <p class="text-xs text-destructive mt-2 px-1 font-medium italic">
        Please enter a valid email address.
      </p>
    }
  `,
})
export class InputGroupExampleForm {
  private readonly _formBuilder = inject(FormBuilder);

  public form = this._formBuilder.group({
    email: [null, [Validators.required, Validators.email]],
  });

  submit() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    }
  }
}
