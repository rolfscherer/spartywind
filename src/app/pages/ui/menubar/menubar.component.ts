import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { MenubarExampleDefault } from './menubar-example-default';
import { MenubarExampleColors } from './menubar-example-colors';

@Component({
  selector: 'app-menubar',
  imports: [Tabs, Code, CodePreview, MenubarExampleDefault, MenubarExampleColors],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Menubar</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          A visually persistent menu common in desktop applications that provides quick access to a
          consistent set of commands.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Menubar is a sophisticated navigation component that groups multiple dropdown menus
          together. It's built using the Material CDK Menu primitives and Spartan UI styling,
          providing a familiar desktop-like experience for web applications.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the menubar component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui menubar" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui menubar" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="menubar-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A comprehensive menubar with various item types: shortcuts, submenus, checkboxes, and
          radio groups.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-menubar-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="menubar-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Themed Variants</h3>
        <p class="text-sm text-muted-foreground">
          Customize the appearance of your menubar to match specific contexts like administrative
          panels or success-oriented workflows.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-menubar-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="menubar-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Menubar uses several directives to coordinate the menu state and styling.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Class / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmMenubar</td>
                  <td class="py-3 font-mono">hlm-menubar</td>
                  <td class="py-3 text-muted-foreground">The root container for the menubar.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmMenubarTrigger</td>
                  <td class="py-3 font-mono">[hlmMenubarTrigger]</td>
                  <td class="py-3 text-muted-foreground">
                    Attached to buttons to trigger associated dropdown menus.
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
export class MenubarComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Menubar Component – UI Components',
      description:
        'A visually persistent menu common in desktop applications. Explore how to use menubars with shortcuts, submenus, checkboxes, and themed variants.',
    });
  }
  protected readonly usageSnippet = `
import { HlmMenubarImports } from '@spartan-ng/helm/menubar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  imports: [HlmMenubarImports, HlmDropdownMenuImports],
  template: \`
    <hlm-menubar>
      <button [hlmMenubarTrigger]="file">File</button>
    </hlm-menubar>

    <ng-template #file>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem>New Tab</button>
      </hlm-dropdown-menu>
    </ng-template>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmMenubarImports } from '@spartan-ng/helm/menubar';

@Component({
  selector: 'app-menubar-example-default',
  imports: [HlmMenubarImports, HlmDropdownMenuImports],
  template: \`
    <hlm-menubar>
      <button [hlmMenubarTrigger]="file">File</button>
      <button [hlmMenubarTrigger]="edit">Edit</button>
    </hlm-menubar>

    <ng-template #file>
      <hlm-dropdown-menu sideOffset="1.5">
        <button hlmDropdownMenuItem>
          New Tab
          <hlm-dropdown-menu-shortcut>⌘T</hlm-dropdown-menu-shortcut>
        </button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem align="start" side="right" [hlmDropdownMenuTrigger]="share">
          Share
          <hlm-dropdown-menu-item-sub-indicator />
        </button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #share>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Email link</button>
      </hlm-dropdown-menu-sub>
    </ng-template>

    <ng-template #edit>
      <hlm-dropdown-menu sideOffset="1.5" class="w-48">
        <button hlmDropdownMenuCheckbox checked>
          <hlm-dropdown-menu-checkbox-indicator />
          Enable Tracking
        </button>
        <hlm-dropdown-menu-separator />
        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuRadio checked>
            <hlm-dropdown-menu-radio-indicator />
            Andy
          </button>
          <button hlmDropdownMenuRadio>
            <hlm-dropdown-menu-radio-indicator />
            Benoit
          </button>
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>
  \`,
})
export class MenubarExampleDefault {}
  `;

  protected readonly colorsSnippet = `
import { Component } from '@angular/core';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmMenubarImports } from '@spartan-ng/helm/menubar';

@Component({
  selector: 'app-menubar-example-colors',
  imports: [HlmMenubarImports, HlmDropdownMenuImports],
  template: \`
    <div class="space-y-8">
      <div>
        <h4 class="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">Blue Professional</h4>
        <hlm-menubar class="border-blue-200 bg-blue-50/30 dark:border-blue-900/50 dark:bg-blue-950/20">
          <button [hlmMenubarTrigger]="blueFile" class="hover:bg-blue-100 dark:hover:bg-blue-900/50">File</button>
        </hlm-menubar>
      </div>

      <div>
        <h4 class="mb-2 text-sm font-medium text-green-600 dark:text-green-400">Success / Green</h4>
        <hlm-menubar class="border-green-200 bg-green-50/30 dark:border-green-900/50 dark:bg-green-950/20">
          <button [hlmMenubarTrigger]="greenView" class="hover:bg-green-100 dark:hover:bg-green-900/50">Project</button>
        </hlm-menubar>
      </div>
    </div>

    <ng-template #blueFile>
      <hlm-dropdown-menu class="border-blue-200 dark:border-blue-800">
        <button hlmDropdownMenuItem>New Analysis</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem class="text-blue-600">Export PDF</button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #greenView>
      <hlm-dropdown-menu class="border-green-200 dark:border-green-800">
        <button hlmDropdownMenuItem>Run Pipeline</button>
      </hlm-dropdown-menu>
    </ng-template>
  \`,
})
export class MenubarExampleColors {}
  `;
}
