import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { CommandExampleDefault } from './command-example-default';
import { CommandExampleDialog } from './command-example-dialog';
import { CommandExampleCombobox } from './command-example-combobox';

import commandDefaultSnippet from './command-example-default.ts?raw' with {
  loader: 'text',
};
import commandDialogSnippet from './command-example-dialog.ts?raw' with {
  loader: 'text',
};
import commandComboboxSnippet from './command-example-combobox.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-command',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    CommandExampleDefault,
    CommandExampleDialog,
    CommandExampleCombobox,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Command</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Fast, composable, unstyled command menu for Angular.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">Standard command menu with groups and items.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-command-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="command-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Dialog -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Dialog</h3>
        <p class="text-sm text-muted-foreground">
          Command menu wrapped in a dialog, accessible via a keyboard shortcut.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-command-example-dialog />
          </div>
          <app-code secondTab [code]="dialogSnippet" fileName="command-example-dialog.ts" />
        </app-tabs>
      </section>

      <!-- Combobox -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Combobox</h3>
        <p class="text-sm text-muted-foreground">
          Using the command menu as a search and selection tool inside a popover.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-command-example-combobox />
          </div>
          <app-code secondTab [code]="comboboxSnippet" fileName="command-example-combobox.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui command'" language="sh" />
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

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            Functional logic based on the <code>cmdk</code> pattern.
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
                  <td class="py-3 font-mono">BrnCommand</td>
                  <td class="py-3 font-mono">brn-command, [brnCommand]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>filter: (value: string, search: string) => number</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnCommandItem</td>
                  <td class="py-3 font-mono">[brnCommandItem]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>value: string</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>selected: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">Styling components for the command menu.</p>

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
                  <td class="py-3 font-mono">HlmCommand</td>
                  <td class="py-3 font-mono">hlm-command</td>
                  <td class="py-3">The main container component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCommandDialog</td>
                  <td class="py-3 font-mono">hlm-command-dialog</td>
                  <td class="py-3">
                    Dialog wrapper for command menu. Inputs: <code>state</code>, <code>title</code>,
                    <code>description</code>.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCommandInput</td>
                  <td class="py-3 font-mono">hlm-command-input</td>
                  <td class="py-3">Search input field.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCommandList</td>
                  <td class="py-3 font-mono">hlm-command-list</td>
                  <td class="py-3">Scrollable container for items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCommandItem</td>
                  <td class="py-3 font-mono">[hlmCommandItem]</td>
                  <td class="py-3">A command menu item button.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCommandGroup</td>
                  <td class="py-3 font-mono">hlm-command-group</td>
                  <td class="py-3">Container for grouping items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCommandEmpty</td>
                  <td class="py-3 font-mono">[hlmCommandEmpty]</td>
                  <td class="py-3">
                    Displayed when no results are found. Use with
                    <code>*hlmCommandEmptyState</code>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CommandComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Command Component – UI Components',
      description:
        'Fast, composable, unstyled command menu for Angular. Learn how to use command dialogs and integrate them with comboboxes.',
    });
  }
  protected readonly defaultSnippet = commandDefaultSnippet;
  protected readonly dialogSnippet = commandDialogSnippet;
  protected readonly comboboxSnippet = commandComboboxSnippet;

  protected readonly importsSnippet = `
import { HlmCommandImports } from '@spartan-ng/helm/command';
`;

  protected readonly skeletonSnippet = `
<hlm-command>
  <hlm-command-input placeholder="Type a command or search..." />
  <hlm-command-list>
    <div *hlmCommandEmptyState hlmCommandEmpty>No results found.</div>
    <hlm-command-group>
      <hlm-command-group-label>Suggestions</hlm-command-group-label>
      <button hlm-command-item value="Calendar">Calendar</button>
    </hlm-command-group>
  </hlm-command-list>
</hlm-command>
`;
}
