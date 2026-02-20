import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { KbdExampleDefault } from './kbd-example-default';
import { KbdExampleGroup } from './kbd-example-group';
import { KbdExampleButton } from './kbd-example-button';
import { KbdExampleInputGroup } from './kbd-example-input-group';

@Component({
  selector: 'app-kbd',
  imports: [
    Tabs,
    Code,
    CodePreview,
    KbdExampleDefault,
    KbdExampleGroup,
    KbdExampleButton,
    KbdExampleInputGroup,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Kbd (Keyboard Key)</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Used to display textual user input from a keyboard, such as shortcuts and key commands.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Kbd component is a semantic element that indicates keyboard input. It's often used in
          documentation, tutorials, and application interfaces to communicate shortcuts (e.g.,
          "Press <kbd hlmKbd>⌘K</kbd> to search").
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">Run the following command to install the kbd component:</p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui kbd" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui kbd" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="kbd-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          Standard keyboard keys with symbols or text labels.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-kbd-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="kbd-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Group -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Keyboard Groups</h3>
        <p class="text-sm text-muted-foreground">
          Use <code>hlmKbdGroup</code> to visually connect multiple related keys.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-kbd-example-group />
          </div>
          <app-code secondTab [code]="groupSnippet" fileName="kbd-example-group.ts" />
        </app-tabs>
      </section>

      <!-- Button -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Inside Buttons</h3>
        <p class="text-sm text-muted-foreground">
          Enhance buttons by adding keyboard hints for accessibility and speed.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-kbd-example-button />
          </div>
          <app-code secondTab [code]="buttonSnippet" fileName="kbd-example-button.ts" />
        </app-tabs>
      </section>

      <!-- Input Group -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Within Input Groups</h3>
        <p class="text-sm text-muted-foreground">
          Show shortcuts directly inside input fields using <code>hlmInputGroupAddon</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-kbd-example-input-group />
          </div>
          <app-code secondTab [code]="inputGroupSnippet" fileName="kbd-example-input-group.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Kbd component provides two main directives for keyboard styling.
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
                  <td class="py-3 font-mono">HlmKbd</td>
                  <td class="py-3 font-mono">[hlmKbd]</td>
                  <td class="py-3 text-muted-foreground">Styling for a single keyboard key.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmKbdGroup</td>
                  <td class="py-3 font-mono">[hlmKbdGroup]</td>
                  <td class="py-3 text-muted-foreground">
                    Container to group and visually connect multiple keys.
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
export class KbdComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Kbd Component – UI Components',
      description:
        'Displays which tag or key combination should be used to perform an action. Explore how to use Kbd in groups, buttons, and input groups.',
    });
  }
  protected readonly usageSnippet = `
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  imports: [HlmKbdImports],
  template: '<kbd hlmKbd>⌘K</kbd>',
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-default',
  imports: [HlmKbdImports],
  template: \`
    <div class="flex gap-4">
      <kbd hlmKbd>⌘</kbd>
      <kbd hlmKbd>Ctrl</kbd>
      <kbd hlmKbd>Enter</kbd>
    </div>
  \`,
})
export class KbdExampleDefault {}
  `;

  protected readonly groupSnippet = `
import { Component } from '@angular/core';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-group',
  imports: [HlmKbdImports],
  template: \`
    <kbd hlmKbdGroup>
      <kbd hlmKbd>⌘</kbd>
      <kbd hlmKbd>K</kbd>
    </kbd>
  \`,
})
export class KbdExampleGroup {}
  `;

  protected readonly buttonSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-button',
  imports: [HlmKbdImports, HlmButton],
  template: \`
    <button hlmBtn variant="outline" size="sm" class="pr-2 border-blue-200">
      Search Records
      <kbd hlmKbd class="ml-2 font-mono text-[10px] bg-blue-50 border-blue-200">⌘K</kbd>
    </button>
  \`,
})
export class KbdExampleButton {}
  `;

  protected readonly inputGroupSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-input-group',
  imports: [HlmKbdImports, HlmInputGroupImports, NgIcon],
  providers: [provideIcons({ lucideSearch })],
  template: \`
    <div hlmInputGroup>
      <div hlmInputGroupAddon>
        <ng-icon hlm name="lucideSearch" />
      </div>
      <input hlmInputGroupInput placeholder="Search..." />
      <div hlmInputGroupAddon align="inline-end" class="gap-1 px-2">
        <kbd hlmKbd class="text-[10px]">⌘</kbd>
        <kbd hlmKbd class="text-[10px]">K</kbd>
      </div>
    </div>
  \`,
})
export class KbdExampleInputGroup {}
  `;
}
