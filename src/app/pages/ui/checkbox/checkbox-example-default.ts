import { Component } from '@angular/core';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-checkbox-example-default',
  standalone: true,
  imports: [HlmCheckboxImports, HlmLabel],
  template: `
    <div class="flex items-center space-x-3">
      <hlm-checkbox id="terms" />
      <label hlmLabel for="terms" class="pl-1">Accept terms and conditions</label>
    </div>
  `,
})
export class CheckboxExampleDefault {}
