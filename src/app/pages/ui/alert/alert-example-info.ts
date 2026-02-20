import { Component } from '@angular/core';
import { lucideInfo } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-alert-example-info',
  standalone: true,
  imports: [HlmAlertImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideInfo })],
  template: `
    <div class="grid gap-4 w-full max-w-lg">
      <div
        hlmAlert
        class="border-blue-500/50 text-blue-600 dark:border-blue-500 [&>h4]:text-blue-600 [&>ng-icon]:text-blue-600"
      >
        <ng-icon hlm name="lucideInfo" />
        <h4 hlmAlertTitle>Info</h4>
        <p hlmAlertDesc>A new software update is available.</p>
      </div>

      <div
        hlmAlert
        class="bg-blue-500/15 border-blue-500/50 text-blue-600 dark:border-blue-500 [&>h4]:text-blue-600 [&>ng-icon]:text-blue-600"
      >
        <ng-icon hlm name="lucideInfo" />
        <h4 hlmAlertTitle>Info (Filled)</h4>
        <p hlmAlertDesc>A new software update is available.</p>
      </div>
    </div>
  `,
})
export class AlertExampleInfo {}
