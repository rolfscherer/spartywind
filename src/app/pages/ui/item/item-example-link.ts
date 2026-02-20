import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronRight, lucideExternalLink } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-link',
  imports: [HlmItemImports, NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideChevronRight,
      lucideExternalLink,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex w-full max-w-md flex-col gap-6">
      <a hlmItem href="javascript:void(0)">
        <div hlmItemContent>
          <div hlmItemTitle>Visit our documentation</div>
          <p hlmItemDescription>Learn how to get started with our components.</p>
        </div>
        <div hlmItemActions>
          <ng-icon hlm name="lucideChevronRight" size="sm" />
        </div>
      </a>
      <a
        hlmItem
        variant="outline"
        href="https://spartan.ng"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div hlmItemContent>
          <div hlmItemTitle>External resource</div>
          <p hlmItemDescription>Opens in a new tab with security attributes.</p>
        </div>
        <div hlmItemActions>
          <ng-icon hlm name="lucideExternalLink" size="sm" />
        </div>
      </a>
    </div>
  `,
})
export class ItemExampleLink {}
