import { Component } from '@angular/core';
import { lucideCheckCircle } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-alert-example-success',
  standalone: true,
  imports: [HlmAlertImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideCheckCircle })],
  template: `
    <div class="grid gap-4 w-full max-w-lg">
      <div
        hlmAlert
        class="border-green-500/50 text-green-600 dark:border-green-500 [&>h4]:text-green-600 [&>ng-icon]:text-green-600"
      >
        <ng-icon hlm name="lucideCheckCircle" />
        <h4 hlmAlertTitle>Success</h4>
        <p hlmAlertDesc>Your changes have been saved successfully.</p>
      </div>

      <div
        hlmAlert
        class="bg-green-500/15 border-green-500/50 text-green-600 dark:border-green-500 [&>h4]:text-green-600 [&>ng-icon]:text-green-600"
      >
        <ng-icon hlm name="lucideCheckCircle" />
        <h4 hlmAlertTitle>Success (Filled)</h4>
        <p hlmAlertDesc>Your changes have been saved successfully.</p>
      </div>
    </div>
  `,
})
export class AlertExampleSuccess {}
