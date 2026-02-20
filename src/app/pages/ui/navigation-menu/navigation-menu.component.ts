import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { NavigationMenuExampleDefault } from './navigation-menu-example-default';
import { NavigationMenuExampleVertical } from './navigation-menu-example-vertical';
import { NavigationMenuExampleNested } from './navigation-menu-example-nested';
import { NavigationMenuExampleControlled } from './navigation-menu-example-controlled';

@Component({
  selector: 'app-navigation-menu',
  imports: [
    Tabs,
    Code,
    CodePreview,
    NavigationMenuExampleDefault,
    NavigationMenuExampleVertical,
    NavigationMenuExampleNested,
    NavigationMenuExampleControlled,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Navigation Menu</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          A collection of links for navigating websites and apps, with support for rich content and
          dropdown-like submenus.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Navigation Menu component provides a highly accessible way to build complex navigation
          structures. It's built with <code>@angular/cdk/menu</code> and styled using Tailwind CSS.
          It supports multiple orientations, nested menus, and programmatic control.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the navigation-menu component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui navigation-menu" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui navigation-menu" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="navigation-menu-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default (Horizontal)</h3>
        <p class="text-sm text-muted-foreground">
          A standard horizontal navigation bar with dropdown submenus containing rich content.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-navigation-menu-example-default />
          </div>
          <app-code
            secondTab
            [code]="defaultSnippet"
            fileName="navigation-menu-example-default.ts"
          />
        </app-tabs>
      </section>

      <!-- Vertical -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Vertical</h3>
        <p class="text-sm text-muted-foreground">
          Orientation can be switched to vertical for sidebars or mobile menus.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-navigation-menu-example-vertical />
          </div>
          <app-code
            secondTab
            [code]="verticalSnippet"
            fileName="navigation-menu-example-vertical.ts"
          />
        </app-tabs>
      </section>

      <!-- Nested -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Nested Menus</h3>
        <p class="text-sm text-muted-foreground">
          Navigation menus can be nested within each other to create complex hierarchies.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-navigation-menu-example-nested />
          </div>
          <app-code secondTab [code]="nestedSnippet" fileName="navigation-menu-example-nested.ts" />
        </app-tabs>
      </section>

      <!-- Controlled -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Programmatic Control</h3>
        <p class="text-sm text-muted-foreground">
          Manage the active state of the menu using signals or variables.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-navigation-menu-example-controlled />
          </div>
          <app-code
            secondTab
            [code]="controlledSnippet"
            fileName="navigation-menu-example-controlled.ts"
          />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>
        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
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
                  <td class="py-3 font-mono">HlmNavigationMenu</td>
                  <td class="py-3 font-mono">[hlmNavigationMenu]</td>
                  <td class="py-3">Root container. Use <code>orientation</code> for layout.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmNavigationMenuList</td>
                  <td class="py-3 font-mono">[hlmNavigationMenuList]</td>
                  <td class="py-3">The list container for menu items.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmNavigationMenuItem</td>
                  <td class="py-3 font-mono">[hlmNavigationMenuItem]</td>
                  <td class="py-3">Individual item wrapper. Supports <code>value</code>.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmNavigationMenuTrigger</td>
                  <td class="py-3 font-mono">[hlmNavigationMenuTrigger]</td>
                  <td class="py-3">Element that opens the submenu.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmNavigationMenuContent</td>
                  <td class="py-3 font-mono">hlm-navigation-menu-content</td>
                  <td class="py-3">The container for submenu content.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmNavigationMenuLink</td>
                  <td class="py-3 font-mono">[hlmNavigationMenuLink]</td>
                  <td class="py-3">Styled link within the menu.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class NavigationMenuComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Navigation Menu Component – UI Components',
      description:
        'A collection of links for navigating websites. Learn how to use horizontal and vertical navigation menus, nested items, and controlled states.',
    });
  }
  protected readonly usageSnippet = `
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  imports: [HlmNavigationMenuImports],
  template: \`
    <nav hlmNavigationMenu>
      <ul hlmNavigationMenuList>
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>Menu Item</button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <div>Content here</div>
          </hlm-navigation-menu-content>
        </li>
      </ul>
    </nav>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-default',
  imports: [HlmNavigationMenuImports, NgIcon],
  providers: [provideIcons({ lucideChevronDown })],
  template: \`
    <nav hlmNavigationMenu>
      <ul hlmNavigationMenuList class="flex-wrap">
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>
            Getting started
            <ng-icon hlm name="lucideChevronDown" class="ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180" />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid gap-3 p-6 w-[400px]">
              <li>
                <a hlmNavigationMenuLink href="/" class="block select-none space-y-1 rounded-md p-3 hover:bg-accent transition-colors">
                  <div class="text-sm font-medium">Introduction</div>
                  <p class="text-sm text-muted-foreground leading-snug">Beautifully designed dashboard components.</p>
                </a>
              </li>
            </ul>
          </hlm-navigation-menu-content>
        </li>
      </ul>
    </nav>
  \`,
})
export class NavigationMenuExampleDefault {}
  `;

  protected readonly verticalSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideLayout } from '@ng-icons/lucide';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-vertical',
  imports: [HlmNavigationMenuImports, NgIcon],
  providers: [provideIcons({ lucideChevronDown, lucideLayout })],
  template: \`
    <nav hlmNavigationMenu orientation="vertical" class="w-64 border rounded-md p-2 bg-card">
      <ul hlmNavigationMenuList class="flex-col items-stretch space-y-1">
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger class="w-full justify-between hover:bg-muted">
            <div class="flex items-center gap-2">
              <ng-icon hlm name="lucideLayout" class="text-blue-600" />
              <span>Dashboard</span>
            </div>
            <ng-icon hlm name="lucideChevronDown" class="size-3 transition duration-300 group-data-[state=open]:rotate-180" />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid w-[300px] gap-2 p-4">
              <li>
                <a hlmNavigationMenuLink href="#" class="block select-none space-y-1 rounded-md p-3 hover:bg-accent transition-colors">
                  <div class="text-sm font-medium text-blue-600">Overview</div>
                  <p class="text-sm text-muted-foreground">Real-time stats and metrics.</p>
                </a>
              </li>
            </ul>
          </hlm-navigation-menu-content>
        </li>
      </ul>
    </nav>
  \`,
})
export class NavigationMenuExampleVertical {}
  `;

  protected readonly nestedSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-nested',
  imports: [HlmNavigationMenuImports, NgIcon],
  providers: [provideIcons({ lucideChevronDown })],
  template: \`
    <nav hlmNavigationMenu>
      <ul hlmNavigationMenuList>
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>
            Advanced Tools
            <ng-icon hlm name="lucideChevronDown" class="ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180" />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <div class="p-4 w-[400px]">
              <h4 class="mb-4 text-sm font-bold text-blue-600">Sub-navigation</h4>
              <nav hlmNavigationMenu orientation="vertical">
                <ul hlmNavigationMenuList class="flex-col items-stretch space-y-1">
                  <li hlmNavigationMenuItem>
                    <button hlmNavigationMenuTrigger class="w-full justify-between hover:bg-muted">
                      <span>Internal APIs</span>
                      <ng-icon hlm name="lucideChevronDown" class="size-3 transition duration-300 group-data-[state=open]:rotate-180" />
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </hlm-navigation-menu-content>
        </li>
      </ul>
    </nav>
  \`,
})
export class NavigationMenuExampleNested {}
  `;

  protected readonly controlledSnippet = `
import { Component, signal } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-controlled',
  imports: [HlmNavigationMenuImports, HlmButton],
  template: \`
    <div class="flex flex-col gap-4">
      <div class="flex gap-2">
        <button hlmBtn variant="outline" (click)="val.set('profile')">Open Profile</button>
        <button hlmBtn variant="ghost" (click)="val.set('')">Close All</button>
      </div>

      <nav hlmNavigationMenu [value]="val()">
        <ul hlmNavigationMenuList>
          <li hlmNavigationMenuItem value="profile">
            <button hlmNavigationMenuTrigger>Account</button>
            <hlm-navigation-menu-content *hlmNavigationMenuPortal>
              <ul class="grid w-[200px] p-2">
                <li><a hlmNavigationMenuLink href="#">View Profile</a></li>
              </ul>
            </hlm-navigation-menu-content>
          </li>
        </ul>
      </nav>
    </div>
  \`,
})
export class NavigationMenuExampleControlled {
  public readonly val = signal('');
}
  `;
}
