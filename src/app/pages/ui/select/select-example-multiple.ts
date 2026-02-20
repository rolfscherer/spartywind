import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-multiple',
  imports: [BrnSelectImports, HlmSelectImports, HlmLabel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-2">
      <label hlmLabel for="skills-select" class="text-blue-600 dark:text-blue-400"
        >Choose your skills</label
      >
      <brn-select
        id="skills-select"
        class="inline-block"
        placeholder="Select technologies"
        [multiple]="true"
      >
        <hlm-select-trigger class="w-72">
          <hlm-select-value />
        </hlm-select-trigger>
        <hlm-select-content>
          <hlm-option value="Angular">Angular v20</hlm-option>
          <hlm-option value="TypeScript">TypeScript 5.x</hlm-option>
          <hlm-option value="Tailwind">Tailwind CSS</hlm-option>
          <hlm-option value="Spartan">Spartan UI</hlm-option>
          <hlm-option value="Signals">Angular Signals</hlm-option>
        </hlm-select-content>
      </brn-select>
      <p class="text-xs text-muted-foreground italic">
        You can select multiple skills from the list.
      </p>
    </div>
  `,
})
export class SelectExampleMultiple {}
