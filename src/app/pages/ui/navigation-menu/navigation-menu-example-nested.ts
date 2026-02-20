import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideChevronDown, lucideCircle, lucideInfo } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-nested',
  imports: [HlmNavigationMenuImports, NgIcon, HlmIcon],
  providers: [provideIcons({ lucideChevronDown, lucideCircle, lucideCheck, lucideInfo })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav hlmNavigationMenu>
      <ul hlmNavigationMenuList>
        <li hlmNavigationMenuItem>
          <button hlmNavigationMenuTrigger>
            Advanced Tools
            <ng-icon
              hlm
              name="lucideChevronDown"
              class="relative top-px ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
            />
          </button>
          <hlm-navigation-menu-content *hlmNavigationMenuPortal>
            <div class="p-4 w-[400px]">
              <h4 class="mb-4 text-sm font-bold text-blue-600">Sub-navigation System</h4>
              <nav hlmNavigationMenu orientation="vertical">
                <ul hlmNavigationMenuList class="flex-col items-stretch space-y-1">
                  <li hlmNavigationMenuItem>
                    <button hlmNavigationMenuTrigger class="w-full justify-between hover:bg-muted">
                      <span>Internal APIs</span>
                      <ng-icon
                        hlm
                        name="lucideChevronDown"
                        class="size-3 transition duration-300 group-data-[state=open]:rotate-180"
                      />
                    </button>
                    <hlm-navigation-menu-content *hlmNavigationMenuPortal>
                      <ul class="grid w-[200px] gap-2 p-2">
                        <li>
                          <a
                            hlmNavigationMenuLink
                            href="#"
                            class="block p-2 hover:bg-accent rounded-md"
                            >REST Endpoints</a
                          >
                          <a
                            hlmNavigationMenuLink
                            href="#"
                            class="block p-2 hover:bg-accent rounded-md"
                            >GraphQL Hub</a
                          >
                        </li>
                      </ul>
                    </hlm-navigation-menu-content>
                  </li>
                  <li hlmNavigationMenuItem>
                    <button hlmNavigationMenuTrigger class="w-full justify-between hover:bg-muted">
                      <span>Quick Actions</span>
                      <ng-icon
                        hlm
                        name="lucideChevronDown"
                        class="size-3 transition duration-300 group-data-[state=open]:rotate-180"
                      />
                    </button>
                    <hlm-navigation-menu-content *hlmNavigationMenuPortal>
                      <ul class="grid w-[200px] p-2">
                        <li>
                          <a
                            hlmNavigationMenuLink
                            href="#"
                            class="flex items-center gap-2 p-2 hover:bg-accent rounded-md"
                          >
                            <ng-icon hlm name="lucideCheck" class="text-green-500" />
                            Validated
                          </a>
                        </li>
                      </ul>
                    </hlm-navigation-menu-content>
                  </li>
                </ul>
              </nav>
            </div>
          </hlm-navigation-menu-content>
        </li>
      </ul>
    </nav>
  `,
})
export class NavigationMenuExampleNested {}
