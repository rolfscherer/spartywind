import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { AlertDialogExampleConfirm } from './alert-dialog-example-confirm';
import { AlertDialogExampleColored } from './alert-dialog-example-colored';
import { AlertDialogExampleInput } from './alert-dialog-example-input';

import alertDialogConfirmSnippet from './alert-dialog-example-confirm.ts?raw' with {
  loader: 'text',
};
import alertDialogColoredSnippet from './alert-dialog-example-colored.ts?raw' with {
  loader: 'text',
};
import alertDialogInputSnippet from './alert-dialog-example-input.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-alert-dialog',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    AlertDialogExampleConfirm,
    AlertDialogExampleColored,
    AlertDialogExampleInput,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Alert Dialog</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A modal dialog that interrupts the user with important content and expects a response.
        </p>
      </div>

      <!-- Confirm Dialog -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Confirm Dialog</h3>
        <p class="text-sm text-muted-foreground">The standard confirmation dialog.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-dialog-example-confirm />
          </div>
          <app-code secondTab [code]="confirmSnippet" fileName="alert-dialog-example-confirm.ts" />
        </app-tabs>
      </section>

      <!-- Colored Alerts -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Colored Alerts</h3>
        <p class="text-sm text-muted-foreground">
          Alert dialogs with semantic colors for error and warning states.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-dialog-example-colored />
          </div>
          <app-code secondTab [code]="coloredSnippet" fileName="alert-dialog-example-colored.ts" />
        </app-tabs>
      </section>

      <!-- Input Dialog -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Input Dialog</h3>
        <p class="text-sm text-muted-foreground">
          A dialog that includes input fields for user interaction.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-alert-dialog-example-input />
          </div>
          <app-code secondTab [code]="inputSnippet" fileName="alert-dialog-example-input.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The brain directives provide the functional logic and state management for the alert
            dialog.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs / Outputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAlertDialog</td>
                  <td class="py-3 font-mono">[brnAlertDialog], brn-alert-dialog</td>
                  <td class="py-3">Main container directive. Inherits from BrnDialog.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAlertDialogTrigger</td>
                  <td class="py-3 font-mono">button[brnAlertDialogTrigger]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>brnAlertDialogTriggerFor: BrnAlertDialog</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAlertDialogContent</td>
                  <td class="py-3 font-mono">[brnAlertDialogContent]</td>
                  <td class="py-3">Structural directive for the dialog content.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAlertDialogTitle</td>
                  <td class="py-3 font-mono">[brnAlertDialogTitle]</td>
                  <td class="py-3">Directive for the accessible title.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAlertDialogDescription</td>
                  <td class="py-3 font-mono">[brnAlertDialogDescription]</td>
                  <td class="py-3">Directive for the accessible description.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui alert-dialog'" language="sh" />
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

      <!-- Helm API -->
      <section class="space-y-4 pt-4 border-t border-border">
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The helm directives provide the default spartan/ui styling for the alert dialog.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialog</td>
                  <td class="py-3 font-mono">hlm-alert-dialog</td>
                  <td class="py-3">Main styling container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogTrigger</td>
                  <td class="py-3 font-mono">[hlmAlertDialogTrigger]</td>
                  <td class="py-3">Styled trigger button.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogContent</td>
                  <td class="py-3 font-mono">hlm-alert-dialog-content</td>
                  <td class="py-3">Styled content area with animations and shadows.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogHeader</td>
                  <td class="py-3 font-mono">hlm-alert-dialog-header</td>
                  <td class="py-3">Styled header container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogFooter</td>
                  <td class="py-3 font-mono">hlm-alert-dialog-footer</td>
                  <td class="py-3">Styled footer container for actions.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogTitle</td>
                  <td class="py-3 font-mono">[hlmAlertDialogTitle]</td>
                  <td class="py-3">Styled title with semi-bold font.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogDescription</td>
                  <td class="py-3 font-mono">[hlmAlertDialogDescription]</td>
                  <td class="py-3">Styled description with muted text.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogAction</td>
                  <td class="py-3 font-mono">[hlmAlertDialogAction]</td>
                  <td class="py-3">Directive for the primary action button.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAlertDialogCancel</td>
                  <td class="py-3 font-mono">[hlmAlertDialogCancel]</td>
                  <td class="py-3">Directive for the cancel/secondary button.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class AlertDialogComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Alert Dialog Component – UI Components',
      description:
        'A modal dialog that interrupts the user with important content and expects a response. Learn how to use confirm, colored, and input dialogs.',
    });
  }
  protected readonly confirmSnippet = alertDialogConfirmSnippet;
  protected readonly coloredSnippet = alertDialogColoredSnippet;
  protected readonly inputSnippet = alertDialogInputSnippet;

  protected readonly importsSnippet = `
import { HlmAlertDialogImports } from '@spartan-ng/helm/alert-dialog';
import { BrnAlertDialogContent } from '@spartan-ng/brain/alert-dialog';
`;

  protected readonly skeletonSnippet = `
<hlm-alert-dialog>
  <button hlmAlertDialogTrigger hlmBtn variant="outline">Open</button>
  <hlm-alert-dialog-content *brnAlertDialogContent="let ctx">
    <hlm-alert-dialog-header>
      <h3 hlmAlertDialogTitle>Are you absolutely sure?</h3>
      <p hlmAlertDialogDescription>
        This action cannot be undone.
      </p>
    </hlm-alert-dialog-header>
    <hlm-alert-dialog-footer>
      <button hlmAlertDialogCancel (click)="ctx.close()">Cancel</button>
      <button hlmAlertDialogAction (click)="ctx.close()">Continue</button>
    </hlm-alert-dialog-footer>
  </hlm-alert-dialog-content>
</hlm-alert-dialog>
`;
}
