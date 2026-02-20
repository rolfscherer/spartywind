import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { BadgeExampleDefault } from './badge-example-default';
import { BadgeExampleVariants } from './badge-example-variants';
import { BadgeExampleIcons } from './badge-example-icons';
import { BadgeExampleSpinner } from './badge-example-spinner';
import { BadgeExampleLink } from './badge-example-link';
import { BadgeExampleColors } from './badge-example-colors';

import badgeDefaultSnippet from './badge-example-default.ts?raw' with {
  loader: 'text',
};
import badgeVariantsSnippet from './badge-example-variants.ts?raw' with {
  loader: 'text',
};
import badgeIconsSnippet from './badge-example-icons.ts?raw' with {
  loader: 'text',
};
import badgeSpinnerSnippet from './badge-example-spinner.ts?raw' with {
  loader: 'text',
};
import badgeLinkSnippet from './badge-example-link.ts?raw' with {
  loader: 'text',
};
import badgeColorsSnippet from './badge-example-colors.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    BadgeExampleDefault,
    BadgeExampleVariants,
    BadgeExampleIcons,
    BadgeExampleSpinner,
    BadgeExampleLink,
    BadgeExampleColors,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Badge</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays a component that looks like a badge.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">Standard badge display.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-badge-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="badge-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Variants -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Variants</h3>
        <p class="text-sm text-muted-foreground">
          Badges come in different variants to convey meaning.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-badge-example-variants />
          </div>
          <app-code secondTab [code]="variantsSnippet" fileName="badge-example-variants.ts" />
        </app-tabs>
      </section>

      <!-- Icons -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Icons</h3>
        <p class="text-sm text-muted-foreground">Adding icons to badges for extra context.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-badge-example-icons />
          </div>
          <app-code secondTab [code]="iconsSnippet" fileName="badge-example-icons.ts" />
        </app-tabs>
      </section>

      <!-- Spinner -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Spinner</h3>
        <p class="text-sm text-muted-foreground">Indicate loading or processing states.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-badge-example-spinner />
          </div>
          <app-code secondTab [code]="spinnerSnippet" fileName="badge-example-spinner.ts" />
        </app-tabs>
      </section>

      <!-- Link -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Link Badges</h3>
        <p class="text-sm text-muted-foreground">Using badges as interactive links.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-badge-example-link />
          </div>
          <app-code secondTab [code]="linkSnippet" fileName="badge-example-link.ts" />
        </app-tabs>
      </section>

      <!-- Custom Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Colors</h3>
        <p class="text-sm text-muted-foreground">Theme badges using utility classes.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-badge-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="badge-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui badge'" language="sh" />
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
            The helm directive provides styling for the badge.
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
                  <td class="py-3 font-mono">HlmBadge</td>
                  <td class="py-3 font-mono">[hlmBadge]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li>
                        <code>variant: 'default' | 'secondary' | 'destructive' | 'outline'</code>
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
export class BadgeComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Badge Component – UI Components',
      description:
        'Displays a component that looks like a badge. Explore various badge variants, including icons, spinners, and different color options.',
    });
  }
  protected readonly defaultSnippet = badgeDefaultSnippet;
  protected readonly variantsSnippet = badgeVariantsSnippet;
  protected readonly iconsSnippet = badgeIconsSnippet;
  protected readonly spinnerSnippet = badgeSpinnerSnippet;
  protected readonly linkSnippet = badgeLinkSnippet;
  protected readonly colorsSnippet = badgeColorsSnippet;

  protected readonly importsSnippet = `import { HlmBadge } from '@spartan-ng/helm/badge';`;

  protected readonly skeletonSnippet = `<span hlmBadge>Badge</span>`;
}
