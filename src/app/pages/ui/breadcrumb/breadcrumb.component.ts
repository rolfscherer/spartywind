import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { BreadcrumbExampleDefault } from './breadcrumb-example-default';
import { BreadcrumbExampleCustomSeparator } from './breadcrumb-example-custom-separator';
import { BreadcrumbExampleDropdown } from './breadcrumb-example-dropdown';
import { BreadcrumbExampleCollapsed } from './breadcrumb-example-collapsed';

import breadcrumbDefaultSnippet from './breadcrumb-example-default.ts?raw' with {
  loader: 'text',
};
import breadcrumbCustomSeparatorSnippet from './breadcrumb-example-custom-separator.ts?raw' with {
  loader: 'text',
};
import breadcrumbDropdownSnippet from './breadcrumb-example-dropdown.ts?raw' with {
  loader: 'text',
};
import breadcrumbCollapsedSnippet from './breadcrumb-example-collapsed.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    BreadcrumbExampleDefault,
    BreadcrumbExampleCustomSeparator,
    BreadcrumbExampleDropdown,
    BreadcrumbExampleCollapsed,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Breadcrumb</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays the path to the current resource using a hierarchy of links.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A standard breadcrumb with an ellipsis dropdown.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-breadcrumb-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="breadcrumb-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Custom Separator -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Separator</h3>
        <p class="text-sm text-muted-foreground">
          Replace the default chevron with a custom icon to match your design language.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-breadcrumb-example-custom-separator />
          </div>
          <app-code
            secondTab
            [code]="customSeparatorSnippet"
            fileName="breadcrumb-example-custom-separator.ts"
          />
        </app-tabs>
      </section>

      <!-- Dropdown -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Dropdown</h3>
        <p class="text-sm text-muted-foreground">
          Compose breadcrumb items with a dropdown menu for quick navigation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-breadcrumb-example-dropdown />
          </div>
          <app-code secondTab [code]="dropdownSnippet" fileName="breadcrumb-example-dropdown.ts" />
        </app-tabs>
      </section>

      <!-- Collapsed -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Collapsed</h3>
        <p class="text-sm text-muted-foreground">
          Use the ellipsis component to collapse long paths while keeping context.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-breadcrumb-example-collapsed />
          </div>
          <app-code
            secondTab
            [code]="collapsedSnippet"
            fileName="breadcrumb-example-collapsed.ts"
          />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui breadcrumb'" language="sh" />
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

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The breadcrumb directives provide the default spartan/ui styling.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive / Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumb</td>
                  <td class="py-3 font-mono">[hlmBreadcrumb]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>aria-label: string</code> (default: <code>breadcrumb</code>)</li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumbList</td>
                  <td class="py-3 font-mono">[hlmBreadcrumbList]</td>
                  <td class="py-3">—</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumbItem</td>
                  <td class="py-3 font-mono">[hlmBreadcrumbItem]</td>
                  <td class="py-3">—</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumbSeparator</td>
                  <td class="py-3 font-mono">[hlmBreadcrumbSeparator]</td>
                  <td class="py-3">— (can contain custom icon)</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumbLink</td>
                  <td class="py-3 font-mono">[hlmBreadcrumbLink]</td>
                  <td class="py-3">— (uses Angular RouterLink under the hood)</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumbPage</td>
                  <td class="py-3 font-mono">[hlmBreadcrumbPage]</td>
                  <td class="py-3">—</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmBreadcrumbEllipsis</td>
                  <td class="py-3 font-mono">hlm-breadcrumb-ellipsis</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>class: ClassValue</code></li>
                      <li><code>srOnlyText: string</code> (default: <code>More</code>)</li>
                    </ul>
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
export class BreadcrumbComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Breadcrumb Component – UI Components',
      description:
        'Displays the path to the current resource using a hierarchy of links. Learn how to use dropdowns, separators, and collapsed states.',
    });
  }
  protected readonly defaultSnippet = breadcrumbDefaultSnippet;
  protected readonly customSeparatorSnippet = breadcrumbCustomSeparatorSnippet;
  protected readonly dropdownSnippet = breadcrumbDropdownSnippet;
  protected readonly collapsedSnippet = breadcrumbCollapsedSnippet;

  protected readonly importsSnippet = `
import { HlmBreadCrumbImports } from '@spartan-ng/helm/breadcrumb';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSlash, lucideChevronDown } from '@ng-icons/lucide';
`;

  protected readonly skeletonSnippet = `
<nav hlmBreadcrumb>
  <ol hlmBreadcrumbList>
    <li hlmBreadcrumbItem>
      <a hlmBreadcrumbLink link="/">Home</a>
    </li>
    <li hlmBreadcrumbSeparator></li>
    <li hlmBreadcrumbItem>
      <hlm-breadcrumb-ellipsis />
    </li>
    <li hlmBreadcrumbSeparator></li>
    <li hlmBreadcrumbItem>
      <a hlmBreadcrumbLink link="/components">Components</a>
    </li>
    <li hlmBreadcrumbSeparator></li>
    <li hlmBreadcrumbItem>
      <span hlmBreadcrumbPage>Breadcrumb</span>
    </li>
  </ol>
</nav>
`;
}
