import { Component } from '@angular/core';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-badge',
  standalone: true,
  imports: [HlmSpinner, HlmBadge],
  template: `
    <div class="flex flex-wrap items-center gap-4 [--radius:1.2rem]">
      <span hlmBadge>
        <hlm-spinner class="mr-2" />
        Syncing
      </span>
      <span hlmBadge variant="secondary">
        <hlm-spinner class="mr-2" />
        Updating
      </span>
      <span hlmBadge variant="outline">
        <hlm-spinner class="mr-2" />
        Processing
      </span>
      <span hlmBadge class="bg-green-500 hover:bg-green-600 text-white border-none">
        <hlm-spinner class="mr-2" />
        Verified
      </span>
    </div>
  `,
})
export class SpinnerExampleBadge {}
