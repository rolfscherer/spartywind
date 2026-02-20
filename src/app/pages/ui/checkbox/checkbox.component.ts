import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { CheckboxExampleDefault } from './checkbox-example-default';
import { CheckboxExampleDisabled } from './checkbox-example-disabled';
import { CheckboxExampleForm } from './checkbox-example-form';
import { CheckboxExampleCards } from './checkbox-example-cards';

import checkboxDefaultSnippet from './checkbox-example-default.ts?raw' with {
  loader: 'text',
};
import checkboxDisabledSnippet from './checkbox-example-disabled.ts?raw' with {
  loader: 'text',
};
import checkboxFormSnippet from './checkbox-example-form.ts?raw' with {
  loader: 'text',
};
import checkboxCardsSnippet from './checkbox-example-cards.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    CheckboxExampleDefault,
    CheckboxExampleDisabled,
    CheckboxExampleForm,
    CheckboxExampleCards,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Checkbox</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A control that allows the user to toggle between checked and not checked.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard checkbox component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-checkbox-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="checkbox-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Disabled -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Disabled</h3>
        <p class="text-sm text-muted-foreground">Checkboxes in a disabled state.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-checkbox-example-disabled />
          </div>
          <app-code secondTab [code]="disabledSnippet" fileName="checkbox-example-disabled.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Form</h3>
        <p class="text-sm text-muted-foreground">
          Integration with <code>ngModel</code> for reactive state management.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-checkbox-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="checkbox-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Cards & Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Complex Layouts & Colors</h3>
        <p class="text-sm text-muted-foreground">
          Using checkboxes inside cards and applying custom Tailwind CSS colors.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-checkbox-example-cards class="w-full" />
          </div>
          <app-code secondTab [code]="cardsSnippet" fileName="checkbox-example-cards.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui checkbox'" language="sh" />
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
            The brain directives provide the functional logic and accessibility for the checkbox.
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
                  <td class="py-3 font-mono">BrnCheckbox</td>
                  <td class="py-3 font-mono">[brnCheckbox]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>checked: boolean | 'indeterminate'</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>required: boolean</code></li>
                      <li><code>id: string</code></li>
                      <li><code>name: string</code></li>
                      <li><code>changed: EventEmitter&lt;boolean | 'indeterminate'&gt;</code></li>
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
          <p class="text-sm text-muted-foreground">
            The helm components provide the default spartan/ui styling.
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
                  <td class="py-3 font-mono">HlmCheckbox</td>
                  <td class="py-3 font-mono">hlm-checkbox</td>
                  <td class="py-3">The main styled checkbox component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCheckboxCheckIcon</td>
                  <td class="py-3 font-mono">hlm-checkbox-check-icon</td>
                  <td class="py-3">The icon displayed when checked.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CheckboxComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Checkbox Component – UI Components',
      description:
        'A control that allows the user to toggle between checked and not checked. Learn how to use checkboxes in forms, cards, and with custom styles.',
    });
  }
  protected readonly defaultSnippet = checkboxDefaultSnippet;
  protected readonly disabledSnippet = checkboxDisabledSnippet;
  protected readonly formSnippet = checkboxFormSnippet;
  protected readonly cardsSnippet = checkboxCardsSnippet;

  protected readonly importsSnippet = `
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
`;

  protected readonly skeletonSnippet = `
<hlm-checkbox id="terms" />
<label hlmLabel for="terms">Accept terms</label>
`;
}
