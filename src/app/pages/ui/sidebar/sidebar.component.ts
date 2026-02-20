import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SidebarExampleDefault } from './sidebar-example-default';
import { SidebarExampleVariants } from './sidebar-example-variants';
import { SidebarExampleCollapsible } from './sidebar-example-collapsible';
import { SidebarExampleActions } from './sidebar-example-actions';
import { SidebarExampleNested } from './sidebar-example-nested';
import { SidebarExampleFull } from './sidebar-example-full';

@Component({
  selector: 'app-sidebar',
  imports: [
    Tabs,
    Code,
    CodePreview,
    SidebarExampleDefault,
    SidebarExampleVariants,
    SidebarExampleCollapsible,
    SidebarExampleActions,
    SidebarExampleNested,
    SidebarExampleFull,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Sidebar</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          A composable, themeable and customizable sidebar component.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The sidebar component is highly flexible and follows the patterns of popular UI libraries.
          It supports multiple variants like floating, inset, and standard sidebar layouts, with
          built-in support for collapsible sections and icon-only states.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the sidebar component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui sidebar" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui sidebar" />
        </app-tabs>
      </section>

      <!-- Theming -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="theming">Theming</h3>
        <p class="text-muted-foreground">
          Add the following variables to your CSS file to theme the sidebar:
        </p>
        <app-code [code]="cssCode" fileName="theme.css" />
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <p class="text-muted-foreground">Import the sidebar components in your layout:</p>
        <app-code [code]="usageSnippet" fileName="sidebar-usage.ts" />

        <h4 class="text-md font-semibold mt-4">Sidebar Configuration Provider</h4>
        <p class="text-sm text-muted-foreground">
          Configure global sidebar settings like width and breakpoints in your
          <code>app.config.ts</code>:
        </p>
        <app-code [code]="providerSnippet" fileName="app.config.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Application Sidebar</h3>
        <p class="text-sm text-muted-foreground">
          A basic sidebar with menu items and an inset main content area.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sidebar-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="sidebar-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Variants -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Variants (Floating & Inset)</h3>
        <p class="text-sm text-muted-foreground">
          Demonstration of floating sidebars and inset main content layouts with semantic colors.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sidebar-example-variants />
          </div>
          <app-code secondTab [code]="variantsSnippet" fileName="sidebar-example-variants.ts" />
        </app-tabs>
      </section>

      <!-- Collapsible -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Collapsible & Submenus</h3>
        <p class="text-sm text-muted-foreground">
          Sidebars with collapsible groups, nested submenus, and footer profiles.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sidebar-example-collapsible />
          </div>
          <app-code
            secondTab
            [code]="collapsibleSnippet"
            fileName="sidebar-example-collapsible.ts"
          />
        </app-tabs>
      </section>

      <!-- Actions -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Group & Menu Actions</h3>
        <p class="text-sm text-muted-foreground">
          Add interactive actions to groups and menu items, including dropdown menus.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sidebar-example-actions />
          </div>
          <app-code secondTab [code]="actionsSnippet" fileName="sidebar-example-actions.ts" />
        </app-tabs>
      </section>

      <!-- Nested -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Deeply Nested Hierarchies</h3>
        <p class="text-sm text-muted-foreground">
          Support for complex application structures with multi-level nested submenus.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sidebar-example-nested />
          </div>
          <app-code secondTab [code]="nestedSnippet" fileName="sidebar-example-nested.ts" />
        </app-tabs>
      </section>

      <!-- Full -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Themed & Feature-Rich</h3>
        <p class="text-sm text-muted-foreground">
          A full-featured sidebar with header switchers, badges, and custom dark themes.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sidebar-example-full />
          </div>
          <app-code secondTab [code]="fullSnippet" fileName="sidebar-example-full.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-6">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="border-b dark:border-gray-700">
                <th class="py-2 px-4 font-semibold">Service/Directive</th>
                <th class="py-2 px-4 font-semibold">Selector</th>
                <th class="py-2 px-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">
                  HlmSidebarService
                </td>
                <td class="py-2 px-4 font-mono">-</td>
                <td class="py-2 px-4">Handles state (expanded/collapsed) and persistence.</td>
              </tr>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">
                  BrnSidebarTrigger
                </td>
                <td class="py-2 px-4 font-mono">[brnSidebarTrigger]</td>
                <td class="py-2 px-4">Core logic for toggling the sidebar.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 class="text-lg font-semibold dark:text-gray-200 mt-8">Helm API</h4>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="border-b dark:border-gray-700">
                <th class="py-2 px-4 font-semibold">Directive</th>
                <th class="py-2 px-4 font-semibold">Selector</th>
                <th class="py-2 px-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">HlmSidebar</td>
                <td class="py-2 px-4 font-mono">hlm-sidebar</td>
                <td class="py-2 px-4">The root sidebar component.</td>
              </tr>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">
                  HlmSidebarContent
                </td>
                <td class="py-2 px-4 font-mono">[hlmSidebarContent]</td>
                <td class="py-2 px-4">Container for the scrollable part of the sidebar.</td>
              </tr>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">
                  HlmSidebarGroup
                </td>
                <td class="py-2 px-4 font-mono">[hlmSidebarGroup]</td>
                <td class="py-2 px-4">A logical group of menu items.</td>
              </tr>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">HlmSidebarMenu</td>
                <td class="py-2 px-4 font-mono">[hlmSidebarMenu]</td>
                <td class="py-2 px-4">A list of menu items.</td>
              </tr>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">
                  HlmSidebarMenuItem
                </td>
                <td class="py-2 px-4 font-mono">[hlmSidebarMenuItem]</td>
                <td class="py-2 px-4">A wrapper for a menu button or link.</td>
              </tr>
              <tr class="border-b dark:border-gray-800">
                <td class="py-2 px-4 font-mono text-blue-600 dark:text-blue-400">
                  HlmSidebarMenuButton
                </td>
                <td class="py-2 px-4 font-mono">[hlmSidebarMenuButton]</td>
                <td class="py-2 px-4">The interactive part of a menu item.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `,
})
export class SidebarComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Sidebar Component – UI Components',
      description:
        'A composable, themeable and customizable sidebar component. Learn how to create floating, inset, and collapsible sidebars with submenus.',
    });
  }
  protected readonly cssCode = `
@layer base {
  :root {
    --sidebar: oklch(0.985 0 0);
    --sidebar-foreground: oklch(0.145 0 0);
    --sidebar-primary: oklch(0.205 0 0);
    --sidebar-primary-foreground: oklch(0.985 0 0);
    --sidebar-accent: oklch(0.97 0 0);
    --sidebar-accent-foreground: oklch(0.205 0 0);
    --sidebar-border: oklch(0.922 0 0);
    --sidebar-ring: oklch(0.708 0 0);
  }
  .dark {
    --sidebar: oklch(0.205 0 0);
    --sidebar-foreground: oklch(0.985 0 0);
    --sidebar-primary: oklch(0.985 0 0);
    --sidebar-primary-foreground: oklch(0.205 0 0);
    --sidebar-accent: oklch(0.269 0 0);
    --sidebar-accent-foreground: oklch(0.985 0 0);
    --sidebar-border: oklch(1 0 0 / 10%);
    --sidebar-ring: oklch(0.439 0 0);
  }
}
  `;

  protected readonly providerSnippet = `
import { ApplicationConfig } from '@angular/core';
import { provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHlmSidebarConfig({
      sidebarWidth: '16rem',
      sidebarWidthMobile: '18rem',
      sidebarWidthIcon: '3rem',
      sidebarCookieName: 'sidebar_state',
      sidebarCookieMaxAge: 60 * 60 * 24 * 7,
      sidebarKeyboardShortcut: 'b',
      mobileBreakpoint: '768px',
    }),
  ],
};
  `;

  protected readonly actionsSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideEllipsis, lucideFrame, lucideChartPie, lucideMap } from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  imports: [HlmSidebarImports, NgIcon, HlmDropdownMenuImports],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_actions',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({ lucidePlus, lucideEllipsis, lucideFrame, lucideChartPie, lucideMap })
  ],
  template: \`
    <div hlmSidebarWrapper class="h-[450px] border rounded-lg overflow-hidden relative bg-muted/10 group/example">
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Projects</div>
            <button hlmSidebarGroupAction (click)="onAdd()">
              <ng-icon hlm name="lucidePlus" />
            </button>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton>Project Alpha</a>
                  <button hlmSidebarMenuAction [hlmDropdownMenuTrigger]="menu">
                    <ng-icon hlm name="lucideEllipsis" />
                  </button>
                  <ng-template #menu>
                    <hlm-dropdown-menu>
                      <button hlmDropdownMenuItem>Edit</button>
                    </hlm-dropdown-menu>
                  </ng-template>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-6 flex items-center justify-center bg-background h-full overflow-auto">
        <div class="text-center italic text-muted-foreground text-sm">Main workspace content...</div>
      </main>
    </div>
  \`
})
export class ActionsExample {
  onAdd() {}
}
  `;

  protected readonly nestedSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronRight } from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';

@Component({
  imports: [HlmSidebarImports, HlmCollapsibleImports, NgIcon],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_nested',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({ lucideChevronRight })
  ],
  template: \`
    <div hlmSidebarWrapper class="h-[600px] border rounded-lg overflow-hidden relative group/example">
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="w-72 border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Platform Architecture</div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                <hlm-collapsible class="group/collapsible">
                  <li hlmSidebarMenuItem>
                    <button hlmCollapsibleTrigger hlmSidebarMenuButton>
                      <span>UI Components</span>
                      <ng-icon name="lucideChevronRight" class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                    </button>
                    <div hlmCollapsibleContent>
                      <ul hlmSidebarMenuSub>
                        <li hlmSidebarMenuSubItem>
                          <button hlmSidebarMenuSubButton>Base Elements</button>
                        </li>
                      </ul>
                    </div>
                  </li>
                </hlm-collapsible>
              </ul>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-8 bg-background shadow-inner h-full overflow-auto">
        <div class="max-w-2xl mx-auto space-y-6 italic text-muted-foreground text-sm">Main workspace content...</div>
      </main>
    </div>
  \`
})
export class NestedExample {}
  `;

  protected readonly fullSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideSparkles } from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmBadge } from '@spartan-ng/helm/badge';

@Component({
  imports: [HlmSidebarImports, NgIcon, HlmDropdownMenuImports, HlmBadge],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_full',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({ lucideChevronDown, lucideSparkles })
  ],
  template: \`
    <div hlmSidebarWrapper class="h-[550px] border rounded-lg overflow-hidden relative shadow-lg group/example">
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="bg-slate-900 text-slate-100 border-r border-slate-800">
        <div hlmSidebarHeader class="p-4">
          <button hlmSidebarMenuButton [hlmDropdownMenuTrigger]="wsMenu">
            <span>Select Workspace</span>
            <ng-icon hlm name="lucideChevronDown" />
          </button>
        </div>
        <div hlmSidebarContent>
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>
              <a hlmSidebarMenuButton>
                <ng-icon hlm name="lucideSparkles" class="text-cyan-400" />
                <span>Insights</span>
                <span hlmBadge>New</span>
              </a>
            </li>
          </ul>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-8 bg-slate-50 dark:bg-slate-950 h-full overflow-auto">
        <div class="space-y-4 italic text-muted-foreground text-sm">Full featured workspace content...</div>
      </main>
    </div>
  \`
})
export class FullExample {}
  `;

  protected readonly usageSnippet = `
import { Component } from '@angular/core';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';

@Component({
  selector: 'app-layout',
  imports: [HlmSidebarImports],
  template: \`
    <div hlmSidebarWrapper>
      <hlm-sidebar>
        <div hlmSidebarHeader>...</div>
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Menu</div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>...</ul>
            </div>
          </div>
        </div>
        <div hlmSidebarFooter>...</div>
      </hlm-sidebar>
      <main hlmSidebarInset>
        <button hlmSidebarTrigger>Toggle</button>
        <ng-content />
      </main>
    </div>
  \`,
})
export class LayoutComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideHouse, lucideInbox, lucideCalendar, lucideSearch, lucideSettings } from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';

@Component({
  selector: 'app-sidebar-example-default',
  imports: [HlmSidebarImports, NgIcon],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_default',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({ lucideHouse, lucideInbox, lucideCalendar, lucideSearch, lucideSettings })
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div hlmSidebarWrapper class="h-[400px] border rounded-lg overflow-hidden relative group/example">
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Application</div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton href="javascript:void(0)">
                    <ng-icon hlm name="lucideHouse" class="mr-2" />
                    <span>Home</span>
                  </a>
                </li>
                <!-- More items... -->
              </ul>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-4 bg-background w-full h-full overflow-auto">
        <header class="flex h-12 items-center border-b px-4 mb-4">
          <button hlmSidebarTrigger class="mr-4">
            <span class="sr-only">Toggle Sidebar</span>
          </button>
          <h1 class="font-semibold">Dashboard</h1>
        </header>
        <div class="space-y-4 px-4">
          <p class="text-muted-foreground text-sm">Main workspace content stays contained.</p>
        </div>
      </main>
    </div>
  \`
})
export class SidebarExampleDefault {}
  `;

  protected readonly variantsSnippet = `
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayout, lucideFileText, lucideDatabase, lucideShare2 } from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';

@Component({
  selector: 'app-sidebar-example-variants',
  imports: [HlmSidebarImports, NgIcon],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_variants',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({ lucideLayout, lucideFileText, lucideDatabase, lucideShare2 })
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div class="space-y-8">
      <!-- Floating Variant -->
      <div hlmSidebarWrapper class="h-[400px] border rounded-lg overflow-hidden relative bg-muted/30 group/example">
        <hlm-sidebar collapsible="none" variant="floating" sidebarContainerClass="absolute h-full" class="border-r">
          <div hlmSidebarContent class="p-2">...</div>
        </hlm-sidebar>
        <main hlmSidebarInset class="p-6 bg-background flex flex-col justify-center text-center h-full overflow-auto">...</main>
      </div>

      <!-- Inset Variant -->
      <div hlmSidebarWrapper class="h-[400px] border rounded-lg overflow-hidden relative bg-sidebar group/example">
        <hlm-sidebar collapsible="none" variant="sidebar" sidebarContainerClass="absolute h-full" class="border-r">
          <div hlmSidebarContent>...</div>
        </hlm-sidebar>
        <main hlmSidebarInset class="p-6 bg-background rounded-tl-xl border-l border-t shadow-inner flex flex-col justify-center text-center h-full overflow-auto">...</main>
      </div>
    </div>
  \`
})
export class VariantsExample {}
  `;

  protected readonly collapsibleSnippet = `
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronRight, lucideUser, lucideShield, lucideBell, lucideLock } from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService, provideHlmSidebarConfig } from '@spartan-ng/helm/sidebar';
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';

@Component({
  selector: 'app-sidebar-example-collapsible',
  imports: [HlmSidebarImports, HlmCollapsibleImports, NgIcon],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_collapsible',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({ lucideChevronRight, lucideUser, lucideShield, lucideBell, lucideLock })
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div hlmSidebarWrapper class="h-[500px] border rounded-lg overflow-hidden relative group/example">
      <hlm-sidebar collapsible="icon" sidebarContainerClass="absolute h-full" class="border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Account Settings</div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                <li hlmSidebarMenuItem>
                  <hlm-collapsible class="group/collapsible">
                    <button hlmSidebarMenuButton hlmCollapsibleTrigger>
                      <ng-icon hlm name="lucideUser" class="mr-2" />
                      <span>Profile</span>
                      <ng-icon name="lucideChevronRight" class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                    </button>
                    <div hlmCollapsibleContent>
                      <ul hlmSidebarMenuSub>
                        <li hlmSidebarMenuSubItem>
                          <a hlmSidebarMenuSubButton href="javascript:void(0)">Personal Info</a>
                        </li>
                      </ul>
                    </div>
                  </hlm-collapsible>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-6 h-full overflow-auto">
        <header class="flex h-12 items-center px-4 border-b mb-6 bg-background/95 backdrop-blur sticky top-0 z-10">
          <button hlmSidebarTrigger class="mr-4">
            <span class="sr-only">Toggle Sidebar</span>
          </button>
          <nav aria-label="Breadcrumb">
            <ol class="flex items-center gap-2 text-sm text-muted-foreground">
              <li>Settings</li>
              <li class="flex items-center gap-1">
                <ng-icon name="lucideChevronRight" class="h-3 w-3" />
                <span class="text-foreground font-medium">Security</span>
              </li>
            </ol>
          </nav>
        </header>
        <div class="p-8 border-2 border-dashed border-muted rounded-xl text-center">
          <p class="text-muted-foreground italic">Main Content Display</p>
        </div>
      </main>
    </div>
  \`,
})
export class SidebarExampleCollapsible {}
  `;
}
