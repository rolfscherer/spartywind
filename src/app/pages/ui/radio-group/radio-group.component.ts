import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { RadioGroupExampleDefault } from './radio-group-example-default';
import { RadioGroupExampleCard } from './radio-group-example-card';
import { RadioGroupExampleForm } from './radio-group-example-form';

import radioGroupDefaultSnippet from './radio-group-example-default.ts?raw' with {
  loader: 'text',
};
import radioGroupCardSnippet from './radio-group-example-card.ts?raw' with {
  loader: 'text',
};
import radioGroupFormSnippet from './radio-group-example-form.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-radio-group',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    RadioGroupExampleDefault,
    RadioGroupExampleCard,
    RadioGroupExampleForm,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Radio Group</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A set of checkable buttons—known as radio buttons—where no more than one of the buttons
          can be checked at a time.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          The standard radio group with multiple options and accessible labels.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-radio-group-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="radio-group-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Card Layout -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Card Layout</h3>
        <p class="text-sm text-muted-foreground">
          Radio buttons styled as interactive cards, often used for payment methods or plan
          selection.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-radio-group-example-card />
          </div>
          <app-code secondTab [code]="cardSnippet" fileName="radio-group-example-card.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Form</h3>
        <p class="text-sm text-muted-foreground">
          Using Radio Group within an Angular Reactive Form with validation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-radio-group-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="radio-group-example-form.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The brain directives provide the functional logic and state management for the radio
            group.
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
                  <td class="py-3 font-mono">BrnRadioGroup</td>
                  <td class="py-3 font-mono">brn-radio-group, [brnRadioGroup]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>value: any</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>required: boolean</code></li>
                      <li><code>valueChange: EventEmitter&lt;any&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnRadio</td>
                  <td class="py-3 font-mono">brn-radio, [brnRadio]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>value: any</code></li>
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
          <p class="text-sm text-muted-foreground">
            The helm directives provide the default spartan/ui styling for the radio group.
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
                  <td class="py-3 font-mono">HlmRadioGroup</td>
                  <td class="py-3 font-mono">hlm-radio-group, [hlmRadioGroup]</td>
                  <td class="py-3">Main container with grid layout.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmRadio</td>
                  <td class="py-3 font-mono">hlm-radio</td>
                  <td class="py-3">
                    Individual radio item wrapper that handles states and layout.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmRadioIndicator</td>
                  <td class="py-3 font-mono">hlm-radio-indicator</td>
                  <td class="py-3">The visual circle indicator showing the checked state.</td>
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
          <app-code [code]="'ng g @spartan-ng/cli:ui radio-group'" language="sh" />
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
export class RadioGroupComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Radio Group Component – UI Components',
      description:
        'A set of checkable buttons—known as radio buttons—where no more than one can be checked at a time. Learn how to use them in cards and forms.',
    });
  }
  protected readonly defaultSnippet = radioGroupDefaultSnippet;
  protected readonly cardSnippet = radioGroupCardSnippet;
  protected readonly formSnippet = radioGroupFormSnippet;

  protected readonly importsSnippet = `
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';
import { HlmLabel } from '@spartan-ng/helm/label';
`;

  protected readonly skeletonSnippet = `
<hlm-radio-group>
  <div class="flex items-center gap-3">
    <hlm-radio value="option-one" id="option-one">
      <hlm-radio-indicator indicator />
    </hlm-radio>
    <label hlmLabel for="option-one">Option One</label>
  </div>
  <div class="flex items-center gap-3">
    <hlm-radio value="option-two" id="option-two">
      <hlm-radio-indicator indicator />
    </hlm-radio>
    <label hlmLabel for="option-two">Option Two</label>
  </div>
</hlm-radio-group>
`;
}
