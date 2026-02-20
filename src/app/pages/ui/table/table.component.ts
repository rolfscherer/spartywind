import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { TableExampleDefault } from './table-example-default';
import { TableExampleStatus } from './table-example-status';
import { TableExampleFiles } from './table-example-files';

import tableDefaultSnippet from './table-example-default.ts?raw' with {
  loader: 'text',
};
import tableStatusSnippet from './table-example-status.ts?raw' with {
  loader: 'text',
};
import tableFilesSnippet from './table-example-files.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [Tabs, Code, CodePreview, TableExampleDefault, TableExampleStatus, TableExampleFiles],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Table</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A responsive table component for displaying data in a structured format.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard table with invoices data.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-table-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="table-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Status -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Project Status</h3>
        <p class="text-sm text-muted-foreground">
          Using badges within table cells to show status colors.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-table-example-status />
          </div>
          <app-code secondTab [code]="statusSnippet" fileName="table-example-status.ts" />
        </app-tabs>
      </section>

      <!-- Files -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">File Browser</h3>
        <p class="text-sm text-muted-foreground">
          Integrating icons into tables for better visual identification.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-table-example-files />
          </div>
          <app-code secondTab [code]="filesSnippet" fileName="table-example-files.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui table'" language="sh" />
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
            The Helm directives provide the spartan/ui styling for the table.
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
                  <td class="py-3 font-mono">HlmTable</td>
                  <td class="py-3 font-mono">[hlmTable]</td>
                  <td class="py-3">Main table directive for layout and typography.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTableContainer</td>
                  <td class="py-3 font-mono">[hlmTableContainer]</td>
                  <td class="py-3">
                    Container for the table, handles overflow and rounded corners.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTHead</td>
                  <td class="py-3 font-mono">[hlmTHead]</td>
                  <td class="py-3">Styles for the table header section.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTBody</td>
                  <td class="py-3 font-mono">[hlmTBody]</td>
                  <td class="py-3">Styles for the table body section.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTFoot</td>
                  <td class="py-3 font-mono">[hlmTFoot]</td>
                  <td class="py-3">Styles for the table footer section.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTr</td>
                  <td class="py-3 font-mono">[hlmTr]</td>
                  <td class="py-3">Styles for table rows.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTh</td>
                  <td class="py-3 font-mono">[hlmTh]</td>
                  <td class="py-3">Styles for table header cells.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTd</td>
                  <td class="py-3 font-mono">[hlmTd]</td>
                  <td class="py-3">Styles for table data cells.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCaption</td>
                  <td class="py-3 font-mono">[hlmCaption]</td>
                  <td class="py-3">Styles for the table caption.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Brain API -->
        <div class="space-y-4 mt-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The Table component is currently styling-only and does not have a Brain implementation
            for logic. For logic-heavy tables, consider using the
            <strong>Data Table</strong> component.
          </p>
        </div>
      </section>
    </div>
  `,
})
export class TableComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Table Component – UI Components',
      description:
        'A responsive table component for displaying structured data. Learn how to use table headers, rows, and cells with custom styles and status indicators.',
    });
  }
  protected readonly defaultSnippet = tableDefaultSnippet;
  protected readonly statusSnippet = tableStatusSnippet;
  protected readonly filesSnippet = tableFilesSnippet;

  protected readonly importsSnippet = `
import { HlmTableImports } from '@spartan-ng/helm/table';
`;

  protected readonly usageSnippet = `
<div hlmTableContainer>
  <table hlmTable>
    <thead hlmTHead>
      <tr hlmTr>
        <th hlmTh>Name</th>
        <th hlmTh>Value</th>
      </tr>
    </thead>
    <tbody hlmTBody>
      <tr hlmTr>
        <td hlmTd>Item 1</td>
        <td hlmTd>100</td>
      </tr>
    </tbody>
  </table>
</div>
`;
}
