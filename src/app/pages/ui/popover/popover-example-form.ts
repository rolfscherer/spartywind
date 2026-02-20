import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideMail, lucideCheck } from '@ng-icons/lucide';

@Component({
  selector: 'app-popover-example-form',
  imports: [HlmPopoverImports, HlmButton, HlmLabel, HlmInput, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideUser, lucideMail, lucideCheck })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-popover sideOffset="5">
      <button hlmPopoverTrigger hlmBtn variant="outline" class="gap-2">
        <ng-icon hlm name="lucideUser" size="sm" />
        Edit Profile
      </button>
      <hlm-popover-content class="w-96" *hlmPopoverPortal="let ctx">
        <div class="grid gap-4">
          <div class="space-y-1">
            <h4 class="font-bold leading-none text-blue-600 dark:text-blue-400">
              Profile Settings
            </h4>
            <p class="text-xs text-muted-foreground italic">
              Changes will be applied to your public profile instantly.
            </p>
          </div>
          <div class="grid gap-4 border-y border-border py-4">
            <div class="grid grid-cols-4 items-center gap-4">
              <label hlmLabel for="popover-username" class="text-right text-xs">Username</label>
              <div class="col-span-3 relative">
                <input
                  hlmInput
                  id="popover-username"
                  value="@spartan_king"
                  class="h-8 w-full pl-8"
                />
                <ng-icon
                  hlm
                  name="lucideUser"
                  class="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size="xs"
                />
              </div>
            </div>
            <div class="grid grid-cols-4 items-center gap-4">
              <label hlmLabel for="popover-email" class="text-right text-xs">Email</label>
              <div class="col-span-3 relative">
                <input
                  hlmInput
                  id="popover-email"
                  value="warrior@spartan.com"
                  class="h-8 w-full pl-8"
                />
                <ng-icon
                  hlm
                  name="lucideMail"
                  class="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size="xs"
                />
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <p class="text-[10px] text-muted-foreground italic">Last updated: 2 mins ago</p>
            <button hlmBtn size="sm" class="bg-blue-600 hover:bg-blue-700 gap-2">
              <ng-icon hlm name="lucideCheck" size="xs" />
              Save Changes
            </button>
          </div>
        </div>
      </hlm-popover-content>
    </hlm-popover>
  `,
})
export class PopoverExampleForm {}
