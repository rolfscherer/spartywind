import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-label',
  imports: [HlmInput, HlmLabel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid w-full max-w-sm items-center gap-3 border p-4 rounded-lg bg-card shadow-sm">
      <label
        hlmLabel
        for="email-label"
        class="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider text-xs"
      >
        Your Email Address
      </label>
      <input hlmInput type="email" id="email-label" placeholder="jane.doe@example.com" />
      <p class="text-[10px] text-muted-foreground italic">
        We will never share your email with anyone else.
      </p>
    </div>
  `,
})
export class InputExampleLabel {}
