import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SpinnerExampleDefault } from './spinner-example-default';
import { SpinnerExampleCustom } from './spinner-example-custom';
import { SpinnerExampleSize } from './spinner-example-size';
import { SpinnerExampleColors } from './spinner-example-colors';
import { SpinnerExampleButton } from './spinner-example-button';
import { SpinnerExampleBadge } from './spinner-example-badge';
import { SpinnerExampleInputGroup } from './spinner-example-input-group';
import { SpinnerExampleEmpty } from './spinner-example-empty';
import { SpinnerExampleItem } from './spinner-example-item';
import { SpinnerExampleText } from './spinner-example-text';

import spinnerDefaultSnippet from './spinner-example-default.ts?raw' with { loader: 'text' };
import spinnerCustomSnippet from './spinner-example-custom.ts?raw' with { loader: 'text' };
import spinnerSizeSnippet from './spinner-example-size.ts?raw' with { loader: 'text' };
import spinnerColorsSnippet from './spinner-example-colors.ts?raw' with { loader: 'text' };
import spinnerButtonSnippet from './spinner-example-button.ts?raw' with { loader: 'text' };
import spinnerBadgeSnippet from './spinner-example-badge.ts?raw' with { loader: 'text' };
import spinnerInputGroupSnippet from './spinner-example-input-group.ts?raw' with { loader: 'text' };
import spinnerEmptySnippet from './spinner-example-empty.ts?raw' with { loader: 'text' };
import spinnerItemSnippet from './spinner-example-item.ts?raw' with { loader: 'text' };
import spinnerTextSnippet from './spinner-example-text.ts?raw' with { loader: 'text' };

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    SpinnerExampleDefault,
    SpinnerExampleCustom,
    SpinnerExampleSize,
    SpinnerExampleColors,
    SpinnerExampleButton,
    SpinnerExampleBadge,
    SpinnerExampleInputGroup,
    SpinnerExampleEmpty,
    SpinnerExampleItem,
    SpinnerExampleText,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Spinner</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Shows a loading spinner to indicate that the app is busy or the page is still loading.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard spinner within an item container.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="spinner-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Custom Icon -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Icon</h3>
        <p class="text-sm text-muted-foreground">Replacing the default spinner icon.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-custom />
          </div>
          <app-code secondTab [code]="customSnippet" fileName="spinner-example-custom.ts" />
        </app-tabs>
      </section>

      <!-- Size -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Size</h3>
        <p class="text-sm text-muted-foreground">Spinners in various sizes using text classes.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-size />
          </div>
          <app-code secondTab [code]="sizeSnippet" fileName="spinner-example-size.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Colors</h3>
        <p class="text-sm text-muted-foreground">
          Customizing colors using Tailwind CSS utility classes.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="spinner-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Button -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Button</h3>
        <p class="text-sm text-muted-foreground">
          Spinners integrated into different button variants.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-button />
          </div>
          <app-code secondTab [code]="buttonSnippet" fileName="spinner-example-button.ts" />
        </app-tabs>
      </section>

      <!-- Badge -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Badge</h3>
        <p class="text-sm text-muted-foreground">
          Spinners within badges to indicate background processing.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-badge />
          </div>
          <app-code secondTab [code]="badgeSnippet" fileName="spinner-example-badge.ts" />
        </app-tabs>
      </section>

      <!-- Input Group -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Input Group</h3>
        <p class="text-sm text-muted-foreground">
          Spinners as addons in input groups for validation or search states.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-input-group />
          </div>
          <app-code
            secondTab
            [code]="inputGroupSnippet"
            fileName="spinner-example-input-group.ts"
          />
        </app-tabs>
      </section>

      <!-- Empty -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Empty State</h3>
        <p class="text-sm text-muted-foreground">
          Using spinners in empty state placeholders during initial data fetch.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-empty />
          </div>
          <app-code secondTab [code]="emptySnippet" fileName="spinner-example-empty.ts" />
        </app-tabs>
      </section>

      <!-- Item -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Item</h3>
        <p class="text-sm text-muted-foreground">
          Spinners in list items to show individual record loading.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-item />
          </div>
          <app-code secondTab [code]="itemSnippet" fileName="spinner-example-item.ts" />
        </app-tabs>
      </section>

      <!-- Text Examples -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Educational Examples</h3>
        <p class="text-sm text-muted-foreground">
          Meaningful contexts for using spinners in your application.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-spinner-example-text />
          </div>
          <app-code secondTab [code]="textSnippet" fileName="spinner-example-text.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui spinner'" language="sh" />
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
            The Helm component provides the spartan/ui styling for the spinner.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmSpinner</td>
                  <td class="py-3 font-mono">hlm-spinner</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>icon: string</code> (Default: <code>'lucideLoader2'</code>)</li>
                      <li><code>class: string</code></li>
                    </ul>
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
            Spinner is currently a styling-only component and does not have a Brain implementation.
          </p>
        </div>
      </section>
    </div>
  `,
})
export class SpinnerComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Spinner Component – UI Components',
      description:
        'A visual indicator for indeterminate loading states. Learn how to use spinners in buttons, badges, and with custom colors and sizes.',
    });
  }
  protected readonly defaultSnippet = spinnerDefaultSnippet;
  protected readonly customSnippet = spinnerCustomSnippet;
  protected readonly sizeSnippet = spinnerSizeSnippet;
  protected readonly colorsSnippet = spinnerColorsSnippet;
  protected readonly buttonSnippet = spinnerButtonSnippet;
  protected readonly badgeSnippet = spinnerBadgeSnippet;
  protected readonly inputGroupSnippet = spinnerInputGroupSnippet;
  protected readonly emptySnippet = spinnerEmptySnippet;
  protected readonly itemSnippet = spinnerItemSnippet;
  protected readonly textSnippet = spinnerTextSnippet;

  protected readonly importsSnippet = `
import { HlmSpinner } from '@spartan-ng/helm/spinner';
`;

  protected readonly usageSnippet = `
<hlm-spinner />
`;
}
