import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBadgeCheck, lucideBookmark } from '@ng-icons/lucide';
import { HlmBadge } from '@spartan-ng/helm/badge';

@Component({
  selector: 'app-badge-example-icons',
  standalone: true,
  imports: [HlmBadge, NgIcon],
  providers: [provideIcons({ lucideBadgeCheck, lucideBookmark })],
  template: `
    <div class="flex flex-wrap gap-2 justify-center">
      <span hlmBadge variant="secondary" class="gap-1">
        <ng-icon name="lucideBadgeCheck" size="sm" />
        Verified
      </span>
      <span hlmBadge variant="outline" class="gap-1">
        Bookmark
        <ng-icon name="lucideBookmark" size="sm" />
      </span>
    </div>
  `,
})
export class BadgeExampleIcons {}
