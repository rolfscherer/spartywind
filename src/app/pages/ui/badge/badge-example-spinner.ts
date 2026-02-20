import { Component } from '@angular/core';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-badge-example-spinner',
  standalone: true,
  imports: [HlmBadge, HlmSpinner],
  template: `
    <div class="flex flex-wrap gap-2 justify-center">
      <span hlmBadge variant="secondary" class="gap-1">
        <hlm-spinner size="sm" class="text-xs" />
        Processing
      </span>
      <span hlmBadge variant="outline" class="gap-1">
        Syncing
        <hlm-spinner size="sm" class="text-xs" />
      </span>
    </div>
  `,
})
export class BadgeExampleSpinner {}
