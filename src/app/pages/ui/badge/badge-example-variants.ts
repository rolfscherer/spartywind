import { Component } from '@angular/core';
import { HlmBadge } from '@spartan-ng/helm/badge';

@Component({
  selector: 'app-badge-example-variants',
  standalone: true,
  imports: [HlmBadge],
  template: `
    <div class="flex flex-wrap gap-2 justify-center">
      <span hlmBadge>Default</span>
      <span hlmBadge variant="secondary">Secondary</span>
      <span hlmBadge variant="destructive">Destructive</span>
      <span hlmBadge variant="outline">Outline</span>
    </div>
  `,
})
export class BadgeExampleVariants {}
