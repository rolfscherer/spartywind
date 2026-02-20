import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { AlertExampleDefault } from './alert-example-default';
import { AlertExampleDestructive } from './alert-example-destructive';
import { AlertExampleSuccess } from './alert-example-success';
import { AlertExampleWarning } from './alert-example-warning';
import { AlertExampleInfo } from './alert-example-info';
import { AlertExampleAborted } from './alert-example-aborted';

import alertDefaultSnippet from './alert-example-default.ts?raw' with {
  loader: 'text',
};
import alertDestructiveSnippet from './alert-example-destructive.ts?raw' with {
  loader: 'text',
};
import alertSuccessSnippet from './alert-example-success.ts?raw' with {
  loader: 'text',
};
import alertWarningSnippet from './alert-example-warning.ts?raw' with {
  loader: 'text',
};
import alertInfoSnippet from './alert-example-info.ts?raw' with {
  loader: 'text',
};
import alertAbortedSnippet from './alert-example-aborted.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    AlertExampleDefault,
    AlertExampleDestructive,
    AlertExampleSuccess,
    AlertExampleWarning,
    AlertExampleInfo,
    AlertExampleAborted,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Alert</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">Displays a callout for user attention.</p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard alert component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="alert-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Destructive -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Error (Destructive)</h3>
        <p class="text-sm text-muted-foreground">Used for errors and critical information.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-example-destructive />
          </div>
          <app-code secondTab [code]="destructiveSnippet" fileName="alert-example-destructive.ts" />
        </app-tabs>
      </section>

      <!-- Success -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Success</h3>
        <p class="text-sm text-muted-foreground">Used for successful operations.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-example-success />
          </div>
          <app-code secondTab [code]="successSnippet" fileName="alert-example-success.ts" />
        </app-tabs>
      </section>

      <!-- Warning -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Warning</h3>
        <p class="text-sm text-muted-foreground">Used for warning information.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-example-warning />
          </div>
          <app-code secondTab [code]="warningSnippet" fileName="alert-example-warning.ts" />
        </app-tabs>
      </section>

      <!-- Info -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Info</h3>
        <p class="text-sm text-muted-foreground">Used for general information.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-example-info />
          </div>
          <app-code secondTab [code]="infoSnippet" fileName="alert-example-info.ts" />
        </app-tabs>
      </section>

      <!-- Aborted -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Aborted</h3>
        <p class="text-sm text-muted-foreground">Used when an operation has been aborted.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-example-aborted />
          </div>
          <app-code secondTab [code]="abortedSnippet" fileName="alert-example-aborted.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui alert'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Skeleton
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Helm API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The helm directives provide the default spartan/ui styling for the alert.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlert</td>
                  <td class="py-3 font-mono">[hlmAlert]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>variant: 'default' | 'destructive'</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertTitle</td>
                  <td class="py-3 font-mono">[hlmAlertTitle]</td>
                  <td class="py-3">Styled title for the alert.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDescription</td>
                  <td class="py-3 font-mono">[hlmAlertDescription], [hlmAlertDesc]</td>
                  <td class="py-3">Styled description for the alert.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertIcon</td>
                  <td class="py-3 font-mono">[hlmAlertIcon]</td>
                  <td class="py-3">Icon directive that handles sizing and alignment.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class AlertComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Alert Component – UI Components',
      description:
        'Displays a callout for user attention. Explore different variants like Success, Error, Warning, and Info alerts.',
    });
  }
  protected readonly defaultSnippet = alertDefaultSnippet;
  protected readonly destructiveSnippet = alertDestructiveSnippet;
  protected readonly successSnippet = alertSuccessSnippet;
  protected readonly warningSnippet = alertWarningSnippet;
  protected readonly infoSnippet = alertInfoSnippet;
  protected readonly abortedSnippet = alertAbortedSnippet;

  protected readonly importsSnippet = `
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTerminal } from '@ng-icons/lucide';
`;

  protected readonly skeletonSnippet = `
<div hlmAlert>
  <ng-icon hlm name="lucideTerminal" />
  <h4 hlmAlertTitle>Heads up!</h4>
  <p hlmAlertDesc>You can add components to your app using the cli.</p>
</div>
`;
}
