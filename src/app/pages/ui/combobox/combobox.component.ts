import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ComboboxExampleDefault } from './combobox-example-default';
import { ComboboxExampleMultiple } from './combobox-example-multiple';
import { ComboboxExampleGroup } from './combobox-example-group';
import { ComboboxExampleAsync } from './combobox-example-async';
import { ComboboxExampleTrigger } from './combobox-example-trigger';

import comboboxDefaultSnippet from './combobox-example-default.ts?raw' with {
  loader: 'text',
};
import comboboxMultipleSnippet from './combobox-example-multiple.ts?raw' with {
  loader: 'text',
};
import comboboxGroupSnippet from './combobox-example-group.ts?raw' with {
  loader: 'text',
};
import comboboxAsyncSnippet from './combobox-example-async.ts?raw' with {
  loader: 'text',
};
import comboboxTriggerSnippet from './combobox-example-trigger.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-combobox',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    ComboboxExampleDefault,
    ComboboxExampleMultiple,
    ComboboxExampleGroup,
    ComboboxExampleAsync,
    ComboboxExampleTrigger,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Combobox</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          An autocomplete input and command menu hybrid for selection and filtering.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default (Single Selection)</h3>
        <p class="text-sm text-muted-foreground">The standard combobox with an input field.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-combobox-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="combobox-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Multiple -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Multiple Selection (Chips)</h3>
        <p class="text-sm text-muted-foreground">
          Allows selecting multiple items which are displayed as removable chips.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-combobox-example-multiple />
          </div>
          <app-code secondTab [code]="multipleSnippet" fileName="combobox-example-multiple.ts" />
        </app-tabs>
      </section>

      <!-- Trigger -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Popup (Trigger Button)</h3>
        <p class="text-sm text-muted-foreground">
          Use a button as a trigger to open the combobox content in a popover.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-combobox-example-trigger />
          </div>
          <app-code secondTab [code]="triggerSnippet" fileName="combobox-example-trigger.ts" />
        </app-tabs>
      </section>

      <!-- Groups -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Groups & Add-ons</h3>
        <p class="text-sm text-muted-foreground">
          Group related items and add prefix icons to the input.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-combobox-example-group />
          </div>
          <app-code secondTab [code]="groupSnippet" fileName="combobox-example-group.ts" />
        </app-tabs>
      </section>

      <!-- Async -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Async Search</h3>
        <p class="text-sm text-muted-foreground">
          Load options from an external data source with loading states.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-combobox-example-async />
          </div>
          <app-code secondTab [code]="asyncSnippet" fileName="combobox-example-async.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui combobox'" language="sh" />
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
            The functional logic and state management for the combobox.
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
                  <td class="py-3 font-mono">BrnCombobox</td>
                  <td class="py-3 font-mono">[brnCombobox]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>value: T</code></li>
                      <li><code>search: string</code></li>
                      <li><code>multiple: boolean</code></li>
                      <li><code>disabled: boolean</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnComboboxInput</td>
                  <td class="py-3 font-mono">[brnComboboxInput]</td>
                  <td class="py-3">Handles search filtering and accessibility.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnComboboxItem</td>
                  <td class="py-3 font-mono">[brnComboboxItem]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>value: T</code></li>
                      <li><code>disabled: boolean</code></li>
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
          <p class="text-sm text-muted-foreground">Styling components for the combobox suite.</p>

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
                  <td class="py-3 font-mono">HlmCombobox</td>
                  <td class="py-3 font-mono">hlm-combobox</td>
                  <td class="py-3">Main container for single selection.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmComboboxMultiple</td>
                  <td class="py-3 font-mono">hlm-combobox-multiple</td>
                  <td class="py-3">Container for multiple selection.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmComboboxInput</td>
                  <td class="py-3 font-mono">hlm-combobox-input</td>
                  <td class="py-3">The search input component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmComboboxChips</td>
                  <td class="py-3 font-mono">hlm-combobox-chips</td>
                  <td class="py-3">Wrapper for the list of selected items (multiple mode).</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmComboboxContent</td>
                  <td class="py-3 font-mono">hlm-combobox-content</td>
                  <td class="py-3">The floating dropdown container.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ComboboxComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Combobox Component – UI Components',
      description:
        'An autocomplete input and command menu hybrid for selection and filtering. Learn how to use single and multiple selection, grouped items, and async search.',
    });
  }
  protected readonly defaultSnippet = comboboxDefaultSnippet;
  protected readonly multipleSnippet = comboboxMultipleSnippet;
  protected readonly groupSnippet = comboboxGroupSnippet;
  protected readonly asyncSnippet = comboboxAsyncSnippet;
  protected readonly triggerSnippet = comboboxTriggerSnippet;

  protected readonly importsSnippet = `
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
`;

  protected readonly skeletonSnippet = `
<hlm-combobox>
  <hlm-combobox-input placeholder="Select item..." />
  <hlm-combobox-content *hlmComboboxPortal>
    <hlm-combobox-empty>No items found.</hlm-combobox-empty>
    <div hlmComboboxList>
      @for (item of items; track item.id) {
        <hlm-combobox-item [value]="item.value">{{ item.label }}</hlm-combobox-item>
      }
    </div>
  </hlm-combobox-content>
</hlm-combobox>
`;
}
