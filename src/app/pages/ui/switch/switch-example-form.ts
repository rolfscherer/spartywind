import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSwitch } from '@spartan-ng/helm/switch';

@Component({
  selector: 'app-switch-example-form',
  standalone: true,
  imports: [ReactiveFormsModule, HlmLabel, HlmSwitch, HlmButton, JsonPipe],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
      <div class="flex items-center space-x-2">
        <hlm-switch id="marketing" formControlName="marketing" />
        <label hlmLabel for="marketing">Receive marketing emails</label>
      </div>

      <div class="flex items-center space-x-2">
        <hlm-switch id="notifications" formControlName="notifications" />
        <label hlmLabel for="notifications">Push notifications</label>
      </div>

      <button hlmBtn type="submit">Save preferences</button>

      <div class="mt-4 p-4 rounded bg-muted text-xs font-mono">Values: {{ form.value | json }}</div>
    </form>
  `,
})
export class SwitchExampleForm {
  private readonly _fb = inject(FormBuilder);

  protected readonly form = this._fb.group({
    marketing: [true],
    notifications: [false],
  });

  onSubmit() {
    console.log('Form submitted:', this.form.value);
  }
}
