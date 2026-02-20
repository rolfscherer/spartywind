import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { AspectRatioExample169 } from './aspect-ratio-example-16-9';
import { AspectRatioExample11 } from './aspect-ratio-example-1-1';

import aspectRatio169Snippet from './aspect-ratio-example-16-9.ts?raw' with {
  loader: 'text',
};
import aspectRatio11Snippet from './aspect-ratio-example-1-1.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-aspect-ratio',
  standalone: true,
  imports: [Tabs, Code, CodePreview, AspectRatioExample169, AspectRatioExample11],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Aspect Ratio</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays content within a desired ratio.
        </p>
      </div>

      <!-- 16:9 Ratio -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">16:9 Ratio</h3>
        <p class="text-sm text-muted-foreground">The most common aspect ratio for video content.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-aspect-ratio-example-16-9 class="h-full w-full" />
          </div>
          <app-code secondTab [code]="ratio169Snippet" fileName="aspect-ratio-example-16-9.ts" />
        </app-tabs>
      </section>

      <!-- 1:1 Ratio -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">1:1 Ratio with Overlay</h3>
        <p class="text-sm text-muted-foreground">
          Perfect for profile pictures or square social media posts.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-aspect-ratio-example-1-1 class="h-full w-full" />
          </div>
          <app-code secondTab [code]="ratio11Snippet" fileName="aspect-ratio-example-1-1.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui aspect-ratio'" language="sh" />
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
            The aspect ratio directive provides a simple way to maintain proportions.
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
                  <td class="py-3 font-mono">HlmAspectRatio</td>
                  <td class="py-3 font-mono">[hlmAspectRatio]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li>
                        <code>hlmAspectRatio: number | string</code>
                        - The ratio as width / height (e.g., 16/9, 1, "4/3"). Default is 1.
                      </li>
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
export class AspectRatioComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Aspect Ratio Component – UI Components',
      description:
        'Displays content within a desired ratio. Learn how to maintain consistent proportions for images and videos with the Aspect Ratio component.',
    });
  }
  protected readonly ratio169Snippet = aspectRatio169Snippet;
  protected readonly ratio11Snippet = aspectRatio11Snippet;

  protected readonly importsSnippet = `
import { HlmAspectRatio } from '@spartan-ng/helm/aspect-ratio';
`;

  protected readonly skeletonSnippet = `
<div class="w-[450px]">
  <div [hlmAspectRatio]="16 / 9">
    <img src="..." alt="..." class="h-full w-full object-cover" />
  </div>
</div>
`;
}
