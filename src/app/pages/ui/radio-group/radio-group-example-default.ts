import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';

@Component({
  selector: 'app-radio-group-example-default',
  standalone: true,
  imports: [FormsModule, HlmRadioGroupImports, HlmLabel],
  template: `
    <hlm-radio-group [(ngModel)]="spacing">
      <div class="flex items-center gap-3">
        <hlm-radio value="default" id="r1">
          <hlm-radio-indicator indicator />
        </hlm-radio>
        <label hlmLabel for="r1">Default</label>
      </div>
      <div class="flex items-center gap-3">
        <hlm-radio value="comfortable" id="r2">
          <hlm-radio-indicator indicator />
        </hlm-radio>
        <label hlmLabel for="r2">Comfortable</label>
      </div>
      <div class="flex items-center gap-3">
        <hlm-radio value="compact" id="r3">
          <hlm-radio-indicator indicator />
        </hlm-radio>
        <label hlmLabel for="r3">Compact</label>
      </div>
    </hlm-radio-group>
  `,
})
export class RadioGroupExampleDefault {
  public spacing = 'comfortable';
}
