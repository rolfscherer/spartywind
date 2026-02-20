import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'app-tabs-example-vertical',
  standalone: true,
  imports: [HlmTabsImports, HlmCardImports, HlmLabel, HlmInput, HlmButton],
  template: `
    <hlm-tabs
      tab="account"
      class="mx-auto flex max-w-3xl flex-row space-x-6 min-h-[400px]"
      orientation="vertical"
    >
      <hlm-tabs-list class="flex-col h-fit space-y-1" aria-label="vertical tabs example">
        <button class="w-full justify-start" hlmTabsTrigger="account">Account</button>
        <button class="w-full justify-start" hlmTabsTrigger="password">Password</button>
        <button class="w-full justify-start" hlmTabsTrigger="settings">Settings</button>
        <button class="w-full justify-start" hlmTabsTrigger="danger">Danger Zone</button>
      </hlm-tabs-list>

      <div hlmTabsContent="account" class="flex-1 mt-0">
        <div hlmCard>
          <div hlmCardHeader>
            <h3 hlmCardTitle>Account</h3>
            <p hlmCardDescription>
              Vertical tabs layout for better navigation in complex settings.
            </p>
          </div>
          <div hlmCardContent class="space-y-4">
            <div class="space-y-1">
              <label hlmLabel for="v-name">Full Name</label>
              <input hlmInput id="v-name" class="w-full" value="Pedro Duarte" />
            </div>
          </div>
          <div hlmCardFooter>
            <button hlmBtn>Save Changes</button>
          </div>
        </div>
      </div>

      <div hlmTabsContent="password" class="flex-1 mt-0">
        <div hlmCard>
          <div hlmCardHeader>
            <h3 hlmCardTitle>Password</h3>
            <p hlmCardDescription>Security settings are easily accessible here.</p>
          </div>
          <div hlmCardContent>
            <p class="text-sm text-muted-foreground">Password change forms would go here.</p>
          </div>
        </div>
      </div>

      <div hlmTabsContent="settings" class="flex-1 mt-0">
        <div hlmCard>
          <div hlmCardHeader>
            <h3 hlmCardTitle>General Settings</h3>
            <p hlmCardDescription>Manage your general account preferences.</p>
          </div>
        </div>
      </div>

      <div hlmTabsContent="danger" class="flex-1 mt-0">
        <div hlmCard class="border-destructive">
          <div hlmCardHeader>
            <h3 hlmCardTitle class="text-destructive">Delete Account</h3>
            <p hlmCardDescription>
              Once you delete your account, there is no going back. Please be certain.
            </p>
          </div>
          <div hlmCardFooter>
            <button variant="destructive" hlmBtn>Delete Account</button>
          </div>
        </div>
      </div>
    </hlm-tabs>
  `,
})
export class TabsExampleVertical {}
