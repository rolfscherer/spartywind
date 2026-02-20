import { Component } from '@angular/core';
import { lucideXCircle } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-alert-example-aborted',
  standalone: true,
  imports: [HlmAlertImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideXCircle })],
  template: `
    <div class="grid gap-4 w-full max-w-lg">
      <div
        hlmAlert
        class="border-gray-500/50 text-gray-600 dark:border-gray-500 [&>h4]:text-gray-600 [&>ng-icon]:text-gray-600"
      >
        <ng-icon hlm name="lucideXCircle" />
        <h4 hlmAlertTitle>Aborted</h4>
        <p hlmAlertDesc>The operation was aborted by the user.</p>
      </div>

      <div
        hlmAlert
        class="bg-gray-500/15 border-gray-500/50 text-gray-600 dark:border-gray-500 [&>h4]:text-gray-600 [&>ng-icon]:text-gray-600"
      >
        <ng-icon hlm name="lucideXCircle" />
        <h4 hlmAlertTitle>Aborted (Filled)</h4>
        <p hlmAlertDesc>The operation was aborted by the user.</p>
      </div>
    </div>
  `,
})
export class AlertExampleAborted {}
