import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-input-example-default',
  imports: [HlmInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <input class="w-80" hlmInput type="email" placeholder="Email" /> `,
})
export class InputExampleDefault {}
