import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { AutocompleteExampleDefault } from './autocomplete-example-default';
import { AutocompleteExampleClear } from './autocomplete-example-clear';
import { AutocompleteExampleGroup } from './autocomplete-example-group';
import { AutocompleteExampleCountries } from './autocomplete-example-countries';
import { AutocompleteExampleAsync } from './autocomplete-example-async';

import autocompleteDefaultSnippet from './autocomplete-example-default.ts?raw' with {
  loader: 'text',
};
import autocompleteClearSnippet from './autocomplete-example-clear.ts?raw' with {
  loader: 'text',
};
import autocompleteGroupSnippet from './autocomplete-example-group.ts?raw' with {
  loader: 'text',
};
import autocompleteCountriesSnippet from './autocomplete-example-countries.ts?raw' with {
  loader: 'text',
};
import autocompleteAsyncSnippet from './autocomplete-example-async.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-autocomplete',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    AutocompleteExampleDefault,
    AutocompleteExampleClear,
    AutocompleteExampleGroup,
    AutocompleteExampleCountries,
    AutocompleteExampleAsync,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Autocomplete</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Autocomplete input and dropdown selection with filtering options.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">Standard autocomplete with filtering.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-autocomplete-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="autocomplete-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Clear Button -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Clear Button</h3>
        <p class="text-sm text-muted-foreground">
          Autocomplete input with an optional clear button.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-autocomplete-example-clear />
          </div>
          <app-code secondTab [code]="clearSnippet" fileName="autocomplete-example-clear.ts" />
        </app-tabs>
      </section>

      <!-- Grouped -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Groups</h3>
        <p class="text-sm text-muted-foreground">Display options grouped by category.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-autocomplete-example-group />
          </div>
          <app-code secondTab [code]="groupSnippet" fileName="autocomplete-example-group.ts" />
        </app-tabs>
      </section>

      <!-- Countries (Object Values) -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Object Values (Custom Label)</h3>
        <p class="text-sm text-muted-foreground">
          Handling complex objects by providing a custom <code>itemToString</code> function.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-autocomplete-example-countries />
          </div>
          <app-code
            secondTab
            [code]="countriesSnippet"
            fileName="autocomplete-example-countries.ts"
          />
        </app-tabs>
      </section>

      <!-- Async Search -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Async Search</h3>
        <p class="text-sm text-muted-foreground">
          Loading and filtering options from an external data source.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-autocomplete-example-async />
          </div>
          <app-code secondTab [code]="asyncSnippet" fileName="autocomplete-example-async.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui autocomplete'" language="sh" />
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
            The brain directives provide the functional logic and state management for the
            autocomplete.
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
                  <td class="py-3 font-mono">BrnAutocomplete</td>
                  <td class="py-3 font-mono">[brnAutocomplete]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>search: string</code> (Two-way binding)</li>
                      <li><code>itemToString: (item: T) => string</code></li>
                      <li><code>isItemEqualToValue: (item: T, value: T) => boolean</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAutocompleteTrigger</td>
                  <td class="py-3 font-mono">[brnAutocompleteTrigger]</td>
                  <td class="py-3">Trigger for opening the autocomplete content.</td>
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
                  <td class="py-3 font-mono">HlmAutocompleteComponent</td>
                  <td class="py-3 font-mono">hlm-autocomplete</td>
                  <td class="py-3">Main container component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAutocompleteInputDirective</td>
                  <td class="py-3 font-mono">hlm-autocomplete-input</td>
                  <td class="py-3">Styled input field. Inputs: <code>showClear: boolean</code>.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAutocompleteContentDirective</td>
                  <td class="py-3 font-mono">hlm-autocomplete-content</td>
                  <td class="py-3">The overlay container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAutocompleteItemDirective</td>
                  <td class="py-3 font-mono">hlm-autocomplete-item</td>
                  <td class="py-3">Individual option item. Input: <code>value: T</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class AutocompleteComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Autocomplete Component – UI Components',
      description:
        'Autocomplete input and dropdown selection with filtering options. Learn how to handle object values, grouped items, and async search.',
    });
  }
  protected readonly defaultSnippet = autocompleteDefaultSnippet;
  protected readonly clearSnippet = autocompleteClearSnippet;
  protected readonly groupSnippet = autocompleteGroupSnippet;
  protected readonly countriesSnippet = autocompleteCountriesSnippet;
  protected readonly asyncSnippet = autocompleteAsyncSnippet;

  protected readonly importsSnippet = `import { HlmAutocompleteImports } from '@spartan-ng/helm/autocomplete';`;

  protected readonly skeletonSnippet = `<hlm-autocomplete [(search)]="search">
  <hlm-autocomplete-input placeholder="Search..." />
  <hlm-autocomplete-content *hlmAutocompletePortal>
    <hlm-autocomplete-empty>No results found.</hlm-autocomplete-empty>
    <div hlmAutocompleteList>
      @for (option of filteredOptions(); track option) {
        <hlm-autocomplete-item [value]="option">{{ option }}</hlm-autocomplete-item>
      }
    </div>
  </hlm-autocomplete-content>
</hlm-autocomplete>`;
}
