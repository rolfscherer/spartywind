import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-input-example-button',
  imports: [HlmInput, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-4">
      <div class="flex w-full max-w-sm items-center gap-2">
        <input class="w-80" hlmInput type="email" placeholder="Subscribe to newsletter..." />
        <button hlmBtn class="bg-blue-600 hover:bg-blue-700">Join Now</button>
      </div>
      <p class="text-xs text-muted-foreground italic">
        Join over 10,000 subscribers getting weekly updates.
      </p>
    </div>
  `,
})
export class InputExampleButton {}
