import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import {
  TooltipPreviewComponent,
  defaultImports,
  defaultSkeleton,
} from './tooltip-example-default';
import { TooltipPositionComponent } from './tooltip-example-position';
import { TooltipColorsComponent } from './tooltip-example-colors';
import { TooltipTemplateComponent } from './tooltip-example-template';
import { TooltipDisabledComponent } from './tooltip-example-disabled';
import { TooltipTextComponent } from './tooltip-example-text';

import tooltipDefaultSnippet from './tooltip-example-default.ts?raw' with { loader: 'text' };
import tooltipPositionSnippet from './tooltip-example-position.ts?raw' with { loader: 'text' };
import tooltipColorsSnippet from './tooltip-example-colors.ts?raw' with { loader: 'text' };
import tooltipTemplateSnippet from './tooltip-example-template.ts?raw' with { loader: 'text' };
import tooltipDisabledSnippet from './tooltip-example-disabled.ts?raw' with { loader: 'text' };
import tooltipTextSnippet from './tooltip-example-text.ts?raw' with { loader: 'text' };

@Component({
  selector: 'app-tooltip-page',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    TooltipPreviewComponent,
    TooltipPositionComponent,
    TooltipColorsComponent,
    TooltipTemplateComponent,
    TooltipDisabledComponent,
    TooltipTextComponent,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Tooltip</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          A popup that displays information related to an element when the element receives keyboard
          focus or the mouse hovers over it.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard tooltip component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-tooltip-preview />
          </div>
          <app-code secondTab [code]="defaultCode" fileName="tooltip-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>
        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui tooltip'" language="sh" />
        </div>
        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="defaultImports" language="ts" />
        </div>
        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Usage
          </h4>
          <app-code [code]="defaultSkeleton" language="ts" />
        </div>
      </section>

      <!-- Examples -->
      <section class="space-y-12 mt-12 pt-12 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">Examples</h3>

        <!-- Position -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold">Positioning</h4>
          <p class="text-sm text-muted-foreground">
            Available positions are <code class="bg-muted px-1 rounded">top</code>,
            <code class="bg-muted px-1 rounded">bottom</code>,
            <code class="bg-muted px-1 rounded">left</code>, and
            <code class="bg-muted px-1 rounded">right</code>.
          </p>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-tooltip-position />
            </div>
            <app-code secondTab [code]="positionCode" fileName="tooltip-example-position.ts" />
          </app-tabs>
        </div>

        <!-- Colors -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold">Colors</h4>
          <p class="text-sm text-muted-foreground">
            Styling tooltips with status colors for semantic meaning.
          </p>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-tooltip-colors />
            </div>
            <app-code secondTab [code]="colorsCode" fileName="tooltip-example-colors.ts" />
          </app-tabs>
        </div>

        <!-- Template -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold">Custom Templates</h4>
          <p class="text-sm text-muted-foreground">
            Use <code class="bg-muted px-1 rounded">ng-template</code> to display rich content
            within tooltips.
          </p>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-tooltip-template />
            </div>
            <app-code secondTab [code]="templateCode" fileName="tooltip-example-template.ts" />
          </app-tabs>
        </div>

        <!-- Disabled -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold">Disabled State</h4>
          <p class="text-sm text-muted-foreground">
            How to handle tooltips on disabled elements or disabling the tooltip itself.
          </p>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-tooltip-disabled />
            </div>
            <app-code secondTab [code]="disabledCode" fileName="tooltip-example-disabled.ts" />
          </app-tabs>
        </div>

        <!-- Tips & Guidance -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold">Usage Guidance</h4>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-tooltip-text />
            </div>
            <app-code secondTab [code]="textCode" fileName="tooltip-example-text.ts" />
          </app-tabs>
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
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
                  <td class="py-3 font-mono text-primary">HlmTooltip</td>
                  <td class="py-3 font-mono">[hlmTooltip]</td>
                  <td class="py-3">
                    Main directive that provides spartan/ui styling. Inherits Brain API.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="space-y-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Property</th>
                  <th class="py-2 font-semibold">Type</th>
                  <th class="py-2 font-semibold">Default</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">position</td>
                  <td class="py-3 font-mono">'top' | 'bottom' | 'left' | 'right'</td>
                  <td class="py-3 font-mono">'top'</td>
                  <td class="py-3">
                    The side of the host element where the tooltip should appear.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">showDelay</td>
                  <td class="py-3 font-mono">number</td>
                  <td class="py-3 font-mono">0</td>
                  <td class="py-3">Delay (ms) before showing the tooltip.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">hideDelay</td>
                  <td class="py-3 font-mono">number</td>
                  <td class="py-3 font-mono">0</td>
                  <td class="py-3">Delay (ms) before hiding the tooltip.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">tooltipDisabled</td>
                  <td class="py-3 font-mono">boolean</td>
                  <td class="py-3 font-mono">false</td>
                  <td class="py-3">Whether the tooltip should be disabled.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class TooltipComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Tooltip Component – UI Components',
      description:
        'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it. Learn how to use it with different positions and colors.',
    });
  }
  protected readonly defaultCode = tooltipDefaultSnippet;
  protected readonly positionCode = tooltipPositionSnippet;
  protected readonly colorsCode = tooltipColorsSnippet;
  protected readonly templateCode = tooltipTemplateSnippet;
  protected readonly disabledCode = tooltipDisabledSnippet;
  protected readonly textCode = tooltipTextSnippet;

  protected readonly defaultImports = defaultImports;
  protected readonly defaultSkeleton = defaultSkeleton;
}
