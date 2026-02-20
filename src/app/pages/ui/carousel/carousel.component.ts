import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { CarouselExampleDefault } from './carousel-example-default';
import { CarouselExampleOrientation } from './carousel-example-orientation';
import { CarouselExampleSizes } from './carousel-example-sizes';
import { CarouselExampleSlideCount } from './carousel-example-slide-count';
import { CarouselExampleAutoplay } from './carousel-example-autoplay';

import carouselDefaultSnippet from './carousel-example-default.ts?raw' with {
  loader: 'text',
};
import carouselOrientationSnippet from './carousel-example-orientation.ts?raw' with {
  loader: 'text',
};
import carouselSizesSnippet from './carousel-example-sizes.ts?raw' with {
  loader: 'text',
};
import carouselSlideCountSnippet from './carousel-example-slide-count.ts?raw' with {
  loader: 'text',
};
import carouselAutoplaySnippet from './carousel-example-autoplay.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    CarouselExampleDefault,
    CarouselExampleOrientation,
    CarouselExampleSizes,
    CarouselExampleSlideCount,
    CarouselExampleAutoplay,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Carousel</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A carousel with motion and swipe built on top of Embla.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard carousel component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-carousel-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="carousel-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Orientation -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Orientation</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>orientation</code> input to set the carousel to <code>vertical</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-carousel-example-orientation />
          </div>
          <app-code
            secondTab
            [code]="orientationSnippet"
            fileName="carousel-example-orientation.ts"
          />
        </app-tabs>
      </section>

      <!-- Sizes -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Sizes</h3>
        <p class="text-sm text-muted-foreground">
          Carousels support different sizes through the slides inside them.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-carousel-example-sizes />
          </div>
          <app-code secondTab [code]="sizesSnippet" fileName="carousel-example-sizes.ts" />
        </app-tabs>
      </section>

      <!-- Slide Count -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Slide Count</h3>
        <p class="text-sm text-muted-foreground">
          Display the current slide and total count using <code>hlm-carousel-slide-display</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-carousel-example-slide-count />
          </div>
          <app-code
            secondTab
            [code]="slideCountSnippet"
            fileName="carousel-example-slide-count.ts"
          />
        </app-tabs>
      </section>

      <!-- Autoplay with Images -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Autoplay with Images</h3>
        <p class="text-sm text-muted-foreground">
          Automatically rotate through slides using the <code>autoplay</code> plugin and display
          images.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-carousel-example-autoplay />
          </div>
          <app-code secondTab [code]="autoplaySnippet" fileName="carousel-example-autoplay.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui carousel'" language="sh" />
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

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            Core functionality and state management for the carousel.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs / Outputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnCarousel</td>
                  <td class="py-3 font-mono">hlm-carousel, [brnCarousel]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>orientation: 'horizontal' | 'vertical'</code></li>
                      <li><code>plugins: EmblaPluginType[]</code></li>
                      <li><code>options: EmblaOptionsType</code></li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">Styling and UI components for the carousel.</p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCarousel</td>
                  <td class="py-3 font-mono">hlm-carousel</td>
                  <td class="py-3">The default styled carousel container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCarouselContent</td>
                  <td class="py-3 font-mono">hlm-carousel-content</td>
                  <td class="py-3">Wrapper for the carousel slides.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCarouselItem</td>
                  <td class="py-3 font-mono">hlm-carousel-item</td>
                  <td class="py-3">A single slide in the carousel.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCarouselPrevious</td>
                  <td class="py-3 font-mono">button[hlm-carousel-previous]</td>
                  <td class="py-3">Button to go to the previous slide.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCarouselNext</td>
                  <td class="py-3 font-mono">button[hlm-carousel-next]</td>
                  <td class="py-3">Button to go to the next slide.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCarouselSlideDisplay</td>
                  <td class="py-3 font-mono">hlm-carousel-slide-display</td>
                  <td class="py-3">Component to display current slide count.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CarouselComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Carousel Component – UI Components',
      description:
        'A carousel with motion and swipe built on top of Embla. Learn how to use orientations, slide counts, and autoplay features.',
    });
  }
  protected readonly defaultSnippet = carouselDefaultSnippet;
  protected readonly orientationSnippet = carouselOrientationSnippet;
  protected readonly sizesSnippet = carouselSizesSnippet;
  protected readonly slideCountSnippet = carouselSlideCountSnippet;
  protected readonly autoplaySnippet = carouselAutoplaySnippet;

  protected readonly importsSnippet = `
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';
`;

  protected readonly skeletonSnippet = `
<hlm-carousel>
  <hlm-carousel-content>
    <hlm-carousel-item>
      Item Content
    </hlm-carousel-item>
  </hlm-carousel-content>
  <button hlm-carousel-previous></button>
  <button hlm-carousel-next></button>
</hlm-carousel>
`;
}
