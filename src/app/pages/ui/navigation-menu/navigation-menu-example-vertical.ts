import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideLayers, lucideLayout, lucideLibrary } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-vertical',
  imports: [HlmNavigationMenuImports, NgIcon, HlmIcon],
  providers: [provideIcons({ lucideChevronDown, lucideLayers, lucideLayout, lucideLibrary })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav hlmNavigationMenu orientation="vertical" class="w-64 border rounded-md p-2 bg-card">
      <ul hlmNavigationMenuList class="flex-col items-stretch space-y-1">
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger class="w-full justify-between hover:bg-muted">
            <div class="flex items-center gap-2">
              <ng-icon hlm name="lucideLayout" class="text-blue-600" />
              <span>Dashboard</span>
            </div>
            <ng-icon
              hlm
              name="lucideChevronDown"
              class="size-3 transition duration-300 group-data-[state=open]:rotate-180"
            />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid w-[300px] gap-2 p-4">
              <li>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none text-blue-600">Overview</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Real-time statistics and performance metrics.
                  </p>
                </a>
              </li>
              <li>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none text-blue-600">Reports</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Exportable business intelligence data.
                  </p>
                </a>
              </li>
            </ul>
          </hlm-navigation-menu-content>
        </li>

        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger class="w-full justify-between hover:bg-muted">
            <div class="flex items-center gap-2">
              <ng-icon hlm name="lucideLayers" class="text-purple-600" />
              <span>Projects</span>
            </div>
            <ng-icon
              hlm
              name="lucideChevronDown"
              class="size-3 transition duration-300 group-data-[state=open]:rotate-180"
            />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <ul class="grid w-[300px] gap-2 p-4">
              <li>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none text-purple-600">
                    Active Projects
                  </div>
                  <p class="text-sm text-muted-foreground">Manage your current tasks.</p>
                </a>
                <a
                  hlmNavigationMenuLink
                  href="#"
                  class="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <div class="text-sm font-medium leading-none text-purple-600">Archived</div>
                  <p class="text-sm text-muted-foreground">View completed milestones.</p>
                </a>
              </li>
            </ul>
          </hlm-navigation-menu-content>
        </li>

        <li hlmNavigationMenuItem>
          <a
            hlmNavigationMenuLink
            href="#"
            class="flex items-center gap-2 w-full px-4 py-2 hover:bg-muted rounded-md transition-colors"
          >
            <ng-icon hlm name="lucideLibrary" class="text-green-600" />
            <span>Resources</span>
          </a>
        </li>
      </ul>
    </nav>
  `,
})
export class NavigationMenuExampleVertical {}
