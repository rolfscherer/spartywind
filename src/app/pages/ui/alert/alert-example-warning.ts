import { Component } from '@angular/core';
import { lucideAlertTriangle } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-alert-example-warning',
  standalone: true,
  imports: [HlmAlertImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideAlertTriangle })],
  template: `
    <div class="grid gap-4 w-full max-w-lg">
      <div
        hlmAlert
        class="border-yellow-500/50 text-yellow-600 dark:border-yellow-500 [&>h4]:text-yellow-600 [&>ng-icon]:text-yellow-600"
      >
        <ng-icon hlm name="lucideAlertTriangle" />
        <h4 hlmAlertTitle>Warning</h4>
        <p hlmAlertDesc>Your account is about to expire. Please renew your subscription.</p>
      </div>

      <div
        hlmAlert
        class="bg-yellow-500/15 border-yellow-500/50 text-yellow-600 dark:border-yellow-500 [&>h4]:text-yellow-600 [&>ng-icon]:text-yellow-600"
      >
        <ng-icon hlm name="lucideAlertTriangle" />
        <h4 hlmAlertTitle>Warning (Filled)</h4>
        <p hlmAlertDesc>Your account is about to expire. Please renew your subscription.</p>
      </div>
    </div>
  `,
})
export class AlertExampleWarning {}
