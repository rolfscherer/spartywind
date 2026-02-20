import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ToggleExampleDefault } from './toggle-example-default';
import { ToggleExampleOutline } from './toggle-example-outline';
import { ToggleExampleWithText } from './toggle-example-with-text';
import { ToggleExampleSmall } from './toggle-example-small';
import { ToggleExampleLarge } from './toggle-example-large';
import { ToggleExampleDisabled } from './toggle-example-disabled';
import { ToggleExampleColors } from './toggle-example-colors';
import { ToggleExampleText } from './toggle-example-text';

import toggleDefaultSnippet from './toggle-example-default.ts?raw' with {
  loader: 'text',
};
import toggleOutlineSnippet from './toggle-example-outline.ts?raw' with {
  loader: 'text',
};
import toggleWithTextSnippet from './toggle-example-with-text.ts?raw' with {
  loader: 'text',
};
import toggleSmallSnippet from './toggle-example-small.ts?raw' with {
  loader: 'text',
};
import toggleLargeSnippet from './toggle-example-large.ts?raw' with {
  loader: 'text',
};
import toggleDisabledSnippet from './toggle-example-disabled.ts?raw' with {
  loader: 'text',
};
import toggleColorsSnippet from './toggle-example-colors.ts?raw' with {
  loader: 'text',
};
import toggleTextSnippet from './toggle-example-text.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-toggle',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    ToggleExampleDefault,
    ToggleExampleOutline,
    ToggleExampleWithText,
    ToggleExampleSmall,
    ToggleExampleLarge,
    ToggleExampleDisabled,
    ToggleExampleColors,
    ToggleExampleText,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Toggle</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A two-state button that can be either on or off.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard toggle button.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="toggle-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Outline -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Outline</h3>
        <p class="text-sm text-muted-foreground">A toggle with an outline variant.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-example-outline />
          </div>
          <app-code secondTab [code]="outlineSnippet" fileName="toggle-example-outline.ts" />
        </app-tabs>
      </section>

      <!-- With Text -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Text</h3>
        <p class="text-sm text-muted-foreground">Combining icons and text within a toggle.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-example-with-text />
          </div>
          <app-code secondTab [code]="withTextSnippet" fileName="toggle-example-with-text.ts" />
        </app-tabs>
      </section>

      <!-- Sizes -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Sizes</h3>
        <p class="text-sm text-muted-foreground">Small and large size variations.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <h4 class="text-sm font-medium">Small</h4>
            <app-tabs firstTab="Preview" secondTab="Code">
              <div appCodePreview firstTab>
                <app-toggle-example-small />
              </div>
              <app-code secondTab [code]="smallSnippet" fileName="toggle-example-small.ts" />
            </app-tabs>
          </div>
          <div class="space-y-2">
            <h4 class="text-sm font-medium">Large</h4>
            <app-tabs firstTab="Preview" secondTab="Code">
              <div appCodePreview firstTab>
                <app-toggle-example-large />
              </div>
              <app-code secondTab [code]="largeSnippet" fileName="toggle-example-large.ts" />
            </app-tabs>
          </div>
        </div>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Cool Colors</h3>
        <p class="text-sm text-muted-foreground">
          Custom status colors using Tailwind utility classes.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="toggle-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Text Examples -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Educational Examples</h3>
        <p class="text-sm text-muted-foreground">Use cases for toolbars and security settings.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-example-text />
          </div>
          <app-code secondTab [code]="textSnippet" fileName="toggle-example-text.ts" />
        </app-tabs>
      </section>

      <!-- Disabled -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Disabled</h3>
        <p class="text-sm text-muted-foreground">A disabled toggle button state.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-example-disabled />
          </div>
          <app-code secondTab [code]="disabledSnippet" fileName="toggle-example-disabled.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui toggle'" language="sh" />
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

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The Brain component provides the core logic and accessibility for the toggle.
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
                  <td class="py-3 font-mono">BrnToggle</td>
                  <td class="py-3 font-mono">brn-toggle</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>disabled: boolean</code></li>
                      <li><code>on: boolean</code></li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Helm component provides the spartan/ui styling for the toggle.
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
                  <td class="py-3 font-mono">HlmToggle</td>
                  <td class="py-3 font-mono">button[hlmToggle]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>variant: 'default' | 'outline'</code></li>
                      <li><code>size: 'default' | 'sm' | 'lg'</code></li>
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
export class ToggleComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Toggle Component – UI Components',
      description:
        'A two-state button that can be either on or off. Learn how to use toggle buttons with different variants, sizes, and icons.',
    });
  }
  protected readonly defaultSnippet = toggleDefaultSnippet;
  protected readonly outlineSnippet = toggleOutlineSnippet;
  protected readonly withTextSnippet = toggleWithTextSnippet;
  protected readonly smallSnippet = toggleSmallSnippet;
  protected readonly largeSnippet = toggleLargeSnippet;
  protected readonly disabledSnippet = toggleDisabledSnippet;
  protected readonly colorsSnippet = toggleColorsSnippet;
  protected readonly textSnippet = toggleTextSnippet;

  protected readonly importsSnippet = `
import { HlmToggle } from '@spartan-ng/helm/toggle';
`;

  protected readonly usageSnippet = `
<button hlmToggle>Toggle</button>
`;
}
