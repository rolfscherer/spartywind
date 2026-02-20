import { Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSwitch } from '@spartan-ng/helm/switch';

@Component({
  selector: 'app-switch-example-colors',
  standalone: true,
  imports: [HlmLabel, HlmSwitch],
  template: `
    <div class="flex flex-wrap items-center gap-6">
      <div class="flex items-center space-x-2">
        <hlm-switch class="data-[state=checked]:bg-blue-500" id="switch-blue" [checked]="true" />
        <label hlmLabel for="switch-blue">Blue</label>
      </div>
      <div class="flex items-center space-x-2">
        <hlm-switch class="data-[state=checked]:bg-green-600" id="switch-green" [checked]="true" />
        <label hlmLabel for="switch-green">Green</label>
      </div>
      <div class="flex items-center space-x-2">
        <hlm-switch class="data-[state=checked]:bg-red-500" id="switch-red" [checked]="true" />
        <label hlmLabel for="switch-red">Red</label>
      </div>
      <div class="flex items-center space-x-2">
        <hlm-switch
          class="data-[state=checked]:bg-purple-600"
          id="switch-purple"
          [checked]="true"
        />
        <label hlmLabel for="switch-purple">Purple</label>
      </div>
    </div>
  `,
})
export class SwitchExampleColors {}
