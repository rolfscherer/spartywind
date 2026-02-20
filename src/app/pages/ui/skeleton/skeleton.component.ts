import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SkeletonExampleDefault } from './skeleton-example-default';
import { SkeletonExampleCard } from './skeleton-example-card';
import { SkeletonExampleColors } from './skeleton-example-colors';
import { SkeletonExampleText } from './skeleton-example-text';

import skeletonDefaultSnippet from './skeleton-example-default.ts?raw' with {
  loader: 'text',
};
import skeletonCardSnippet from './skeleton-example-card.ts?raw' with {
  loader: 'text',
};
import skeletonColorsSnippet from './skeleton-example-colors.ts?raw' with {
  loader: 'text',
};
import skeletonTextSnippet from './skeleton-example-text.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    SkeletonExampleDefault,
    SkeletonExampleCard,
    SkeletonExampleColors,
    SkeletonExampleText,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Skeleton</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Use to show a placeholder while content is loading.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard skeleton placeholder.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-skeleton-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="skeleton-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Card -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Card</h3>
        <p class="text-sm text-muted-foreground">A skeleton layout matching a card structure.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-skeleton-example-card />
          </div>
          <app-code secondTab [code]="cardSnippet" fileName="skeleton-example-card.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Colors</h3>
        <p class="text-sm text-muted-foreground">
          Skeletons can be customized with different background colors to match your theme.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-skeleton-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="skeleton-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Text Examples -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Educational Examples</h3>
        <p class="text-sm text-muted-foreground">
          Examples showing how to use skeletons for different content types with explanations.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-skeleton-example-text />
          </div>
          <app-code secondTab [code]="textSnippet" fileName="skeleton-example-text.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui skeleton'" language="sh" />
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
            The Helm component provides the spartan/ui styling for the skeleton.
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
                  <td class="py-3 font-mono">HlmSkeleton</td>
                  <td class="py-3 font-mono">[hlmSkeleton], hlm-skeleton</td>
                  <td class="py-3">
                    The main skeleton directive that provides the pulse animation and base styling.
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
            Skeleton is currently a styling-only component and does not have a Brain implementation.
          </p>
        </div>
      </section>
    </div>
  `,
})
export class SkeletonComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Skeleton Component – UI Components',
      description:
        'Displays a placeholder while content is loading. Learn how to use skeleton screens for cards, text, and different color variants.',
    });
  }
  protected readonly defaultSnippet = skeletonDefaultSnippet;
  protected readonly cardSnippet = skeletonCardSnippet;
  protected readonly colorsSnippet = skeletonColorsSnippet;
  protected readonly textSnippet = skeletonTextSnippet;

  protected readonly importsSnippet = `
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';
`;

  protected readonly usageSnippet = `
<hlm-skeleton class="h-[20px] w-[100px] rounded-full" />
`;
}
