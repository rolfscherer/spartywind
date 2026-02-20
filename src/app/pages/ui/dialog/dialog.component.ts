import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { DialogExampleDefault } from './dialog-example-default';
import { DialogExampleDeclarative } from './dialog-example-declarative';
import { DialogExampleClose } from './dialog-example-close';

import dialogDefaultSnippet from './dialog-example-default.ts?raw' with {
  loader: 'text',
};
import dialogDeclarativeSnippet from './dialog-example-declarative.ts?raw' with {
  loader: 'text',
};
import dialogCloseSnippet from './dialog-example-close.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    DialogExampleDefault,
    DialogExampleDeclarative,
    DialogExampleClose,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Dialog</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A window overlaid on either the primary window or another dialog window, rendering the
          content underneath inert.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A standard dialog with header, content, and footer. Ideal for forms or quick actions.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-dialog-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="dialog-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Declarative Usage -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Declarative Usage</h3>
        <p class="text-sm text-muted-foreground">
          Control the dialog state using signals and observables. Open the dialog by entering the
          correct passphrase.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-dialog-example-declarative />
          </div>
          <app-code
            secondTab
            [code]="declarativeSnippet"
            fileName="dialog-example-declarative.ts"
          />
        </app-tabs>
      </section>

      <!-- Closing Methods -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Closing Methods</h3>
        <p class="text-sm text-muted-foreground">
          Different ways to close the dialog programmatically or via directives.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-dialog-example-close />
          </div>
          <app-code secondTab [code]="closeSnippet" fileName="dialog-example-close.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            Core functionality for managing dialog states and portals.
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
                  <td class="py-3 font-mono">BrnDialog</td>
                  <td class="py-3 font-mono">brn-dialog</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>state: 'open' | 'closed'</code></li>
                      <li><code>role: 'dialog' | 'alertdialog'</code></li>
                      <li><code>closed: EventEmitter&lt;any&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnDialogTrigger</td>
                  <td class="py-3 font-mono">[brnDialogTrigger]</td>
                  <td class="py-3">Handles opening the dialog on click.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            Styling components following the spartan/ui design system.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDialogContent</td>
                  <td class="py-3 font-mono">hlm-dialog-content</td>
                  <td class="py-3">The main container for the dialog's visual content.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDialogHeader</td>
                  <td class="py-3 font-mono">hlm-dialog-header</td>
                  <td class="py-3">Standard header with title and description support.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDialogFooter</td>
                  <td class="py-3 font-mono">hlm-dialog-footer</td>
                  <td class="py-3">Aligned container for action buttons.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDialogTitle</td>
                  <td class="py-3 font-mono">[hlmDialogTitle]</td>
                  <td class="py-3">Directive to style the dialog heading.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDialogDescription</td>
                  <td class="py-3 font-mono">[hlmDialogDescription]</td>
                  <td class="py-3">Directive to style the secondary descriptive text.</td>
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
          <app-code [code]="'ng g @spartan-ng/cli:ui dialog'" language="sh" />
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
    </div>
  `,
})
export class DialogComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Dialog Component – UI Components',
      description:
        'A window overlaid on either the primary window or another dialog window. Learn how to use standard, declarative, and programmatically closed dialogs.',
    });
  }
  protected readonly defaultSnippet = dialogDefaultSnippet;
  protected readonly declarativeSnippet = dialogDeclarativeSnippet;
  protected readonly closeSnippet = dialogCloseSnippet;

  protected readonly importsSnippet = `
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
`;

  protected readonly skeletonSnippet = `
<hlm-dialog>
  <button hlmDialogTrigger hlmBtn>Open</button>
  <hlm-dialog-content *hlmDialogPortal="let ctx">
    <hlm-dialog-header>
      <h3 hlmDialogTitle>Title</h3>
      <p hlmDialogDescription>Description</p>
    </hlm-dialog-header>
    <hlm-dialog-footer>
      <button hlmBtn hlmDialogClose>Close</button>
    </hlm-dialog-footer>
  </hlm-dialog-content>
</hlm-dialog>
`;
}
