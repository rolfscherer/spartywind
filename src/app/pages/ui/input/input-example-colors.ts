import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-colors',
  imports: [HlmInput, HlmLabel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid w-full gap-8 md:grid-cols-2">
      <!-- Blue Focus -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="blue-input" class="text-blue-500 font-medium"
          >Blue Focus Variant</label
        >
        <input
          hlmInput
          id="blue-input"
          placeholder="Focused with blue ring"
          class="focus-visible:ring-blue-500 border-blue-200 dark:border-blue-900"
        />
      </div>

      <!-- Green Focus -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="green-input" class="text-green-500 font-medium">Success Variant</label>
        <input
          hlmInput
          id="green-input"
          placeholder="Focused with green ring"
          class="focus-visible:ring-green-500 border-green-200 dark:border-green-900"
        />
      </div>

      <!-- Purple Focus -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="purple-input" class="text-purple-500 font-medium"
          >Creative Variant</label
        >
        <input
          hlmInput
          id="purple-input"
          placeholder="Focused with purple ring"
          class="focus-visible:ring-purple-500 border-purple-200 dark:border-purple-900"
        />
      </div>

      <!-- Destructive -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="red-input" class="text-destructive font-medium">Error State</label>
        <input
          hlmInput
          id="red-input"
          placeholder="Validation error look"
          class="border-destructive focus-visible:ring-destructive text-destructive"
        />
      </div>
    </div>
  `,
})
export class InputExampleColors {}
