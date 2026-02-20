import { Component } from '@angular/core';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSwitch } from '@spartan-ng/helm/switch';

@Component({
  selector: 'app-field-example-layout',
  standalone: true,
  imports: [HlmFieldImports, HlmInput, HlmLabel, HlmSwitch],
  template: `
    <div class="w-full max-w-md space-y-8">
      <!-- Vertical (Default) -->
      <div hlmField>
        <label hlmFieldLabel for="layout-vertical">Project Name</label>
        <input hlmInput id="layout-vertical" placeholder="Vertical layout (default)" />
        <p hlmFieldDescription>Standard stacked orientation.</p>
      </div>

      <!-- Horizontal -->
      <div hlmField orientation="horizontal" class="items-center">
        <label hlmFieldLabel for="layout-horizontal" class="w-32 text-right"> Enable API </label>
        <hlm-switch id="layout-horizontal" />
        <p hlmFieldDescription class="ml-auto italic">Access from external apps.</p>
      </div>

      <!-- Responsive -->
      <div
        hlmField
        orientation="responsive"
        class="bg-muted/20 p-4 rounded-lg border border-dashed"
      >
        <label hlmFieldLabel for="layout-responsive" class="text-blue-600 font-semibold">
          Auto-Layout
        </label>
        <input hlmInput id="layout-responsive" placeholder="Adapts to container width" />
        <p hlmFieldDescription>Switches to horizontal on larger containers.</p>
      </div>
    </div>
  `,
})
export class FieldExampleLayout {}
