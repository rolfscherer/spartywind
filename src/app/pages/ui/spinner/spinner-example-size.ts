import { Component } from '@angular/core';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-size',
  standalone: true,
  imports: [HlmSpinner],
  template: `
    <div class="flex items-center gap-6">
      <hlm-spinner class="text-xs" />
      <hlm-spinner class="text-base" />
      <hlm-spinner class="text-2xl" />
      <hlm-spinner class="text-[2rem]" />
    </div>
  `,
})
export class SpinnerExampleSize {}
