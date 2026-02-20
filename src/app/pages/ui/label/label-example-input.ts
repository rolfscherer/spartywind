import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-label-example-input',
  imports: [HlmLabel, HlmInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid w-full max-w-sm items-center gap-2 border p-6 rounded-lg bg-card shadow-sm">
      <label hlmLabel for="username-label" class="font-bold text-primary">Username</label>
      <input hlmInput type="text" id="username-label" placeholder="spartan_warrior" />
      <p class="text-xs text-muted-foreground italic">
        Choose a unique username that represents you.
      </p>
    </div>
  `,
})
export class LabelExampleInput {}
