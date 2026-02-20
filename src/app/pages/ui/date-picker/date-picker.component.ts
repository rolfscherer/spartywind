import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { DatePickerExampleDefault } from './date-picker-example-default';
import { DatePickerExampleForm } from './date-picker-example-form';
import { DatePickerExampleRange } from './date-picker-example-range';
import { DatePickerExampleFormat } from './date-picker-example-format';

import datePickerDefaultSnippet from './date-picker-example-default.ts?raw' with {
  loader: 'text',
};
import datePickerFormSnippet from './date-picker-example-form.ts?raw' with {
  loader: 'text',
};
import datePickerRangeSnippet from './date-picker-example-range.ts?raw' with {
  loader: 'text',
};
import datePickerFormatSnippet from './date-picker-example-format.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    DatePickerExampleDefault,
    DatePickerExampleForm,
    DatePickerExampleRange,
    DatePickerExampleFormat,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Date Picker</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A flexible date picker component built on top of Popover and Calendar, supporting single
          dates, ranges, and custom formatting.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          Standard date picker with constraints and automatic closing on selection.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-date-picker-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="date-picker-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Reactive Form</h3>
        <p class="text-sm text-muted-foreground">
          Integration with Angular Reactive Forms for seamless data management and validation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-date-picker-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="date-picker-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Range -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Range Picker</h3>
        <p class="text-sm text-muted-foreground">
          Allows users to select a start and end date for intervals like vacations or rentals.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-date-picker-example-range />
          </div>
          <app-code secondTab [code]="rangeSnippet" fileName="date-picker-example-range.ts" />
        </app-tabs>
      </section>

      <!-- Format -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Formatting</h3>
        <p class="text-sm text-muted-foreground">
          Demonstrates how to use Luxon for localized or custom date display formats.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-date-picker-example-format />
          </div>
          <app-code secondTab [code]="formatSnippet" fileName="date-picker-example-format.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm Components & Directives</h4>
          <p class="text-sm text-muted-foreground">
            The Date Picker uses a set of components and utility functions for styling and
            configuration.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">hlm-date-picker</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>min: Date</code></li>
                      <li><code>max: Date</code></li>
                      <li><code>autoCloseOnSelect: boolean</code></li>
                      <li><code>formatDate: (date: Date) => string</code></li>
                    </ul>
                  </td>
                  <td class="py-3">Standard date picker component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">hlm-date-range-picker</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>min: Date</code></li>
                      <li><code>max: Date</code></li>
                      <li><code>autoCloseOnEndSelection: boolean</code></li>
                    </ul>
                  </td>
                  <td class="py-3">Component for selecting date ranges.</td>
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
          <app-code [code]="'ng g @spartan-ng/cli:ui date-picker'" language="sh" />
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
export class DatePickerComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Date Picker Component – UI Components',
      description:
        'A date picker component that allows users to select a date from a calendar. Learn how to use it in forms, with date ranges, and custom formats.',
    });
  }
  protected readonly defaultSnippet = datePickerDefaultSnippet;
  protected readonly formSnippet = datePickerFormSnippet;
  protected readonly rangeSnippet = datePickerRangeSnippet;
  protected readonly formatSnippet = datePickerFormatSnippet;

  protected readonly importsSnippet = `
import { HlmDatePickerModule } from '@spartan-ng/helm/date-picker';
import { HlmLabel } from '@spartan-ng/helm/label';
`;

  protected readonly skeletonSnippet = `
<hlm-date-picker [min]="minDate" [max]="maxDate">
  <span>Pick a date</span>
</hlm-date-picker>
`;
}
