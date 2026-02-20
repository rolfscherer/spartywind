import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'app-tabs-example-default',
  standalone: true,
  imports: [HlmTabsImports, HlmCardImports, HlmLabel, HlmInput, HlmButton],
  template: `
    <hlm-tabs tab="account" class="block w-full max-w-lg">
      <hlm-tabs-list class="grid w-full grid-cols-2" aria-label="tabs example">
        <button hlmTabsTrigger="account">Account</button>
        <button hlmTabsTrigger="password">Password</button>
      </hlm-tabs-list>
      <div hlmTabsContent="account">
        <div hlmCard>
          <div hlmCardHeader>
            <h3 hlmCardTitle>Account</h3>
            <p hlmCardDescription>
              Make changes to your account here. Click save when you're done.
            </p>
          </div>
          <div hlmCardContent class="space-y-4">
            <div class="space-y-1">
              <label hlmLabel for="name">Name</label>
              <input hlmInput id="name" class="w-full" value="Pedro Duarte" />
            </div>
            <div class="space-y-1">
              <label hlmLabel for="username">Username</label>
              <input hlmInput id="username" class="w-full" placeholder="@peduarte" />
            </div>
          </div>
          <div hlmCardFooter>
            <button hlmBtn>Save Changes</button>
          </div>
        </div>
      </div>
      <div hlmTabsContent="password">
        <div hlmCard>
          <div hlmCardHeader>
            <h3 hlmCardTitle>Password</h3>
            <p hlmCardDescription>Change your password here. After saving, you'll be logged out.</p>
          </div>
          <div hlmCardContent class="space-y-4">
            <div class="space-y-1">
              <label hlmLabel for="current">Current password</label>
              <input hlmInput id="current" class="w-full" type="password" />
            </div>
            <div class="space-y-1">
              <label hlmLabel for="new">New password</label>
              <input hlmInput id="new" class="w-full" type="password" />
            </div>
          </div>
          <div hlmCardFooter>
            <button hlmBtn>Save Password</button>
          </div>
        </div>
      </div>
    </hlm-tabs>
  `,
})
export class TabsExampleDefault {}
