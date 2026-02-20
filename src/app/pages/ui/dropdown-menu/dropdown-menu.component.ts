import { Component, inject } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import {
  lucideChevronDown,
  lucideUser,
  lucideLayers,
  lucideCog,
  lucideKeyboard,
  lucideLogOut,
  lucideMail,
  lucideMessageSquare,
  lucidePlus,
} from '@ng-icons/lucide';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { DropdownMenuExampleDefault } from './dropdown-menu-example-default';
import { DropdownMenuExampleCheckboxes } from './dropdown-menu-example-checkboxes';
import { DropdownMenuExampleRadioGroup } from './dropdown-menu-example-radio-group';

import dropdownDefaultSnippet from './dropdown-menu-example-default.ts?raw' with {
  loader: 'text',
};
import dropdownCheckboxesSnippet from './dropdown-menu-example-checkboxes.ts?raw' with {
  loader: 'text',
};
import dropdownRadioGroupSnippet from './dropdown-menu-example-radio-group.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-dropdown-menu',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    DropdownMenuExampleDefault,
    DropdownMenuExampleCheckboxes,
    DropdownMenuExampleRadioGroup,
  ],
  providers: [
    provideIcons({
      lucideChevronDown,
      lucideUser,
      lucideLayers,
      lucideCog,
      lucideKeyboard,
      lucideLogOut,
      lucideMail,
      lucideMessageSquare,
      lucidePlus,
    }),
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Dropdown Menu</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays a menu to the user—such as a set of actions or functions—triggered by a button.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A full-featured dropdown menu with groups, icons, shortcuts, and sub-menus.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-dropdown-menu-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="dropdown-menu-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Checkboxes -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Checkboxes</h3>
        <p class="text-sm text-muted-foreground">
          Dropdown menu items that can be toggled on or off using checkboxes.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-dropdown-menu-example-checkboxes />
          </div>
          <app-code
            secondTab
            [code]="checkboxesSnippet"
            fileName="dropdown-menu-example-checkboxes.ts"
          />
        </app-tabs>
      </section>

      <!-- Radio Group -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Radio Group</h3>
        <p class="text-sm text-muted-foreground">
          A set of dropdown menu items where only one can be selected at a time.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-dropdown-menu-example-radio-group />
          </div>
          <app-code
            secondTab
            [code]="radioGroupSnippet"
            fileName="dropdown-menu-example-radio-group.ts"
          />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API (Angular CDK Menu)</h4>
          <p class="text-sm text-muted-foreground">
            The dropdown menu is powered by the Angular CDK Menu, providing robust accessibility and
            functional logic.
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
                  <td class="py-3 font-mono text-primary">CdkMenu</td>
                  <td class="py-3 font-mono">[cdkMenu]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>closed: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">CdkMenuTrigger</td>
                  <td class="py-3 font-mono">[cdkMenuTriggerFor]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>cdkMenuTriggerFor: template</code></li>
                      <li><code>cdkMenuOpened: EventEmitter&lt;void&gt;</code></li>
                      <li><code>cdkMenuClosed: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">CdkMenuItem</td>
                  <td class="py-3 font-mono">[cdkMenuItem]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>cdkMenuItemDisabled: boolean</code></li>
                      <li><code>cdkMenuItemTriggered: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API (Styling)</h4>
          <p class="text-sm text-muted-foreground">
            Helm directives and components apply spartan/ui styling to the CDK Menu elements.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs / Outputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenu</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu, [hlmDropdownMenu]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>sideOffset: number (Default: 1)</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuTrigger</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuTrigger]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>align: MenuAlign</code></li>
                      <li><code>side: MenuSide</code></li>
                      <li><code>hlmDropdownMenuOpened: EventEmitter&lt;void&gt;</code></li>
                      <li><code>hlmDropdownMenuClosed: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuGroup</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuGroup], hlm-dropdown-menu-group</td>
                  <td class="py-3">Container to group related menu items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuItem</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuItem]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>disabled: boolean (Default: false)</code></li>
                      <li><code>variant: 'default' | 'destructive' (Default: 'default')</code></li>
                      <li><code>inset: boolean (Default: false)</code></li>
                      <li><code>triggered: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuItemSubIndicator</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu-item-sub-indicator</td>
                  <td class="py-3">Visual indicator for sub-menus.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuLabel</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuLabel], hlm-dropdown-menu-label</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>inset: boolean (Default: false)</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuSeparator</td>
                  <td class="py-3 font-mono">
                    [hlmDropdownMenuSeparator], hlm-dropdown-menu-separator
                  </td>
                  <td class="py-3">Horizontal line separating menu groups.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuShortcut</td>
                  <td class="py-3 font-mono">
                    [hlmDropdownMenuShortcut], hlm-dropdown-menu-shortcut
                  </td>
                  <td class="py-3">Styles keyboard shortcut indicators.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuCheckbox</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuCheckbox]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>checked: boolean</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>triggered: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuCheckboxIndicator</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu-checkbox-indicator</td>
                  <td class="py-3">Visual indicator for checkbox menu items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuRadio</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuRadio]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>checked: boolean</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>triggered: EventEmitter&lt;void&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuRadioIndicator</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu-radio-indicator</td>
                  <td class="py-3">Visual indicator for radio menu items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono text-primary">HlmDropdownMenuSub</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuSub], hlm-dropdown-menu-sub</td>
                  <td class="py-3">A container for nested menu items.</td>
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
          <app-code [code]="'ng g @spartan-ng/cli:ui dropdown-menu'" language="sh" />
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
export class DropdownMenuComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Dropdown Menu Component – UI Components',
      description:
        'Displays a menu to the user—such as a set of actions or functions—triggered by a button. Learn how to use checkboxes, radio groups, and submenus.',
    });
  }
  protected readonly defaultSnippet = dropdownDefaultSnippet;
  protected readonly checkboxesSnippet = dropdownCheckboxesSnippet;
  protected readonly radioGroupSnippet = dropdownRadioGroupSnippet;

  protected readonly importsSnippet = `
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmButton } from '@spartan-ng/helm/button';
`;

  protected readonly skeletonSnippet = `
<button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu">Open</button>

<ng-template #menu>
  <hlm-dropdown-menu class="w-56">
    <hlm-dropdown-menu-label>My Account</hlm-dropdown-menu-label>
    <hlm-dropdown-menu-separator />
    <hlm-dropdown-menu-group>
      <button hlmDropdownMenuItem>
        <span>Profile</span>
        <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut>
      </button>
    </hlm-dropdown-menu-group>
  </hlm-dropdown-menu>
</ng-template>
`;
}
