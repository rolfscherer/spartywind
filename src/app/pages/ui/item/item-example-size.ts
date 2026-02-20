import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBadgeCheck, lucideChevronRight } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-size',
  imports: [HlmItemImports, HlmButton, NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideBadgeCheck,
      lucideChevronRight,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex w-full max-w-md flex-col gap-6">
      <!-- Default Size -->
      <div hlmItem variant="outline">
        <div hlmItemContent>
          <div hlmItemTitle>Default Item Size</div>
          <p hlmItemDescription>The standard size suitable for most list views.</p>
        </div>
        <div hlmItemActions>
          <button hlmBtn variant="outline" size="sm">Edit</button>
        </div>
      </div>

      <!-- Small Size -->
      <a
        hlmItem
        variant="outline"
        size="sm"
        href="javascript:void(0)"
        class="hover:bg-accent transition-colors"
      >
        <div hlmItemMedia>
          <ng-icon hlm name="lucideBadgeCheck" class="text-green-500" size="sm" />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle>Verification Successful</div>
        </div>
        <div hlmItemActions>
          <ng-icon hlm name="lucideChevronRight" size="xs" />
        </div>
      </a>
    </div>
  `,
})
export class ItemExampleSize {}
