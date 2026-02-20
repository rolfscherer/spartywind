import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideChevronDown, lucideCircle, lucideInfo } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-default',
  imports: [HlmNavigationMenuImports, NgIcon, HlmIcon],
  providers: [provideIcons({ lucideChevronDown, lucideCircle, lucideCheck, lucideInfo })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav hlmNavigationMenu>
      <ul hlmNavigationMenuList class="flex-wrap">
        <!-- Getting Started -->
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>
            Getting started
            <ng-icon
              hlm
              name="lucideChevronDown"
              class="relative top-px ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
            />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid gap-3 p-6 w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li class="row-span-3">
                <a
                  hlmNavigationMenuLink
                  class="flex h-full w-full select-none flex-col justify-end rounded-md bg-linear-to-b from-blue-600 to-blue-700 p-6 no-underline outline-none focus:shadow-md text-white"
                  href="/"
                >
                  <div class="mb-2 mt-4 text-lg font-medium">Spartlytic UI</div>
                  <p class="text-sm leading-tight opacity-90">
                    High-performance dashboard components built with Spartan UI and Tailwind CSS.
                  </p>
                </a>
              </li>
              <li>
                <a
                  hlmNavigationMenuLink
                  href="/"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none">Introduction</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Learn about our core design principles and architecture.
                  </p>
                </a>
              </li>
              <li>
                <a
                  hlmNavigationMenuLink
                  href="/"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none">Installation</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Step-by-step guide to integrate Spartlytic into your project.
                  </p>
                </a>
              </li>
              <li>
                <a
                  hlmNavigationMenuLink
                  href="/"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none">Theming</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Customize colors, spacing, and typography to match your brand.
                  </p>
                </a>
              </li>
            </ul>
          </hlm-navigation-menu-content>
        </li>

        <!-- Components -->
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>
            Components
            <ng-icon
              hlm
              name="lucideChevronDown"
              class="relative top-px ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
            />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              @for (component of _components; track component.title) {
                <li>
                  <a
                    hlmNavigationMenuLink
                    [href]="component.href"
                    class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                  >
                    <div class="text-sm font-medium leading-none">{{ component.title }}</div>
                    <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      {{ component.description }}
                    </p>
                  </a>
                </li>
              }
            </ul>
          </hlm-navigation-menu-content>
        </li>

        <!-- Status -->
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>
            Status
            <ng-icon
              hlm
              name="lucideChevronDown"
              class="relative top-px ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
            />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid w-[200px] p-2">
              <li>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="flex items-center gap-2 rounded-md p-2 hover:bg-accent transition-colors"
                >
                  <ng-icon hlm name="lucideInfo" class="text-blue-500" />
                  <span>Reviewing</span>
                </a>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="flex items-center gap-2 rounded-md p-2 hover:bg-accent transition-colors"
                >
                  <ng-icon hlm name="lucideCircle" class="text-amber-500" />
                  <span>In Progress</span>
                </a>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="flex items-center gap-2 rounded-md p-2 hover:bg-accent transition-colors"
                >
                  <ng-icon hlm name="lucideCheck" class="text-green-500" />
                  <span>Deployment</span>
                </a>
              </li>
            </ul>
          </hlm-navigation-menu-content>
        </li>

        <li hlmNavigationMenuItem>
          <a hlmNavigationMenuLink href="#" class="px-4 py-2 hover:text-blue-600 transition-colors"
            >Documentation</a
          >
        </li>
      </ul>
    </nav>
  `,
})
export class NavigationMenuExampleDefault {
  protected readonly _components = [
    {
      title: 'Analytics Chart',
      description: 'Visualize your data with real-time streaming updates.',
      href: '/ui/chart',
    },
    {
      title: 'Data Grid',
      description: 'Powerful tables with filtering, sorting, and pagination.',
      href: '/ui/data-table',
    },
    {
      title: 'Form Builder',
      description: 'Create complex validation schemas with ease.',
      href: '/ui/form-field',
    },
    {
      title: 'Command Center',
      description: 'Quick access to all tools via a searchable modal.',
      href: '/ui/command',
    },
    {
      title: 'Notification System',
      description: 'Keep users updated with toast and alert messages.',
      href: '/ui/alert',
    },
    {
      title: 'Identity Access',
      description: 'Secure authentication and user profile management.',
      href: '/ui/avatar',
    },
  ];
}
