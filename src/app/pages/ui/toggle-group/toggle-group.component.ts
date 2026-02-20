import { Component, inject } from '@angular/core';
import { hlmP } from '@spartan-ng/helm/typography';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';

import {
  ToggleGroupPreviewComponent,
  defaultImports,
  defaultSkeleton,
} from './toggle-group-example-default';
import { ToggleGroupColorsComponent } from './toggle-group-example-colors';
import { ToggleGroupOutlineComponent } from './toggle-group-example-outline';
import { ToggleGroupSingleComponent } from './toggle-group-example-single';
import { ToggleGroupSizeComponent } from './toggle-group-example-size';
import { ToggleGroupDisabledComponent } from './toggle-group-example-disabled';
import { ToggleGroupSpacingComponent } from './toggle-group-example-spacing';
import { ToggleGroupFormComponent } from './toggle-group-example-form';

import toggleGroupDefaultSnippet from './toggle-group-example-default.ts?raw' with {
  loader: 'text',
};
import toggleGroupColorsSnippet from './toggle-group-example-colors.ts?raw' with {
  loader: 'text',
};
import toggleGroupOutlineSnippet from './toggle-group-example-outline.ts?raw' with {
  loader: 'text',
};
import toggleGroupSingleSnippet from './toggle-group-example-single.ts?raw' with {
  loader: 'text',
};
import toggleGroupSizeSnippet from './toggle-group-example-size.ts?raw' with {
  loader: 'text',
};
import toggleGroupDisabledSnippet from './toggle-group-example-disabled.ts?raw' with {
  loader: 'text',
};
import toggleGroupSpacingSnippet from './toggle-group-example-spacing.ts?raw' with {
  loader: 'text',
};
import toggleGroupFormSnippet from './toggle-group-example-form.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-toggle-group-page',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    ToggleGroupPreviewComponent,
    ToggleGroupColorsComponent,
    ToggleGroupOutlineComponent,
    ToggleGroupSingleComponent,
    ToggleGroupSizeComponent,
    ToggleGroupDisabledComponent,
    ToggleGroupSpacingComponent,
    ToggleGroupFormComponent,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Toggle Group</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A group of two-state buttons that can be used to select one or more options.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard toggle group component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-toggle-group-preview />
          </div>
          <app-code secondTab [code]="defaultCode" fileName="toggle-group-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui toggle-group'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="defaultImports" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Skeleton
          </h4>
          <app-code [code]="defaultSkeleton" language="ts" />
        </div>
      </section>

      <section class="space-y-4 mt-6">
        <h3 class="text-xl font-bold dark:text-white" id="examples">Examples</h3>

        <!-- Colors -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__colors" class="font-semibold text-lg mt-8 mb-4">Colors</h3>
          <p class="${hlmP} mb-4">
            Customize toggle group items with Tailwind CSS classes to create themed selections.
          </p>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-colors />
            </div>
            <app-code secondTab [code]="colorsCode" fileName="toggle-group-example-colors.ts" />
          </app-tabs>
        </div>

        <!-- Outline -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__outline" class="font-semibold text-lg mt-8 mb-4">Outline</h3>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-outline />
            </div>
            <app-code secondTab [code]="outlineCode" fileName="toggle-group-example-outline.ts" />
          </app-tabs>
        </div>

        <!-- Single -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__single" class="font-semibold text-lg mt-8 mb-4">Single Selection</h3>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-single />
            </div>
            <app-code secondTab [code]="singleCode" fileName="toggle-group-example-single.ts" />
          </app-tabs>
        </div>

        <!-- Sizes -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__size" class="font-semibold text-lg mt-8 mb-4">Sizes</h3>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-size />
            </div>
            <app-code secondTab [code]="sizeCode" fileName="toggle-group-example-size.ts" />
          </app-tabs>
        </div>

        <!-- Disabled -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__disabled" class="font-semibold text-lg mt-8 mb-4">Disabled</h3>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-disabled />
            </div>
            <app-code secondTab [code]="disabledCode" fileName="toggle-group-example-disabled.ts" />
          </app-tabs>
        </div>

        <!-- Spacing -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__spacing" class="font-semibold text-lg mt-8 mb-4">Spacing</h3>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-spacing />
            </div>
            <app-code secondTab [code]="spacingCode" fileName="toggle-group-example-spacing.ts" />
          </app-tabs>
        </div>

        <!-- Form -->
        <div class="space-y-4 mt-8">
          <h3 id="examples__form" class="font-semibold text-lg mt-8 mb-4">Reactive Forms</h3>
          <app-tabs firstTab="Preview" secondTab="Code">
            <div appCodePreview firstTab>
              <app-toggle-group-form />
            </div>
            <app-code secondTab [code]="formCode" fileName="toggle-group-example-form.ts" />
          </app-tabs>
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white" id="api">API Reference</h3>

        <!-- Helm API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Helm component provides the spartan/ui styling for the toggle group.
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
                  <td class="py-3 font-mono">HlmToggleGroupDirective</td>
                  <td class="py-3 font-mono">[hlmToggleGroup]</td>
                  <td class="py-3">Main directive for the toggle group container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmToggleGroupItemDirective</td>
                  <td class="py-3 font-mono">[hlmToggleGroupItem]</td>
                  <td class="py-3">Directive for each item within the toggle group.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Brain API -->
        <div class="space-y-4 mt-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The Brain component handles the logic and accessibility for the toggle group.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Property</th>
                  <th class="py-2 font-semibold">Type</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">type</td>
                  <td class="py-3 font-mono">'single' | 'multiple'</td>
                  <td class="py-3">Whether single or multiple items can be selected.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">value</td>
                  <td class="py-3 font-mono">any</td>
                  <td class="py-3">The current value(s) of the toggle group.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">disabled</td>
                  <td class="py-3 font-mono">boolean</td>
                  <td class="py-3">Whether the toggle group is disabled.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ToggleGroupComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Toggle Group Component – UI Components',
      description:
        'A set of two-state buttons that can be toggled on or off. Learn how to use toggle groups with different variants, sizes, and orientations.',
    });
  }
  protected readonly defaultCode = toggleGroupDefaultSnippet;
  protected readonly colorsCode = toggleGroupColorsSnippet;
  protected readonly outlineCode = toggleGroupOutlineSnippet;
  protected readonly singleCode = toggleGroupSingleSnippet;
  protected readonly sizeCode = toggleGroupSizeSnippet;
  protected readonly disabledCode = toggleGroupDisabledSnippet;
  protected readonly spacingCode = toggleGroupSpacingSnippet;
  protected readonly formCode = toggleGroupFormSnippet;

  protected readonly defaultImports = defaultImports;
  protected readonly defaultSkeleton = defaultSkeleton;
}
