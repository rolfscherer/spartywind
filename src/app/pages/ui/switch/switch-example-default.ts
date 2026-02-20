import { Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSwitch } from '@spartan-ng/helm/switch';

@Component({
  selector: 'app-switch-example-default',
  standalone: true,
  imports: [HlmLabel, HlmSwitch],
  template: `
    <div class="flex items-center space-x-2">
      <hlm-switch id="airplane-mode" />
      <label hlmLabel for="airplane-mode">Airplane Mode</label>
    </div>
  `,
})
export class SwitchExampleDefault {}
