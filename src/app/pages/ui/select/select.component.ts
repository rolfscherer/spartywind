import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SelectExampleDefault } from './select-example-default';
import { SelectExampleMultiple } from './select-example-multiple';
import { SelectExampleScrollable } from './select-example-scrollable';
import { SelectExampleValueTemplate } from './select-example-value-template';

@Component({
  selector: 'app-select',
  imports: [
    Tabs,
    Code,
    CodePreview,
    SelectExampleDefault,
    SelectExampleMultiple,
    SelectExampleScrollable,
    SelectExampleValueTemplate,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Select</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Displays a list of options for the user to pick from — triggered by a button.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Select component is built using the <code>ListKeyManager</code> and
          <code>Overlay</code> from the Material CDK, providing a robust and accessible way to
          handle dropdown selections. It supports single and multiple selection, grouping, and
          custom templates for selected values.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the select component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui select" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui select" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <p class="text-muted-foreground">
          To use the Select component, you need to import <code>HlmSelectImports</code> from
          <code>@spartan-ng/helm/select</code> and <code>BrnSelectImports</code> from
          <code>@spartan-ng/brain/select</code>.
        </p>
        <app-code [code]="usageSnippet" fileName="select-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">A standard single-selection dropdown.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-select-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="select-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Multiple -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Multiple Selection</h3>
        <p class="text-sm text-muted-foreground">
          Allows users to select multiple options from the list.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-select-example-multiple />
          </div>
          <app-code secondTab [code]="multipleSnippet" fileName="select-example-multiple.ts" />
        </app-tabs>
      </section>

      <!-- Scrollable -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Scrollable with Groups</h3>
        <p class="text-sm text-muted-foreground">
          Handles long lists with grouping and scroll buttons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-select-example-scrollable />
          </div>
          <app-code secondTab [code]="scrollableSnippet" fileName="select-example-scrollable.ts" />
        </app-tabs>
      </section>

      <!-- Value Template -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Value Template</h3>
        <p class="text-sm text-muted-foreground">
          Customize how the selected value is displayed in the trigger.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-select-example-value-template />
          </div>
          <app-code
            secondTab
            [code]="valueTemplateSnippet"
            fileName="select-example-value-template.ts"
          />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The Brain components provide the core logic and accessibility for the select.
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
                  <td class="py-3 font-mono text-xs">BrnSelect</td>
                  <td class="py-3 font-mono text-xs">brn-select</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The root select component managing state and overlays.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-xs">BrnSelectTrigger</td>
                  <td class="py-3 font-mono text-xs">brn-select-trigger</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The trigger element that opens the select dropdown.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-xs">BrnSelectValue</td>
                  <td class="py-3 font-mono text-xs">brn-select-value</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    Displays the currently selected value(s).
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-xs">BrnSelectContent</td>
                  <td class="py-3 font-mono text-xs">brn-select-content</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The container for the selectable options.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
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
                  <td class="py-3 font-mono text-xs">HlmSelect</td>
                  <td class="py-3 font-mono text-xs">hlm-select</td>
                  <td class="py-3 text-muted-foreground text-xs">The root select component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-xs">HlmSelectTrigger</td>
                  <td class="py-3 font-mono text-xs">hlm-select-trigger</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The button that toggles the dropdown.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-xs">HlmSelectContent</td>
                  <td class="py-3 font-mono text-xs">hlm-select-content</td>
                  <td class="py-3 text-muted-foreground text-xs">Container for the options.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-xs">HlmSelectOption</td>
                  <td class="py-3 font-mono text-xs">hlm-option</td>
                  <td class="py-3 text-muted-foreground text-xs">Individual selectable item.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class SelectComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Select Component – UI Components',
      description:
        'Displays a list of options for the user to pick from—triggered by a button. Learn how to use single and multiple selection, scrollable lists, and value templates.',
    });
  }
  protected readonly usageSnippet = `
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  imports: [BrnSelectImports, HlmSelectImports],
  template: \`
    <brn-select placeholder="Select option">
      <hlm-select-trigger class="w-56">
        <hlm-select-value />
      </hlm-select-trigger>
      <hlm-select-content>
        <hlm-option value="1">Option 1</hlm-option>
        <hlm-option value="2">Option 2</hlm-option>
      </hlm-select-content>
    </brn-select>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-default',
  imports: [BrnSelectImports, HlmSelectImports],
  template: \`
    <brn-select class="inline-block" placeholder="Select an action">
      <hlm-select-trigger class="w-56">
        <hlm-select-value />
      </hlm-select-trigger>
      <hlm-select-content>
        <hlm-option value="Refresh">Refresh Data</hlm-option>
        <hlm-option value="Settings">User Settings</hlm-option>
        <hlm-option value="Help">Get Help</hlm-option>
        <hlm-option value="Signout">Sign out</hlm-option>
      </hlm-select-content>
    </brn-select>
  \`,
})
export class SelectExampleDefault {}
  `;

  protected readonly multipleSnippet = `
import { Component } from '@angular/core';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-multiple',
  imports: [BrnSelectImports, HlmSelectImports, HlmLabel],
  template: \`
    <div class="space-y-2">
      <label hlmLabel for="skills-select" class="text-blue-600 dark:text-blue-400">Choose your skills</label>
      <brn-select id="skills-select" class="inline-block" placeholder="Select technologies" [multiple]="true">
        <hlm-select-trigger class="w-72">
          <hlm-select-value />
        </hlm-select-trigger>
        <hlm-select-content>
          <hlm-option value="Angular">Angular v20</hlm-option>
          <hlm-option value="TypeScript">TypeScript 5.x</hlm-option>
          <hlm-option value="Tailwind">Tailwind CSS</hlm-option>
          <hlm-option value="Spartan">Spartan UI</hlm-option>
          <hlm-option value="Signals">Angular Signals</hlm-option>
        </hlm-select-content>
      </brn-select>
    </div>
  \`,
})
export class SelectExampleMultiple {}
  `;

  protected readonly scrollableSnippet = `
import { Component } from '@angular/core';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-scrollable',
  imports: [BrnSelectImports, HlmSelectImports],
  template: \`
    <hlm-select scrollable="true" placeholder="Select a city">
      <hlm-select-trigger class="w-64 border-purple-200 focus:ring-purple-500">
        <hlm-select-value />
      </hlm-select-trigger>
      <hlm-select-content class="max-h-80 min-w-[280px]">
        <hlm-select-scroll-up />
        <hlm-select-group>
          <hlm-select-label class="text-purple-600">Germany</hlm-select-label>
          <hlm-option value="berlin">Berlin</hlm-option>
          <hlm-option value="munich">Munich</hlm-option>
        </hlm-select-group>
        <hlm-select-group>
          <hlm-select-label class="text-blue-600">United Kingdom</hlm-select-label>
          <hlm-option value="london">London</hlm-option>
          <hlm-option value="manchester">Manchester</hlm-option>
        </hlm-select-group>
        <hlm-select-scroll-down />
      </hlm-select-content>
    </hlm-select>
  \`,
})
export class SelectExampleScrollable {}
  `;

  protected readonly valueTemplateSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayout, lucideColumns, lucideGrid, lucideList } from '@ng-icons/lucide';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-value-template',
  imports: [BrnSelectImports, HlmSelectImports, NgIcon],
  providers: [provideIcons({ lucideLayout, lucideColumns, lucideGrid, lucideList })],
  template: \`
    <brn-select class="inline-block" placeholder="Choose a layout">
      <hlm-select-trigger class="w-64">
        <hlm-select-value>
          <div class="flex items-center gap-x-2" *brnSelectValue="let value">
            <ng-icon [name]="value.icon" class="text-blue-600 dark:text-blue-400" />
            <span class="font-medium">{{ value.label }}</span>
          </div>
        </hlm-select-value>
      </hlm-select-trigger>
      <hlm-select-content>
        @for (option of options; track option.label) {
          <hlm-option [value]="option">
            <ng-icon [name]="option.icon" class="mr-2 text-muted-foreground" />
            {{ option.label }}
          </hlm-option>
        }
      </hlm-select-content>
    </brn-select>
  \`,
})
export class SelectExampleValueTemplate {
  public readonly options = [
    { label: 'Single Column', icon: 'lucideLayout' },
    { label: 'Split View', icon: 'lucideColumns' },
  ];
}
  `;
}
