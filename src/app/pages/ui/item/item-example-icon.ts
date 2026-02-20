import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideShieldAlert, lucideInfo, lucideSettings } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-icon',
  imports: [HlmItemImports, HlmButton, NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideShieldAlert,
      lucideInfo,
      lucideSettings,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex w-full max-w-lg flex-col gap-6">
      <!-- Warning Item -->
      <div
        hlmItem
        variant="outline"
        class="border-amber-200 bg-amber-50/30 dark:border-amber-900/50 dark:bg-amber-900/10"
      >
        <div
          hlmItemMedia
          variant="icon"
          class="bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
        >
          <ng-icon hlm name="lucideShieldAlert" size="sm" />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle class="text-amber-800 dark:text-amber-200">Security Alert</div>
          <p hlmItemDescription class="text-amber-700/70 dark:text-amber-400/70">
            New login detected from an unrecognized device in Berlin, Germany.
          </p>
        </div>
        <div hlmItemActions>
          <button
            hlmBtn
            size="sm"
            variant="outline"
            class="border-amber-200 hover:bg-amber-100 dark:border-amber-800 dark:hover:bg-amber-900/50"
          >
            Review
          </button>
        </div>
      </div>

      <!-- Info Item -->
      <div hlmItem variant="outline">
        <div hlmItemMedia variant="icon" class="text-blue-500 bg-blue-50 dark:bg-blue-900/20">
          <ng-icon hlm name="lucideInfo" size="sm" />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle>System Update</div>
          <p hlmItemDescription>Version 2.4.0 is now available with improved performance.</p>
        </div>
        <div hlmItemActions>
          <button hlmBtn size="sm" variant="ghost">Learn More</button>
        </div>
      </div>
    </div>
  `,
})
export class ItemExampleIcon {}
