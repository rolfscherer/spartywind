import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideChevronRight,
  lucideUser,
  lucideShield,
  lucideBell,
  lucideLock,
} from '@ng-icons/lucide';
import {
  HlmSidebarImports,
  HlmSidebarService,
  provideHlmSidebarConfig,
} from '@spartan-ng/helm/sidebar';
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
    provideIcons({
      lucideChevronRight,
      lucideUser,
      lucideShield,
      lucideBell,
      lucideLock,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmSidebarWrapper
      class="h-[500px] border rounded-lg overflow-hidden relative group/example"
    >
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
                      <ng-icon
                        name="lucideChevronRight"
                        class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                      />
                    </button>
                    <div hlmCollapsibleContent>
                      <ul hlmSidebarMenuSub>
                        <li hlmSidebarMenuSubItem>
                          <a hlmSidebarMenuSubButton href="javascript:void(0)">
                            <span>Personal Info</span>
                          </a>
                        </li>
                        <li hlmSidebarMenuSubItem>
                          <a hlmSidebarMenuSubButton href="javascript:void(0)">
                            <span>Preferences</span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </hlm-collapsible>
                </li>

                <li hlmSidebarMenuItem>
                  <hlm-collapsible class="group/collapsible">
                    <button hlmSidebarMenuButton hlmCollapsibleTrigger class="text-amber-600">
                      <ng-icon hlm name="lucideShield" class="mr-2" />
                      <span>Security</span>
                      <ng-icon
                        name="lucideChevronRight"
                        class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                      />
                    </button>
                    <div hlmCollapsibleContent>
                      <ul hlmSidebarMenuSub>
                        <li hlmSidebarMenuSubItem>
                          <a hlmSidebarMenuSubButton href="javascript:void(0)">
                            <span>Password</span>
                          </a>
                        </li>
                        <li hlmSidebarMenuSubItem>
                          <a hlmSidebarMenuSubButton href="javascript:void(0)">
                            <span>Two-Factor Auth</span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </hlm-collapsible>
                </li>
              </ul>
            </div>
          </div>

          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Notifications</div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton href="javascript:void(0)">
                    <ng-icon hlm name="lucideBell" class="mr-2" />
                    <span>Global Alerts</span>
                  </a>
                </li>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton href="javascript:void(0)" class="text-destructive">
                    <ng-icon hlm name="lucideLock" class="mr-2" />
                    <span>Privacy Locks</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div hlmSidebarFooter class="p-4 border-t">
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 rounded-full bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center font-bold text-xs"
            >
              AD
            </div>
            <div class="flex-1 overflow-hidden">
              <p class="text-xs font-medium truncate text-sidebar-foreground">Admin User</p>
              <p class="text-[10px] text-muted-foreground truncate italic">admin@spartlytic.io</p>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-6 h-full overflow-auto">
        <header
          class="flex h-12 items-center px-4 border-b mb-6 bg-background/95 backdrop-blur sticky top-0 z-10"
        >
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
          <p class="text-muted-foreground">Main Content Display</p>
        </div>
      </main>
    </div>
  `,
})
export class SidebarExampleCollapsible {}
