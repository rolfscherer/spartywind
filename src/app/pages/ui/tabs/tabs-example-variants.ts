import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideSettings, lucideMessageSquare } from '@ng-icons/lucide';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'app-tabs-example-variants',
  standalone: true,
  imports: [HlmTabsImports, NgIcon],
  providers: [provideIcons({ lucideUser, lucideSettings, lucideMessageSquare })],
  template: `
    <div class="space-y-8 w-full max-w-lg">
      <!-- Basic -->
      <div class="space-y-2">
        <h4 class="text-sm font-medium">Basic</h4>
        <hlm-tabs tab="home">
          <hlm-tabs-list>
            <button hlmTabsTrigger="home">Home</button>
            <button hlmTabsTrigger="settings">Settings</button>
          </hlm-tabs-list>
        </hlm-tabs>
      </div>

      <!-- Line Variant -->
      <div class="space-y-2">
        <h4 class="text-sm font-medium">Line Variant</h4>
        <hlm-tabs tab="profile">
          <hlm-tabs-list variant="line">
            <button hlmTabsTrigger="profile">Profile</button>
            <button hlmTabsTrigger="security">Security</button>
            <button hlmTabsTrigger="notifications">Notifications</button>
          </hlm-tabs-list>
        </hlm-tabs>
      </div>

      <!-- With Icons -->
      <div class="space-y-2">
        <h4 class="text-sm font-medium">With Icons</h4>
        <hlm-tabs tab="account">
          <hlm-tabs-list>
            <button hlmTabsTrigger="account">
              <ng-icon name="lucideUser" class="mr-2 size-4" />
              Account
            </button>
            <button hlmTabsTrigger="messages">
              <ng-icon name="lucideMessageSquare" class="mr-2 size-4" />
              Messages
            </button>
            <button hlmTabsTrigger="settings">
              <ng-icon name="lucideSettings" class="mr-2 size-4" />
              Settings
            </button>
          </hlm-tabs-list>
        </hlm-tabs>
      </div>

      <!-- Icons Only -->
      <div class="space-y-2">
        <h4 class="text-sm font-medium">Icons Only</h4>
        <hlm-tabs tab="user">
          <hlm-tabs-list>
            <button hlmTabsTrigger="user" aria-label="User">
              <ng-icon name="lucideUser" class="size-4" />
            </button>
            <button hlmTabsTrigger="msgs" aria-label="Messages">
              <ng-icon name="lucideMessageSquare" class="size-4" />
            </button>
            <button hlmTabsTrigger="config" aria-label="Settings">
              <ng-icon name="lucideSettings" class="size-4" />
            </button>
          </hlm-tabs-list>
        </hlm-tabs>
      </div>
    </div>
  `,
})
export class TabsExampleVariants {}
