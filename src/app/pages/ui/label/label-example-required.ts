import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-label-example-required',
  imports: [HlmLabel, HlmInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid w-full max-w-sm items-center gap-2">
      <label hlmLabel for="email-required">
        Email Address <span class="text-destructive">*</span>
      </label>
      <input hlmInput type="email" id="email-required" placeholder="required@example.com" />
      <p class="text-xs text-muted-foreground">We need your email for account verification.</p>
    </div>
  `,
})
export class LabelExampleRequired {}
