import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { FormFieldExampleDefault } from './form-field-example-default';
import { FormFieldExampleError } from './form-field-example-error';
import { FormFieldExampleForm } from './form-field-example-form';
import { FormFieldExampleDirty } from './form-field-example-dirty';

import formFieldDefaultSnippet from './form-field-example-default.ts?raw' with {
  loader: 'text',
};
import formFieldErrorSnippet from './form-field-example-error.ts?raw' with {
  loader: 'text',
};
import formFieldFormSnippet from './form-field-example-form.ts?raw' with {
  loader: 'text',
};
import formFieldDirtySnippet from './form-field-example-dirty.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    FormFieldExampleDefault,
    FormFieldExampleError,
    FormFieldExampleForm,
    FormFieldExampleDirty,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Form Field</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A wrapper component that provides a consistent layout for form controls, including labels,
          hints, and validation errors.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default & Hints</h3>
        <p class="text-sm text-muted-foreground">
          Combine <code>hlm-form-field</code> with <code>hlm-hint</code> to provide helpful context
          for your users.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-form-field-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="form-field-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Error -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Validation & Errors</h3>
        <p class="text-sm text-muted-foreground">
          Use <code>hlm-error</code> to display validation messages when a form control is invalid
          and has been interacted with.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-form-field-example-error />
          </div>
          <app-code secondTab [code]="errorSnippet" fileName="form-field-example-error.ts" />
        </app-tabs>
      </section>

      <!-- Form Integration -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Complex Form Integration</h3>
        <p class="text-sm text-muted-foreground">
          Seamlessly integrate with Angular Reactive Forms and various controls like inputs and
          selects.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-form-field-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="form-field-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Dirty State -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Immediate Validation</h3>
        <p class="text-sm text-muted-foreground">
          Using <code>ShowOnDirtyErrorStateMatcher</code> to show errors as soon as the user starts
          typing.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-form-field-example-dirty />
          </div>
          <app-code secondTab [code]="dirtySnippet" fileName="form-field-example-dirty.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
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
                  <td class="py-3 font-mono text-primary">HlmFormField</td>
                  <td class="py-3 font-mono">hlm-form-field</td>
                  <td class="py-3">Main wrapper for labels, controls, hints, and errors.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmHint</td>
                  <td class="py-3 font-mono">hlm-hint</td>
                  <td class="py-3">Used to display helpful hint text below the control.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmError</td>
                  <td class="py-3 font-mono">hlm-error</td>
                  <td class="py-3">Used to display validation error messages.</td>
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
          <app-code [code]="'ng g @spartan-ng/cli:ui form-field'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Error State Matcher
          </h4>
          <p class="text-sm text-muted-foreground mb-2">
            To show errors on dirty instead of touched, add this to your component providers:
          </p>
          <app-code [code]="errorMatcherSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class FormFieldComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Form Field Component – UI Components',
      description:
        'A field component that provides labels, error states, and helper text for form controls. Learn how to use it with reactive forms and validation.',
    });
  }
  protected readonly defaultSnippet = formFieldDefaultSnippet;
  protected readonly errorSnippet = formFieldErrorSnippet;
  protected readonly formSnippet = formFieldFormSnippet;
  protected readonly dirtySnippet = formFieldDirtySnippet;

  protected readonly importsSnippet = `
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInputImports } from '@spartan-ng/helm/input';
`;

  protected readonly errorMatcherSnippet = `
providers: [
  { provide: ErrorStateMatcher, useClass: ShowOnDirtyErrorStateMatcher }
]
`;
}
