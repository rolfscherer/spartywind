import { Component, inject } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideMinus, lucideChevronDown } from '@ng-icons/lucide';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { AccordionExampleDefault } from './accordion-example-default';
import { AccordionExampleMultiple } from './accordion-example-multiple';
import { AccordionExampleCustomStyles } from './accordion-example-custom-styles';
import { AccordionExampleCustomIcons } from './accordion-example-custom-icons';
import accordionDefaultSnippet from './accordion-example-default.ts?raw' with {
  loader: 'text',
};
import accordionMultipleSnippet from './accordion-example-multiple.ts?raw' with {
  loader: 'text',
};
import accordionCustomStylesSnippet from './accordion-example-custom-styles.ts?raw' with {
  loader: 'text',
};
import accordionCustomIconsSnippet from './accordion-example-custom-icons.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    AccordionExampleDefault,
    AccordionExampleMultiple,
    AccordionExampleCustomStyles,
    AccordionExampleCustomIcons,
  ],
  providers: [provideIcons({ lucidePlus, lucideMinus, lucideChevronDown })],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Accordion</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A vertically stacked set of interactive headings that each reveal a section of content.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          The standard accordion component with single selection mode.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-accordion-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="accordion-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Multiple -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Multiple & Initially Opened</h3>
        <p class="text-sm text-muted-foreground">
          By using <code>type="multiple"</code>, multiple items can be opened at the same time.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-accordion-example-multiple />
          </div>
          <app-code secondTab [code]="multipleSnippet" fileName="accordion-example-multiple.ts" />
        </app-tabs>
      </section>

      <!-- Custom Styles -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Styles</h3>
        <p class="text-sm text-muted-foreground">
          Apply custom Tailwind CSS classes to theme the accordion according to your design system.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-accordion-example-custom-styles />
          </div>
          <app-code
            secondTab
            [code]="customStylesSnippet"
            fileName="accordion-example-custom-styles.ts"
          />
        </app-tabs>
      </section>

      <!-- Custom Icons -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Icons</h3>
        <p class="text-sm text-muted-foreground">
          Replace the default icons with custom ones to match your application's visual style.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-accordion-example-custom-icons />
          </div>
          <app-code
            secondTab
            [code]="customIconsSnippet"
            fileName="accordion-example-custom-icons.ts"
          />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The brain directives provide the functional logic and state management for the
            accordion.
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
                  <td class="py-3 font-mono">BrnAccordion</td>
                  <td class="py-3 font-mono">[brnAccordion]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>type: 'single' | 'multiple'</code></li>
                      <li><code>dir: 'ltr' | 'rtl'</code></li>
                      <li><code>orientation: 'horizontal' | 'vertical'</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAccordionItem</td>
                  <td class="py-3 font-mono">[brnAccordionItem]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>isOpened: boolean</code></li>
                      <li><code>openedChange: EventEmitter&lt;boolean&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAccordionTrigger</td>
                  <td class="py-3 font-mono">[brnAccordionTrigger]</td>
                  <td class="py-3">Functional trigger for expanding/collapsing items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAccordionContent</td>
                  <td class="py-3 font-mono">[brnAccordionContent]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>style: string</code></li>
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
          <p class="text-sm text-muted-foreground">
            The helm directives provide the default spartan/ui styling for the accordion.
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
                  <td class="py-3 font-mono">HlmAccordion</td>
                  <td class="py-3 font-mono">[hlmAccordion], hlm-accordion</td>
                  <td class="py-3">Main container with flex layout.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAccordionItem</td>
                  <td class="py-3 font-mono">[hlmAccordionItem], hlm-accordion-item</td>
                  <td class="py-3">Individual item wrapper with bottom border.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAccordionTrigger</td>
                  <td class="py-3 font-mono">[hlmAccordionTrigger]</td>
                  <td class="py-3">Styled trigger button with hover and focus states.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAccordionContent</td>
                  <td class="py-3 font-mono">hlm-accordion-content</td>
                  <td class="py-3">Styled content area with smooth height animations.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAccordionIcon</td>
                  <td class="py-3 font-mono">[hlmAccIcon]</td>
                  <td class="py-3">Icon directive that handles rotation based on state.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui accordion'" language="sh" />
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
    </div>
  `,
})
export class AccordionComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Accordion Component – UI Components',
      description:
        'A vertically stacked set of interactive headings that each reveal a section of content. Learn how to use and customize the accordion component.',
    });
  }
  protected readonly defaultSnippet = accordionDefaultSnippet;
  protected readonly multipleSnippet = accordionMultipleSnippet;
  protected readonly customStylesSnippet = accordionCustomStylesSnippet;
  protected readonly customIconsSnippet = accordionCustomIconsSnippet;

  protected readonly importsSnippet = `
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
`;

  protected readonly skeletonSnippet = `
<hlm-accordion>
  <hlm-accordion-item>
    <button hlmAccordionTrigger>
      Accordion Header
      <ng-icon hlmAccIcon name="lucideChevronDown" />
    </button>
    <hlm-accordion-content>
      Accordion Content
    </hlm-accordion-content>
  </hlm-accordion-item>
</hlm-accordion>
`;
}
