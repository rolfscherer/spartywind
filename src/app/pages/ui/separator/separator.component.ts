import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SeparatorExampleDefault } from './separator-example-default';
import { SeparatorExampleColors } from './separator-example-colors';

@Component({
  selector: 'app-separator',
  imports: [Tabs, Code, CodePreview, SeparatorExampleDefault, SeparatorExampleColors],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Separator</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Visually or semantically separates content within a layout.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Separator component is used to create a clear visual distinction between different
          sections of content. It supports both horizontal and vertical orientations and can be
          easily styled using Tailwind CSS.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the separator component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui separator" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui separator" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="separator-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A basic separator used to divide text and navigation links.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-separator-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="separator-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Themed & Colored</h3>
        <p class="text-sm text-muted-foreground">
          Customizing the look of separators using semantic colors and varying heights/widths.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-separator-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="separator-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The BrnSeparator component provides the core logic and accessibility for the separator.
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
                  <td class="py-3 font-mono">BrnSeparator</td>
                  <td class="py-3 font-mono">[brnSeparator], brn-separator</td>
                  <td class="py-3 text-muted-foreground">
                    <div class="space-y-1">
                      <div><code class="text-xs">orientation: 'horizontal' | 'vertical'</code></div>
                      <div><code class="text-xs">decorative: boolean</code></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The HlmSeparator component provides spartan/ui styling and supports accessibility
            attributes.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Class / Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmSeparator</td>
                  <td class="py-3 font-mono">hlm-separator</td>
                  <td class="py-3 text-muted-foreground">
                    The main component for rendering a separator line.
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
export class SeparatorComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Separator Component – UI Components',
      description:
        'Visually or semantically separates content. Explore how to use separators with different orientations and colors.',
    });
  }
  protected readonly usageSnippet = `
import { HlmSeparator } from '@spartan-ng/helm/separator';

@Component({
  imports: [HlmSeparator],
  template: '<hlm-separator />',
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmSeparator } from '@spartan-ng/helm/separator';

@Component({
  selector: 'app-separator-example-default',
  imports: [HlmSeparator],
  template: \`
    <div>
      <div class="space-y-1">
        <h4 class="text-sm font-semibold leading-none">Radix Primitives</h4>
        <p class="text-sm text-muted-foreground">An open-source UI component library.</p>
      </div>
      <hlm-separator class="my-4" />
      <div class="flex h-5 items-center space-x-4 text-sm font-medium">
        <div>Blog</div>
        <hlm-separator orientation="vertical" />
        <div>Docs</div>
        <hlm-separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  \`,
})
export class SeparatorExampleDefault {}
  `;

  protected readonly colorsSnippet = `
import { Component } from '@angular/core';
import { HlmSeparator } from '@spartan-ng/helm/separator';

@Component({
  selector: 'app-separator-example-colors',
  imports: [HlmSeparator],
  template: \`
    <div class="flex flex-col gap-8">
      <div class="space-y-4">
        <div class="text-blue-600 font-bold">System Analysis</div>
        <hlm-separator class="bg-blue-500/50" />
      </div>

      <div class="space-y-4 p-4 border border-destructive/20 bg-destructive/5 rounded-lg">
        <div class="text-destructive font-bold">Danger Zone Area</div>
        <hlm-separator class="bg-destructive/50" />
        <div class="flex h-5 items-center space-x-4 text-xs font-mono text-destructive/80">
          <div>Wipe Data</div>
          <hlm-separator orientation="vertical" class="bg-destructive/30" />
          <div>Purge Logs</div>
        </div>
      </div>
    </div>
  \`,
})
export class SeparatorExampleColors {}
  `;
}
