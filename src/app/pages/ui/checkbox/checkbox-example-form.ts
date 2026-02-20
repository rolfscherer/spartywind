import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-checkbox-example-form',
  standalone: true,
  imports: [FormsModule, HlmCheckboxImports, HlmLabel],
  template: `
    <div class="grid gap-4">
      <div class="flex items-center space-x-3">
        <hlm-checkbox id="form-check" [(ngModel)]="isChecked" />
        <label hlmLabel for="form-check" class="pl-1">Toggle me!</label>
      </div>
      <p class="text-sm text-muted-foreground">
        Checked state: <span class="font-mono font-bold text-foreground">{{ isChecked() }}</span>
      </p>
    </div>
  `,
})
export class CheckboxExampleForm {
  protected readonly isChecked = signal(false);
}
