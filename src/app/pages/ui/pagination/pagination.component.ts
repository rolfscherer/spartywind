import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { PaginationExampleDefault } from './pagination-example-default';
import { PaginationExampleIconOnly } from './pagination-example-icon-only';
import { PaginationExampleAdvanced } from './pagination-example-advanced';
import { PaginationExampleAdvancedQuery } from './pagination-example-advanced-query';

@Component({
  selector: 'app-pagination',
  imports: [
    Tabs,
    Code,
    CodePreview,
    PaginationExampleDefault,
    PaginationExampleIconOnly,
    PaginationExampleAdvanced,
    PaginationExampleAdvancedQuery,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Pagination</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Pagination with page navigation, next and previous links to help users navigate through
          large sets of content.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Pagination component provides a suite of tools to manage navigation between multiple
          pages of content. It supports simple link-based navigation as well as advanced numbered
          pagination with automatic state management.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the pagination component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui pagination" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui pagination" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="pagination-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A standard pagination with numbered links, ellipsis, and text buttons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-pagination-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="pagination-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Icon Only -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Icon Only (Previous/Next)</h3>
        <p class="text-sm text-muted-foreground">
          Compact version using only icons for navigation and rounded links.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-pagination-example-icon-only />
          </div>
          <app-code secondTab [code]="iconOnlySnippet" fileName="pagination-example-icon-only.ts" />
        </app-tabs>
      </section>

      <!-- Advanced -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Advanced Numbered Pagination</h3>
        <p class="text-sm text-muted-foreground">
          Fully automated pagination that handles item count, page calculation, and active states.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-pagination-example-advanced />
          </div>
          <app-code secondTab [code]="advancedSnippet" fileName="pagination-example-advanced.ts" />
        </app-tabs>
      </section>

      <!-- Advanced Query -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Advanced - Query Params Sync</h3>
        <p class="text-sm text-muted-foreground">
          Synchronize the pagination state directly with the URL query parameters.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-pagination-example-advanced-query />
          </div>
          <app-code
            secondTab
            [code]="advancedQuerySnippet"
            fileName="pagination-example-advanced-query.ts"
          />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            Pagination consists of several directives to build the structure.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive / Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmPagination</td>
                  <td class="py-3 font-mono">[hlmPagination]</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The root nav container for pagination.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmPaginationContent</td>
                  <td class="py-3 font-mono">[hlmPaginationContent]</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The list container (ul) for items.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmPaginationItem</td>
                  <td class="py-3 font-mono">[hlmPaginationItem]</td>
                  <td class="py-3 text-muted-foreground text-xs">Wraps individual page links.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmNumberedPagination</td>
                  <td class="py-3 font-mono">hlm-numbered-pagination</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    High-level component for automated numbered pagination.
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
export class PaginationComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Pagination Component – UI Components',
      description:
        'A component to navigate through a series of related content. Learn how to use standard pagination, icon-only variants, and advanced query-based navigation.',
    });
  }
  protected readonly usageSnippet = `
import { HlmPaginationImports } from '@spartan-ng/helm/pagination';

@Component({
  imports: [HlmPaginationImports],
  template: \`
    <nav hlmPagination>
      <ul hlmPaginationContent>
        <li hlmPaginationItem>
          <hlm-pagination-previous link="/previous" />
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" isActive>1</a>
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-next link="/next" />
        </li>
      </ul>
    </nav>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmPaginationImports } from '@spartan-ng/helm/pagination';

@Component({
  selector: 'app-pagination-example-default',
  imports: [HlmPaginationImports],
  template: \`
    <nav hlmPagination>
      <ul hlmPaginationContent>
        <li hlmPaginationItem>
          <hlm-pagination-previous link="/ui/menubar" />
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#">1</a>
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" isActive>2</a>
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#">3</a>
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-ellipsis />
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-next link="/ui/popover" />
        </li>
      </ul>
    </nav>
  \`,
})
export class PaginationExampleDefault {}
  `;

  protected readonly iconOnlySnippet = `
import { Component } from '@angular/core';
import { HlmPaginationImports } from '@spartan-ng/helm/pagination';

@Component({
  selector: 'app-pagination-example-icon-only',
  imports: [HlmPaginationImports],
  template: \`
    <nav hlmPagination>
      <ul hlmPaginationContent>
        <li hlmPaginationItem>
          <hlm-pagination-previous iconOnly="true" link="/ui/menubar" class="text-blue-600" />
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" isActive class="rounded-full bg-blue-600 text-white">2</a>
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-next iconOnly="true" link="/ui/popover" class="text-blue-600" />
        </li>
      </ul>
    </nav>
  \`,
})
export class PaginationExampleIconOnly {}
  `;

  protected readonly advancedSnippet = `
import { Component, signal } from '@angular/core';
import { HlmNumberedPagination } from '@spartan-ng/helm/pagination';

@Component({
  selector: 'app-pagination-example-advanced',
  imports: [HlmNumberedPagination],
  template: \`
    <hlm-numbered-pagination
      [(currentPage)]="page"
      [(itemsPerPage)]="pageSize"
      [totalItems]="totalRecords()"
      class="w-full"
    />
  \`,
})
export class PaginationExampleAdvanced {
  public readonly page = signal(1);
  public readonly pageSize = signal(10);
  public readonly totalRecords = signal(120);
}
  `;

  protected readonly advancedQuerySnippet = `
import { Component, computed, inject, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { HlmNumberedPaginationQueryParams } from '@spartan-ng/helm/pagination';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pagination-example-advanced-query',
  imports: [HlmNumberedPaginationQueryParams],
  template: \`
    <hlm-numbered-pagination-query-params
      [currentPage]="page()"
      [(itemsPerPage)]="pageSize"
      [totalItems]="totalProducts()"
      class="w-full"
    />
  \`,
})
export class PaginationExampleAdvancedQuery {
  private readonly _route = inject(ActivatedRoute);

  private readonly _pageQuery = toSignal(
    this._route.queryParamMap.pipe(
      map((params) => {
        const pageQuery = params.get('page');
        return pageQuery ? numberAttribute(pageQuery, 1) : undefined;
      }),
    ),
  );

  public readonly page = computed(() => this._pageQuery() ?? 1);
  public readonly pageSize = signal(10);
  public readonly totalProducts = signal(100);
}
  `;
}
