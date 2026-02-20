import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-label-example-colors',
  imports: [HlmLabel, HlmInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-6">
      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-blue" class="text-blue-600 dark:text-blue-400"
          >Email (Blue)</label
        >
        <input
          hlmInput
          type="email"
          id="email-blue"
          placeholder="blue@example.com"
          class="border-blue-200 focus-visible:ring-blue-500"
        />
      </div>

      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-green" class="text-green-600 dark:text-green-400"
          >Success (Green)</label
        >
        <input
          hlmInput
          type="email"
          id="email-green"
          placeholder="green@example.com"
          class="border-green-200 focus-visible:ring-green-500"
        />
      </div>

      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-amber" class="text-amber-600 dark:text-amber-400"
          >Warning (Amber)</label
        >
        <input
          hlmInput
          type="email"
          id="email-amber"
          placeholder="amber@example.com"
          class="border-amber-200 focus-visible:ring-amber-500"
        />
      </div>

      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-red" class="text-destructive">Destructive (Red)</label>
        <input
          hlmInput
          type="email"
          id="email-red"
          placeholder="red@example.com"
          class="border-destructive focus-visible:ring-destructive"
        />
      </div>
    </div>
  `,
})
export class LabelExampleColors {}
