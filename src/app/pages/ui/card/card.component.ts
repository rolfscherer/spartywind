import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { CardExampleDefault } from './card-example-default';
import { CardExampleSize } from './card-example-size';
import { CardExampleImage } from './card-example-image';
import { CardExampleForm } from './card-example-form';
import { CardExampleSettings } from './card-example-settings';
import { CardExampleGallery } from './card-example-gallery';

import cardDefaultSnippet from './card-example-default.ts?raw' with {
  loader: 'text',
};
import cardSizeSnippet from './card-example-size.ts?raw' with {
  loader: 'text',
};
import cardImageSnippet from './card-example-image.ts?raw' with {
  loader: 'text',
};
import cardFormSnippet from './card-example-form.ts?raw' with {
  loader: 'text',
};
import cardSettingsSnippet from './card-example-settings.ts?raw' with {
  loader: 'text',
};
import cardGallerySnippet from './card-example-gallery.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    CardExampleDefault,
    CardExampleSize,
    CardExampleImage,
    CardExampleForm,
    CardExampleSettings,
    CardExampleGallery,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Card</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays a card with header, content, and footer.
        </p>
      </div>

      <!-- Default (Login Form) -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default (Login)</h3>
        <p class="text-sm text-muted-foreground">Standard card used for a login form.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-card-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="card-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Size -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Size</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>size</code> input to set the card to <code>sm</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-card-example-size />
          </div>
          <app-code secondTab [code]="sizeSnippet" fileName="card-example-size.ts" />
        </app-tabs>
      </section>

      <!-- Image & Badge -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Image & Action</h3>
        <p class="text-sm text-muted-foreground">
          Cards with images, overlays, and action buttons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-card-example-image />
          </div>
          <app-code secondTab [code]="imageSnippet" fileName="card-example-image.ts" />
        </app-tabs>
      </section>

      <!-- Complex Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Address Form</h3>
        <p class="text-sm text-muted-foreground">
          A more complex card layout featuring a multi-column form and select inputs.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-card-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="card-example-form.ts" />
        </app-tabs>
      </section>

      <!-- User Settings -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">User Settings</h3>
        <p class="text-sm text-muted-foreground">
          Card containing interactive elements like switches and primary action buttons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-card-example-settings />
          </div>
          <app-code secondTab [code]="settingsSnippet" fileName="card-example-settings.ts" />
        </app-tabs>
      </section>

      <!-- Gallery -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Image Gallery</h3>
        <p class="text-sm text-muted-foreground">
          Multiple cards arranged in a grid with hover animations.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-card-example-gallery class="w-full" />
          </div>
          <app-code secondTab [code]="gallerySnippet" fileName="card-example-gallery.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui card'" language="sh" />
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
            The helm components provide the styling for the card elements.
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
                  <td class="py-3 font-mono">HlmCard</td>
                  <td class="py-3 font-mono">hlm-card, [hlmCard]</td>
                  <td class="py-3">
                    The main container. Input: <code>size: 'sm' | 'default'</code>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCardHeader</td>
                  <td class="py-3 font-mono">hlm-card-header, [hlmCardHeader]</td>
                  <td class="py-3">Container for the title and description.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCardTitle</td>
                  <td class="py-3 font-mono">hlm-card-title, [hlmCardTitle]</td>
                  <td class="py-3">The main title of the card.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCardDescription</td>
                  <td class="py-3 font-mono">hlm-card-description, [hlmCardDescription]</td>
                  <td class="py-3">A descriptive text for the card.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCardContent</td>
                  <td class="py-3 font-mono">hlm-card-content, [hlmCardContent]</td>
                  <td class="py-3">The main content area of the card.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCardFooter</td>
                  <td class="py-3 font-mono">hlm-card-footer, [hlmCardFooter]</td>
                  <td class="py-3">Container for actions at the bottom of the card.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCardAction</td>
                  <td class="py-3 font-mono">hlm-card-action, [hlmCardAction]</td>
                  <td class="py-3">Optional action element within the header.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CardComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Card Component – UI Components',
      description:
        'Displays a card with header, content, and footer. Learn how to use cards for forms, image galleries, and user settings.',
    });
  }
  protected readonly defaultSnippet = cardDefaultSnippet;
  protected readonly sizeSnippet = cardSizeSnippet;
  protected readonly imageSnippet = cardImageSnippet;
  protected readonly formSnippet = cardFormSnippet;
  protected readonly settingsSnippet = cardSettingsSnippet;
  protected readonly gallerySnippet = cardGallerySnippet;

  protected readonly importsSnippet = `
import { HlmCardImports } from '@spartan-ng/helm/card';
`;

  protected readonly skeletonSnippet = `
<section hlmCard>
  <div hlmCardHeader>
    <h3 hlmCardTitle>Card Title</h3>
    <p hlmCardDescription>Card Description</p>
    <div hlmCardAction>
       <button hlmBtn variant='ghost'>Click me</button>
    </div>
  </div>
  <p hlmCardContent>Card Content</p>
  <div hlmCardFooter>
    <p>Card Footer</p>
  </div>
</section>
`;
}
