import { Component } from '@angular/core';
import { lucideTerminal } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-alert-example-default',
  standalone: true,
  imports: [HlmAlertImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideTerminal })],
  template: `
    <div hlmAlert>
      <ng-icon hlm name="lucideTerminal" />
      <h4 hlmAlertTitle>Heads up!</h4>
      <p hlmAlertDesc>You can add components to your app using the cli.</p>
    </div>
  `,
})
export class AlertExampleDefault {}
