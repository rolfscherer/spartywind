import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { DataTableExampleDefault } from './data-table-example-default';
import { DataTableExampleAdvanced } from './data-table-example-advanced';
import dataTableDefaultSnippet from './data-table-example-default.ts?raw' with {
  loader: 'text',
};
import dataTableAdvancedSnippet from './data-table-example-advanced.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [Tabs, Code, CodePreview, DataTableExampleDefault, DataTableExampleAdvanced],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Data Table</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Powerful table and datagrids powered by TanStack Table and spartan/ui table directives.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A basic data table with client-side filtering and column visibility toggle.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-data-table-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="data-table-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Advanced -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Advanced Styling & Global Filter</h3>
        <p class="text-sm text-muted-foreground">
          This example demonstrates custom cell rendering with badges, colored amounts, and a global
          search filter across all columns.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-data-table-example-advanced />
          </div>
          <app-code secondTab [code]="advancedSnippet" fileName="data-table-example-advanced.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>
        <p class="text-sm text-muted-foreground">
          The Data Table is a combination of TanStack Table for logic and spartan/ui Table
          directives for styling.
        </p>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">TanStack Table</h4>
          <p class="text-sm text-muted-foreground">
            The core logic is provided by <code>@tanstack/angular-table</code>.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Function</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">createAngularTable</td>
                  <td class="py-3">
                    Factory function to create the table instance with reactive state.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">flexRenderComponent</td>
                  <td class="py-3">
                    Helper to render Angular components within table cells or headers.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Table Directives (Helm)</h4>
          <p class="text-sm text-muted-foreground">
            Use these directives to apply spartan/ui styling to your table elements.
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
                  <td class="py-3 font-mono">HlmTableDirective</td>
                  <td class="py-3 font-mono">[hlmTable]</td>
                  <td class="py-3">Styles the table element.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTHeadDirective</td>
                  <td class="py-3 font-mono">[hlmTHead]</td>
                  <td class="py-3">Styles the table header group.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTBodyDirective</td>
                  <td class="py-3 font-mono">[hlmTBody]</td>
                  <td class="py-3">Styles the table body group.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTrDirective</td>
                  <td class="py-3 font-mono">[hlmTr]</td>
                  <td class="py-3">Styles the table row.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmThDirective</td>
                  <td class="py-3 font-mono">[hlmTh]</td>
                  <td class="py-3">Styles the table header cell.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTdDirective</td>
                  <td class="py-3 font-mono">[hlmTd]</td>
                  <td class="py-3">Styles the table data cell.</td>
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
            1. Install TanStack Table
          </h4>
          <app-code [code]="'npm install @tanstack/angular-table'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            2. Add spartan/ui Table
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui table'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            3. Import Table Directives
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class DataTableComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Data Table Component – UI Components',
      description:
        'Powerful data tables built with TanStack Table. Learn how to implement sorting, filtering, and pagination for your data.',
    });
  }
  protected readonly defaultSnippet = dataTableDefaultSnippet;
  protected readonly advancedSnippet = dataTableAdvancedSnippet;

  protected readonly importsSnippet = `
import { HlmTableImports } from '@spartan-ng/helm/table';
import {
  createAngularTable,
  FlexRenderDirective,
  flexRenderComponent
} from '@tanstack/angular-table';
`;
}
