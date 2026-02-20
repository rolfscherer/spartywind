import { Component } from '@angular/core';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-checkbox-example-disabled',
  standalone: true,
  imports: [HlmCheckboxImports, HlmLabel],
  template: `
    <div class="grid gap-4">
      <div class="flex items-center space-x-3">
        <hlm-checkbox id="disabled-checked" disabled [checked]="true" />
        <label hlmLabel for="disabled-checked" class="pl-1 text-muted-foreground"
          >Checked & Disabled</label
        >
      </div>
      <div class="flex items-center space-x-3">
        <hlm-checkbox id="disabled-unchecked" disabled />
        <label hlmLabel for="disabled-unchecked" class="pl-1 text-muted-foreground"
          >Unchecked & Disabled</label
        >
      </div>
    </div>
  `,
})
export class CheckboxExampleDisabled {}
