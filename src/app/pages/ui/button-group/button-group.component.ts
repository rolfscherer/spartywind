import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ButtonGroupExampleDefault } from './button-group-example-default';
import { ButtonGroupExampleOrientation } from './button-group-example-orientation';
import { ButtonGroupExampleSize } from './button-group-example-size';
import { ButtonGroupExampleNested } from './button-group-example-nested';
import { ButtonGroupExampleSplit } from './button-group-example-split';
import { ButtonGroupExampleWithText } from './button-group-example-with-text';
import { ButtonGroupExampleDropdown } from './button-group-example-dropdown';

import buttonGroupDefaultSnippet from './button-group-example-default.ts?raw' with {
  loader: 'text',
};
import buttonGroupOrientationSnippet from './button-group-example-orientation.ts?raw' with {
  loader: 'text',
};
import buttonGroupSizeSnippet from './button-group-example-size.ts?raw' with {
  loader: 'text',
};
import buttonGroupNestedSnippet from './button-group-example-nested.ts?raw' with {
  loader: 'text',
};
import buttonGroupSplitSnippet from './button-group-example-split.ts?raw' with {
  loader: 'text',
};
import buttonGroupWithTextSnippet from './button-group-example-with-text.ts?raw' with {
  loader: 'text',
};
import buttonGroupDropdownSnippet from './button-group-example-dropdown.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-button-group',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    ButtonGroupExampleDefault,
    ButtonGroupExampleOrientation,
    ButtonGroupExampleSize,
    ButtonGroupExampleNested,
    ButtonGroupExampleSplit,
    ButtonGroupExampleWithText,
    ButtonGroupExampleDropdown,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Button Group</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A group of buttons, often used for actions in a toolbar.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard button group component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="button-group-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Orientation -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Orientation</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>orientation</code> input to set the button group to <code>vertical</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-orientation />
          </div>
          <app-code
            secondTab
            [code]="orientationSnippet"
            fileName="button-group-example-orientation.ts"
          />
        </app-tabs>
      </section>

      <!-- Sizes -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Sizes</h3>
        <p class="text-sm text-muted-foreground">
          Button groups support different sizes through the buttons inside them.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-size />
          </div>
          <app-code secondTab [code]="sizeSnippet" fileName="button-group-example-size.ts" />
        </app-tabs>
      </section>

      <!-- Nested -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Nested</h3>
        <p class="text-sm text-muted-foreground">
          Button groups can be nested to create complex toolbars or pagination.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-nested />
          </div>
          <app-code secondTab [code]="nestedSnippet" fileName="button-group-example-nested.ts" />
        </app-tabs>
      </section>

      <!-- Split -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Split Button</h3>
        <p class="text-sm text-muted-foreground">
          Create a split button using <code>hlm-button-group-separator</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-split />
          </div>
          <app-code secondTab [code]="splitSnippet" fileName="button-group-example-split.ts" />
        </app-tabs>
      </section>

      <!-- With Text -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Input Group</h3>
        <p class="text-sm text-muted-foreground">
          Combine text, inputs, and buttons into a single group.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-with-text />
          </div>
          <app-code
            secondTab
            [code]="withTextSnippet"
            fileName="button-group-example-with-text.ts"
          />
        </app-tabs>
      </section>

      <!-- Dropdown -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Dropdown Menu</h3>
        <p class="text-sm text-muted-foreground">
          Integration with <code>hlmDropdownMenuTrigger</code> for advanced actions.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-button-group-example-dropdown />
          </div>
          <app-code
            secondTab
            [code]="dropdownSnippet"
            fileName="button-group-example-dropdown.ts"
          />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui button-group'" language="sh" />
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
            The helm components provide the styling for the button group.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmButtonGroup</td>
                  <td class="py-3 font-mono">[hlmButtonGroup], hlm-button-group</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>orientation: 'horizontal' | 'vertical'</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmButtonGroupSeparator</td>
                  <td class="py-3 font-mono">hlm-button-group-separator</td>
                  <td class="py-3">A vertical or horizontal line to separate buttons.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmButtonGroupText</td>
                  <td class="py-3 font-mono">[hlmButtonGroupText]</td>
                  <td class="py-3">Styled text within a button group.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ButtonGroupComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Button Group Component – UI Components',
      description:
        'A group of buttons, often used for actions in a toolbar. Learn how to use different orientations, sizes, and nested button groups.',
    });
  }
  protected readonly defaultSnippet = buttonGroupDefaultSnippet;
  protected readonly orientationSnippet = buttonGroupOrientationSnippet;
  protected readonly sizeSnippet = buttonGroupSizeSnippet;
  protected readonly nestedSnippet = buttonGroupNestedSnippet;
  protected readonly splitSnippet = buttonGroupSplitSnippet;
  protected readonly withTextSnippet = buttonGroupWithTextSnippet;
  protected readonly dropdownSnippet = buttonGroupDropdownSnippet;

  protected readonly importsSnippet = `
import { HlmButtonGroupImports } from '@spartan-ng/helm/button-group';
`;

  protected readonly skeletonSnippet = `
<div hlmButtonGroup>
  <button hlmBtn variant="outline">Button 1</button>
  <button hlmBtn variant="outline">Button 2</button>
</div>
`;
}
