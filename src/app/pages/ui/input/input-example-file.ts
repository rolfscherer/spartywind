import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-file',
  imports: [HlmInput, HlmLabel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid w-full max-w-sm items-center gap-3">
      <label hlmLabel for="picture">Upload file</label>
      <input hlmInput id="picture" type="file" />
      <p class="text-xs text-muted-foreground">Select a file from your computer to upload.</p>
    </div>
  `,
})
export class InputExampleFile {}
