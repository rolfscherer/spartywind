import { Component } from '@angular/core';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmSwitch } from '@spartan-ng/helm/switch';

@Component({
  selector: 'app-field-example-switch',
  standalone: true,
  imports: [HlmFieldImports, HlmSwitch],
  host: {
    class: 'block w-full max-w-md',
  },
  template: `
    <div hlmField orientation="horizontal" class="p-4 border rounded-xl bg-muted/10 shadow-sm">
      <div hlmFieldContent class="flex-1">
        <label hlmFieldLabel for="field-2fa" class="text-blue-700 dark:text-blue-300 font-bold">
          Two-Factor Authentication
        </label>
        <p hlmFieldDescription class="mt-1">
          Secure your account by requiring an additional verification code when signing in from a
          new device.
        </p>
      </div>
      <hlm-switch id="field-2fa" class="ml-4" />
    </div>
  `,
})
export class FieldExampleSwitch {}
