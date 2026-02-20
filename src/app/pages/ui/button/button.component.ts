import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ButtonExampleDefault } from './button-example-default';
import { ButtonExampleVariants } from './button-example-variants';
import { ButtonExampleSizes } from './button-example-sizes';
import { ButtonExampleIcons } from './button-example-icons';
import { ButtonExampleLink } from './button-example-link';

import buttonDefaultSnippet from './button-example-default.ts?raw' with {
  loader: 'text',
};
import buttonVariantsSnippet from './button-example-variants.ts?raw' with {
  loader: 'text',
};
import buttonSizesSnippet from './button-example-sizes.ts?raw' with {
  loader: 'text',
};
import buttonIconsSnippet from './button-example-icons.ts?raw' with {
  loader: 'text',
};
import buttonLinkSnippet from './button-example-link.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    ButtonExampleDefault,
    ButtonExampleVariants,
    ButtonExampleSizes,
    ButtonExampleIcons,
    ButtonExampleLink,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Button</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays a button or a component that looks like a button.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard button component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="button-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Variants -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Variants</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>variant</code> input to change the button style.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-example-variants />
          </div>
          <app-code secondTab [code]="variantsSnippet" fileName="button-example-variants.ts" />
        </app-tabs>
      </section>

      <!-- Sizes -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Sizes</h3>
        <p class="text-sm text-muted-foreground">
          Buttons come in different sizes to fit your UI needs.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-example-sizes />
          </div>
          <app-code secondTab [code]="sizesSnippet" fileName="button-example-sizes.ts" />
        </app-tabs>
      </section>

      <!-- Icons -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">With Icons & States</h3>
        <p class="text-sm text-muted-foreground">
          Integrate icons or display loading states using spinners.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-example-icons />
          </div>
          <app-code secondTab [code]="iconsSnippet" fileName="button-example-icons.ts" />
        </app-tabs>
      </section>

      <!-- Link -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">As Link</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>hlmBtn</code> directive on anchor tags for navigation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-example-link />
          </div>
          <app-code secondTab [code]="linkSnippet" fileName="button-example-link.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui button'" language="sh" />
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
            The button directive provides the default spartan/ui styling.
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
                  <td class="py-3 font-mono">HlmButton</td>
                  <td class="py-3 font-mono">button[hlmBtn], a[hlmBtn]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li>
                        <code
                          >variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' |
                          'link'</code
                        >
                      </li>
                      <li>
                        <code
                          >size: 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' |
                          'icon-lg'</code
                        >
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
export class ButtonComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Button Component – UI Components',
      description:
        'Displays a button or a component that looks like a button. Explore various button variants, sizes, and icon integrations.',
    });
  }
  protected readonly defaultSnippet = buttonDefaultSnippet;
  protected readonly variantsSnippet = buttonVariantsSnippet;
  protected readonly sizesSnippet = buttonSizesSnippet;
  protected readonly iconsSnippet = buttonIconsSnippet;
  protected readonly linkSnippet = buttonLinkSnippet;

  protected readonly importsSnippet = `
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMail } from '@ng-icons/lucide';
`;

  protected readonly skeletonSnippet = `
<button hlmBtn>Button</button>
<button hlmBtn variant="outline" size="sm">Small Outline</button>
<a hlmBtn variant="link" href="/path">Link Button</a>
`;
}
