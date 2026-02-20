import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmSwitchImports } from '@spartan-ng/helm/switch';

@Component({
  selector: 'app-card-example-settings',
  standalone: true,
  imports: [HlmCardImports, HlmButtonImports, HlmInputImports, HlmLabelImports, HlmSwitchImports],
  template: `
    <div hlmCard class="w-full max-w-lg border-blue-500/50">
      <div hlmCardHeader>
        <h3 hlmCardTitle>User Profile Settings</h3>
        <p hlmCardDescription>Manage your account settings and preferences.</p>
      </div>
      <div hlmCardContent class="grid gap-4">
        <div class="space-y-2">
          <label hlmLabel for="username">Username</label>
          <input hlmInput id="username" value="spartan_user" class="w-full" />
        </div>
        <div class="space-y-2">
          <label hlmLabel for="email">Email</label>
          <input hlmInput id="email" type="email" value="user@spartan.ng" class="w-full" />
        </div>
        <div class="flex items-center space-x-2 pt-2">
          <hlm-switch id="notifications" />
          <label hlmLabel for="notifications">Email Notifications</label>
        </div>
      </div>
      <div hlmCardFooter class="flex justify-end">
        <button hlmBtn variant="secondary">Cancel</button>
        <button hlmBtn class="ml-2">Save Changes</button>
      </div>
    </div>
  `,
})
export class CardExampleSettings {}
