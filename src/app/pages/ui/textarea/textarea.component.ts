import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { TextareaExampleDefault } from './textarea-example-default';
import { TextareaExampleDisabled } from './textarea-example-disabled';
import { TextareaExampleLabel } from './textarea-example-label';
import { TextareaExampleButton } from './textarea-example-button';
import { TextareaExampleForm } from './textarea-example-form';

import textareaDefaultSnippet from './textarea-example-default.ts?raw' with {
  loader: 'text',
};
import textareaDisabledSnippet from './textarea-example-disabled.ts?raw' with {
  loader: 'text',
};
import textareaLabelSnippet from './textarea-example-label.ts?raw' with {
  loader: 'text',
};
import textareaButtonSnippet from './textarea-example-button.ts?raw' with {
  loader: 'text',
};
import textareaFormSnippet from './textarea-example-form.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    TextareaExampleDefault,
    TextareaExampleDisabled,
    TextareaExampleLabel,
    TextareaExampleButton,
    TextareaExampleForm,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Textarea</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays a form textarea or a component that looks like a textarea.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard textarea component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-textarea-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="textarea-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Disabled -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Disabled</h3>
        <p class="text-sm text-muted-foreground">
          The textarea can be disabled to prevent user interaction.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-textarea-example-disabled />
          </div>
          <app-code secondTab [code]="disabledSnippet" fileName="textarea-example-disabled.ts" />
        </app-tabs>
      </section>

      <!-- With Label -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Label</h3>
        <p class="text-sm text-muted-foreground">
          Using a label to provide context for the textarea.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-textarea-example-label />
          </div>
          <app-code secondTab [code]="labelSnippet" fileName="textarea-example-label.ts" />
        </app-tabs>
      </section>

      <!-- With Button -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Button</h3>
        <p class="text-sm text-muted-foreground">Combining a textarea with a submit button.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-textarea-example-button />
          </div>
          <app-code secondTab [code]="buttonSnippet" fileName="textarea-example-button.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Reactive Forms</h3>
        <p class="text-sm text-muted-foreground">Using the textarea with Angular Reactive Forms.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-textarea-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="textarea-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui textarea'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Usage
          </h4>
          <app-code [code]="usageSnippet" language="ts" />
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Helm API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Helm component provides the spartan/ui styling for the textarea.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTextarea</td>
                  <td class="py-3 font-mono">[hlmTextarea]</td>
                  <td class="py-3">
                    The main directive that provides the spartan/ui styling for the textarea
                    element.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Brain API -->
        <div class="space-y-4 mt-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            Textarea is currently a styling-only component and does not have a Brain implementation.
          </p>
        </div>
      </section>
    </div>
  `,
})
export class TextareaComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Textarea Component – UI Components',
      description:
        'A multi-line text input component. Learn how to use textareas with labels, buttons, disabled states, and in reactive forms.',
    });
  }
  protected readonly defaultSnippet = textareaDefaultSnippet;
  protected readonly disabledSnippet = textareaDisabledSnippet;
  protected readonly labelSnippet = textareaLabelSnippet;
  protected readonly buttonSnippet = textareaButtonSnippet;
  protected readonly formSnippet = textareaFormSnippet;

  protected readonly importsSnippet = `
import { HlmTextarea } from '@spartan-ng/helm/textarea';
`;

  protected readonly usageSnippet = `
<textarea hlmTextarea placeholder="Type your message here."></textarea>
`;
}
