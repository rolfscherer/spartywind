import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { FieldExampleDefault } from './field-example-default';
import { FieldExampleValidation } from './field-example-validation';
import { FieldExampleLayout } from './field-example-layout';
import { FieldExampleCheckbox } from './field-example-checkbox';
import { FieldExampleRadio } from './field-example-radio';
import { FieldExampleSwitch } from './field-example-switch';

import fieldDefaultSnippet from './field-example-default.ts?raw' with {
  loader: 'text',
};
import fieldValidationSnippet from './field-example-validation.ts?raw' with {
  loader: 'text',
};
import fieldLayoutSnippet from './field-example-layout.ts?raw' with {
  loader: 'text',
};
import fieldCheckboxSnippet from './field-example-checkbox.ts?raw' with {
  loader: 'text',
};
import fieldRadioSnippet from './field-example-radio.ts?raw' with {
  loader: 'text',
};
import fieldSwitchSnippet from './field-example-switch.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-field',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    FieldExampleDefault,
    FieldExampleValidation,
    FieldExampleLayout,
    FieldExampleCheckbox,
    FieldExampleRadio,
    FieldExampleSwitch,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Field</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Combine labels, controls, and help text to compose accessible form fields and grouped
          inputs. Built with accessibility and flexibility in mind.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default & Composition</h3>
        <p class="text-sm text-muted-foreground">
          A typical field structure using labels, inputs, selects, and descriptions within a
          semantic fieldset.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-field-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="field-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Validation -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Validation & Error States</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>hlm-field-error</code> and <code>[attr.data-invalid]</code> to provide clear
          feedback to users.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-field-example-validation />
          </div>
          <app-code secondTab [code]="validationSnippet" fileName="field-example-validation.ts" />
        </app-tabs>
      </section>

      <!-- Layouts -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Responsive Layouts</h3>
        <p class="text-sm text-muted-foreground">
          Switch between vertical, horizontal, and container-responsive orientations effortlessly.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-field-example-layout />
          </div>
          <app-code secondTab [code]="layoutSnippet" fileName="field-example-layout.ts" />
        </app-tabs>
      </section>

      <!-- Checkbox -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Checkbox Groups</h3>
        <p class="text-sm text-muted-foreground">
          Combining checkboxes with fieldsets and descriptions for clear, accessible selection
          lists.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-field-example-checkbox />
          </div>
          <app-code secondTab [code]="checkboxSnippet" fileName="field-example-checkbox.ts" />
        </app-tabs>
      </section>

      <!-- Radio -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Radio Groups</h3>
        <p class="text-sm text-muted-foreground">
          Using radio groups within fields to provide single-choice selections with supporting text.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-field-example-radio />
          </div>
          <app-code secondTab [code]="radioSnippet" fileName="field-example-radio.ts" />
        </app-tabs>
      </section>

      <!-- Switch -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Switch & Toggle</h3>
        <p class="text-sm text-muted-foreground">
          Horizontal field orientation is perfect for toggle switches and configuration settings.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-field-example-switch />
          </div>
          <app-code secondTab [code]="switchSnippet" fileName="field-example-switch.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>
        <p class="text-sm text-muted-foreground">
          The Field component is a set of styling directives designed for accessible form
          composition.
        </p>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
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
                  <td class="py-3 font-mono">HlmFieldDirective</td>
                  <td class="py-3 font-mono">[hlmField]</td>
                  <td class="py-3">
                    Core wrapper for a single field. Supports
                    <code>orientation="vertical | horizontal | responsive"</code>.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldLabelDirective</td>
                  <td class="py-3 font-mono">[hlmFieldLabel]</td>
                  <td class="py-3">Styles the field's label.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldDescriptionDirective</td>
                  <td class="py-3 font-mono">[hlmFieldDescription]</td>
                  <td class="py-3">Styles the helper/description text.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldErrorDirective</td>
                  <td class="py-3 font-mono">hlm-field-error</td>
                  <td class="py-3">The component for displaying validation errors.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldGroupDirective</td>
                  <td class="py-3 font-mono">[hlmFieldGroup]</td>
                  <td class="py-3">Stacks multiple related fields.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldSetDirective</td>
                  <td class="py-3 font-mono">[hlmFieldSet]</td>
                  <td class="py-3">Semantic container for grouping form controls.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldLegendDirective</td>
                  <td class="py-3 font-mono">[hlmFieldLegend]</td>
                  <td class="py-3">Caption for the hlmFieldSet element.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmFieldSeparatorDirective</td>
                  <td class="py-3 font-mono">hlm-field-separator</td>
                  <td class="py-3">Visual divider between fields or groups.</td>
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
            1. Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui field'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            2. Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            3. Basic Anatomy
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class FieldComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Field Component – UI Components',
      description:
        'A comprehensive form field component with label, helper text, and validation support. Learn how to use it with inputs, checkboxes, and radio buttons.',
    });
  }
  protected readonly defaultSnippet = fieldDefaultSnippet;
  protected readonly validationSnippet = fieldValidationSnippet;
  protected readonly layoutSnippet = fieldLayoutSnippet;
  protected readonly checkboxSnippet = fieldCheckboxSnippet;
  protected readonly radioSnippet = fieldRadioSnippet;
  protected readonly switchSnippet = fieldSwitchSnippet;

  protected readonly importsSnippet = `
import { HlmFieldImports } from '@spartan-ng/helm/field';
`;

  protected readonly skeletonSnippet = `
<div hlmField>
  <label hlmFieldLabel for="fullname">Full Name</label>
  <input hlmInput id="fullname" type="text" placeholder="John Doe" />
  <p hlmFieldDescription>Optional description text.</p>
  <hlm-field-error>This field is required.</hlm-field-error>
</div>
`;
}
