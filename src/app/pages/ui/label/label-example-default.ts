import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-label-example-default',
  imports: [HlmLabel, HlmCheckbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center space-x-3">
      <hlm-checkbox id="terms" />
      <label hlmLabel for="terms">Accept terms and conditions</label>
    </div>
  `,
})
export class LabelExampleDefault {}
