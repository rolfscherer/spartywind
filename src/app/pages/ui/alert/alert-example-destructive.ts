import { Component } from '@angular/core';
import { lucideAlertCircle } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-alert-example-destructive',
  standalone: true,
  imports: [HlmAlertImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideAlertCircle })],
  template: `
    <div class="grid gap-4 w-full max-w-lg">
      <div hlmAlert variant="destructive">
        <ng-icon hlm name="lucideAlertCircle" />
        <h4 hlmAlertTitle>Error</h4>
        <p hlmAlertDesc>Your session has expired. Please log in again.</p>
      </div>

      <div
        hlmAlert
        class="bg-destructive/15 border-destructive/50 text-destructive dark:border-destructive [&>h4]:text-destructive [&>ng-icon]:text-destructive"
      >
        <ng-icon hlm name="lucideAlertCircle" />
        <h4 hlmAlertTitle>Error (Filled)</h4>
        <p hlmAlertDesc>Your session has expired. Please log in again.</p>
      </div>
    </div>
  `,
})
export class AlertExampleDestructive {}
