import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SliderExampleDefault } from './slider-example-default';
import { SliderExampleForm } from './slider-example-form';
import { SliderExampleColors } from './slider-example-colors';
import { SliderExampleVertical } from './slider-example-vertical';
import { SliderExampleTicks } from './slider-example-ticks';
import { SliderExampleMinMax } from './slider-example-min-max';
import { SliderExampleDisabled } from './slider-example-disabled';
import { SliderExampleTemplateForm } from './slider-example-template-form';

import sliderDefaultSnippet from './slider-example-default.ts?raw' with {
  loader: 'text',
};
import sliderFormSnippet from './slider-example-form.ts?raw' with {
  loader: 'text',
};
import sliderRangeSnippet from './slider-example-range.ts?raw' with {
  loader: 'text',
};
import sliderColorsSnippet from './slider-example-colors.ts?raw' with {
  loader: 'text',
};
import sliderVerticalSnippet from './slider-example-vertical.ts?raw' with {
  loader: 'text',
};
import sliderTicksSnippet from './slider-example-ticks.ts?raw' with {
  loader: 'text',
};
import sliderMinMaxSnippet from './slider-example-min-max.ts?raw' with {
  loader: 'text',
};
import sliderDisabledSnippet from './slider-example-disabled.ts?raw' with {
  loader: 'text',
};
import sliderTemplateFormSnippet from './slider-example-template-form.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    SliderExampleDefault,
    SliderExampleForm,
    SliderExampleColors,
    SliderExampleVertical,
    SliderExampleTicks,
    SliderExampleMinMax,
    SliderExampleDisabled,
    SliderExampleTemplateForm,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Slider</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          An input where the user selects a value from within a given range.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard slider component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="slider-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Reactive Forms</h3>
        <p class="text-sm text-muted-foreground">Using the slider with Angular Reactive Forms.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="slider-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Template Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Template-driven Forms</h3>
        <p class="text-sm text-muted-foreground">
          Using the slider with Angular Template-driven Forms.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-template-form />
          </div>
          <app-code
            secondTab
            [code]="templateFormSnippet"
            fileName="slider-example-template-form.ts"
          />
        </app-tabs>
      </section>

      <!-- Disabled -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Disabled</h3>
        <p class="text-sm text-muted-foreground">
          The slider can be disabled to prevent user interaction.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-disabled />
          </div>
          <app-code secondTab [code]="disabledSnippet" fileName="slider-example-disabled.ts" />
        </app-tabs>
      </section>

      <!-- Range & Steps -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Range & Steps</h3>
        <p class="text-sm text-muted-foreground">Customizing min, max, and step values.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-min-max />
          </div>
          <app-code secondTab [code]="minMaxSnippet" fileName="slider-example-min-max.ts" />
        </app-tabs>
      </section>

      <!-- Steps & Ticks -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Steps & Ticks</h3>
        <p class="text-sm text-muted-foreground">Using custom steps and displaying visual ticks.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-ticks />
          </div>
          <app-code secondTab [code]="ticksSnippet" fileName="slider-example-ticks.ts" />
        </app-tabs>
      </section>

      <!-- Vertical -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Vertical</h3>
        <p class="text-sm text-muted-foreground">Slider with vertical orientation.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-vertical />
          </div>
          <app-code secondTab [code]="verticalSnippet" fileName="slider-example-vertical.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Colors</h3>
        <p class="text-sm text-muted-foreground">Custom styling using Tailwind classes.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-slider-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="slider-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui slider'" language="sh" />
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
            The Brain component provides the core accessibility and logic for the slider.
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
                  <td class="py-3 font-mono">BrnSlider</td>
                  <td class="py-3 font-mono">brn-slider</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>value: number</code></li>
                      <li><code>min: number</code></li>
                      <li><code>max: number</code></li>
                      <li><code>step: number</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>showTicks: boolean</code></li>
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
            The Helm component provides the spartan/ui styling for the slider.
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
                  <td class="py-3 font-mono">HlmSlider</td>
                  <td class="py-3 font-mono">hlm-slider, brn-slider[hlm]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>orientation: 'horizontal' | 'vertical'</code></li>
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
export class SliderComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Slider Component – UI Components',
      description:
        'An input where the user selects a value from a given range. Learn how to use horizontal and vertical sliders, custom colors, and tick marks.',
    });
  }
  protected readonly defaultSnippet = sliderDefaultSnippet;
  protected readonly formSnippet = sliderFormSnippet;
  protected readonly rangeSnippet = sliderRangeSnippet;
  protected readonly colorsSnippet = sliderColorsSnippet;
  protected readonly verticalSnippet = sliderVerticalSnippet;
  protected readonly ticksSnippet = sliderTicksSnippet;
  protected readonly minMaxSnippet = sliderMinMaxSnippet;
  protected readonly disabledSnippet = sliderDisabledSnippet;
  protected readonly templateFormSnippet = sliderTemplateFormSnippet;

  protected readonly importsSnippet = `
import { HlmSlider } from '@spartan-ng/helm/slider';
`;

  protected readonly usageSnippet = `
<hlm-slider [(value)]="value" />
`;
}
