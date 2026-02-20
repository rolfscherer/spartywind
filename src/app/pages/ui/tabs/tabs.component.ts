import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { TabsExampleDefault } from './tabs-example-default';
import { TabsExampleVertical } from './tabs-example-vertical';
import { TabsExamplePaginated } from './tabs-example-paginated';
import { TabsExampleVariants } from './tabs-example-variants';
import { TabsExampleInput } from './tabs-example-input';

import tabsDefaultSnippet from './tabs-example-default.ts?raw' with {
  loader: 'text',
};
import tabsVerticalSnippet from './tabs-example-vertical.ts?raw' with {
  loader: 'text',
};
import tabsPaginatedSnippet from './tabs-example-paginated.ts?raw' with {
  loader: 'text',
};
import tabsVariantsSnippet from './tabs-example-variants.ts?raw' with {
  loader: 'text',
};
import tabsInputSnippet from './tabs-example-input.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-ui-tabs',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    TabsExampleDefault,
    TabsExampleVertical,
    TabsExamplePaginated,
    TabsExampleVariants,
    TabsExampleInput,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Tabs</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A set of layered sections of content—known as tab panels—that are displayed one at a time.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A standard tab implementation with card-based content.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-tabs-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="tabs-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Vertical -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Vertical</h3>
        <p class="text-sm text-muted-foreground">
          Tabs displayed vertically, useful for settings or side navigation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-tabs-example-vertical />
          </div>
          <app-code secondTab [code]="verticalSnippet" fileName="tabs-example-vertical.ts" />
        </app-tabs>
      </section>

      <!-- Paginated -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Paginated</h3>
        <p class="text-sm text-muted-foreground">
          Automatically adds navigation buttons when there are too many tabs to fit.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-tabs-example-paginated />
          </div>
          <app-code secondTab [code]="paginatedSnippet" fileName="tabs-example-paginated.ts" />
        </app-tabs>
      </section>

      <!-- Variants -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Variants & Icons</h3>
        <p class="text-sm text-muted-foreground">
          Different visual styles and integration with Lucide icons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-tabs-example-variants />
          </div>
          <app-code secondTab [code]="variantsSnippet" fileName="tabs-example-variants.ts" />
        </app-tabs>
      </section>

      <!-- With Input -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Integration</h3>
        <p class="text-sm text-muted-foreground">
          Integration with other components like inputs and buttons in the header area.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-tabs-example-input />
          </div>
          <app-code secondTab [code]="inputSnippet" fileName="tabs-example-input.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui tabs'" language="sh" />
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
            The Brain component provides the core logic and accessibility for the tabs.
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
                  <td class="py-3 font-mono">BrnTabs</td>
                  <td class="py-3 font-mono">brn-tabs</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>tab: string</code> - The active tab value.</li>
                      <li><code>orientation: 'horizontal' | 'vertical'</code></li>
                      <li><code>direction: 'ltr' | 'rtl'</code></li>
                      <li><code>activationMode: 'automatic' | 'manual'</code></li>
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
            The Helm component provides the spartan/ui styling for the tabs.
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
                  <td class="py-3 font-mono">HlmTabs</td>
                  <td class="py-3 font-mono">hlm-tabs</td>
                  <td class="py-3">Main container for tabs.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTabsList</td>
                  <td class="py-3 font-mono">hlm-tabs-list</td>
                  <td class="py-3">
                    Container for tab triggers. Supports <code>variant="line"</code>.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTabsTrigger</td>
                  <td class="py-3 font-mono">button[hlmTabsTrigger]</td>
                  <td class="py-3">The button that activates a tab.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTabsContent</td>
                  <td class="py-3 font-mono">[hlmTabsContent]</td>
                  <td class="py-3">The content panel associated with a tab.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmTabsPaginatedList</td>
                  <td class="py-3 font-mono">hlm-paginated-tabs-list</td>
                  <td class="py-3">Paginated alternative to HlmTabsList.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class TabsComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Tabs Component – UI Components',
      description:
        'A set of layered sections of content—known as tab panels—that are displayed one at a time. Learn how to use horizontal, vertical, and paginated tabs.',
    });
  }
  protected readonly defaultSnippet = tabsDefaultSnippet;
  protected readonly verticalSnippet = tabsVerticalSnippet;
  protected readonly paginatedSnippet = tabsPaginatedSnippet;
  protected readonly variantsSnippet = tabsVariantsSnippet;
  protected readonly inputSnippet = tabsInputSnippet;

  protected readonly importsSnippet = `
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
`;

  protected readonly usageSnippet = `
<hlm-tabs tab="home">
  <hlm-tabs-list>
    <button hlmTabsTrigger="home">Home</button>
    <button hlmTabsTrigger="settings">Settings</button>
  </hlm-tabs-list>
  <div hlmTabsContent="home">Welcome home!</div>
  <div hlmTabsContent="settings">Configuration page.</div>
</hlm-tabs>
`;
}
