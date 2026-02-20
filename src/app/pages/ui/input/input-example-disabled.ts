import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-input-example-disabled',
  imports: [HlmInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-2">
      <input class="w-80" hlmInput disabled type="email" placeholder="Email (Disabled)" />
      <p class="text-xs text-muted-foreground italic text-destructive">
        This field is currently inactive.
      </p>
    </div>
  `,
})
export class InputExampleDisabled {}
