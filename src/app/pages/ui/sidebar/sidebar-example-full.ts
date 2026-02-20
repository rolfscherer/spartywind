import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideChevronUp,
  lucideChevronDown,
  lucideUser,
  lucideLogOut,
  lucideSettings,
  lucideBell,
  lucideHeart,
  lucideSparkles,
} from '@ng-icons/lucide';
import {
  HlmSidebarImports,
  HlmSidebarService,
  provideHlmSidebarConfig,
} from '@spartan-ng/helm/sidebar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmBadge } from '@spartan-ng/helm/badge';

@Component({
  selector: 'app-sidebar-example-full',
  imports: [HlmSidebarImports, NgIcon, HlmDropdownMenuImports, HlmBadge],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_full',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({
      lucideChevronUp,
      lucideChevronDown,
      lucideUser,
      lucideLogOut,
      lucideSettings,
      lucideBell,
      lucideHeart,
      lucideSparkles,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmSidebarWrapper
      class="h-[550px] border rounded-lg overflow-hidden relative shadow-lg group/example"
    >
      <hlm-sidebar
        collapsible="none"
        sidebarContainerClass="absolute h-full"
        class="bg-slate-900 text-slate-100 border-r border-slate-800"
      >
        <!-- Header with Workspace Switcher -->
        <div hlmSidebarHeader class="p-4">
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>
              <button
                hlmSidebarMenuButton
                [hlmDropdownMenuTrigger]="wsMenu"
                class="w-full justify-between bg-slate-800 hover:bg-slate-700 border-slate-700"
              >
                <div class="flex items-center gap-2">
                  <div
                    class="w-6 h-6 bg-cyan-500 rounded flex items-center justify-center text-[10px] font-bold"
                  >
                    SP
                  </div>
                  <span class="font-semibold">Spartlytic Pro</span>
                </div>
                <ng-icon hlm name="lucideChevronDown" class="text-slate-400" />
              </button>
              <ng-template #wsMenu>
                <hlm-dropdown-menu class="w-64">
                  <hlm-dropdown-menu-label>Workspaces</hlm-dropdown-menu-label>
                  <button hlmDropdownMenuItem>
                    <div
                      class="w-5 h-5 bg-cyan-500 rounded mr-2 flex items-center justify-center text-[8px]"
                    >
                      SP
                    </div>
                    <span>Spartlytic Pro</span>
                  </button>
                  <button hlmDropdownMenuItem>
                    <div
                      class="w-5 h-5 bg-slate-500 rounded mr-2 flex items-center justify-center text-[8px]"
                    >
                      SD
                    </div>
                    <span>Spartan Dev</span>
                  </button>
                  <hlm-dropdown-menu-separator />
                  <button hlmDropdownMenuItem>
                    <ng-icon name="lucidePlus" class="mr-2" />
                    <span>Create Workspace</span>
                  </button>
                </hlm-dropdown-menu>
              </ng-template>
            </li>
          </ul>
        </div>

        <!-- Content -->
        <div hlmSidebarContent class="px-2">
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel class="text-slate-500 uppercase tracking-widest text-[10px]">
              Main Navigation
            </div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton href="javascript:void(0)" class="hover:bg-slate-800">
                    <ng-icon hlm name="lucideSparkles" class="mr-2 text-cyan-400" />
                    <span>Insights</span>
                    <span
                      hlmBadge
                      class="ml-auto bg-cyan-500/20 text-cyan-300 border-0 text-[10px] py-0 px-1.5"
                      >New</span
                    >
                  </a>
                </li>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton href="javascript:void(0)" class="hover:bg-slate-800">
                    <ng-icon hlm name="lucideBell" class="mr-2 text-rose-400" />
                    <span>Alerts</span>
                    <span
                      class="ml-auto w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center text-[10px] font-bold"
                      >3</span
                    >
                  </a>
                </li>
                <li hlmSidebarMenuItem>
                  <a hlmSidebarMenuButton href="javascript:void(0)" class="hover:bg-slate-800">
                    <ng-icon hlm name="lucideHeart" class="mr-2 text-pink-400" />
                    <span>Favorites</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Footer with User Profile -->
        <div hlmSidebarFooter class="p-4 border-t border-slate-800 bg-slate-900/50">
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>
              <button
                hlmSidebarMenuButton
                [hlmDropdownMenuTrigger]="userMenu"
                class="w-full justify-start gap-3 p-2 h-auto hover:bg-slate-800 transition-colors"
              >
                <div
                  class="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold"
                >
                  JD
                </div>
                <div class="flex flex-col items-start overflow-hidden">
                  <span class="text-xs font-semibold truncate">Jane Doe</span>
                  <span class="text-[10px] text-slate-500 truncate">jane@spartlytic.io</span>
                </div>
                <ng-icon hlm name="lucideChevronUp" class="ml-auto text-slate-400" />
              </button>
              <ng-template #userMenu>
                <hlm-dropdown-menu class="w-56">
                  <hlm-dropdown-menu-label>My Account</hlm-dropdown-menu-label>
                  <button hlmDropdownMenuItem>
                    <ng-icon name="lucideUser" class="mr-2" />
                    <span>Profile</span>
                  </button>
                  <button hlmDropdownMenuItem>
                    <ng-icon name="lucideSettings" class="mr-2" />
                    <span>Settings</span>
                  </button>
                  <hlm-dropdown-menu-separator />
                  <button hlmDropdownMenuItem class="text-rose-500">
                    <ng-icon name="lucideLogOut" class="mr-2" />
                    <span>Log out</span>
                  </button>
                </hlm-dropdown-menu>
              </ng-template>
            </li>
          </ul>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-8 bg-slate-50 dark:bg-slate-950 h-full overflow-auto">
        <div class="space-y-4">
          <div class="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
          <div class="h-10 w-64 bg-slate-300 dark:bg-slate-700 rounded-lg"></div>
          <div class="grid grid-cols-2 gap-4 pt-4">
            <div
              class="aspect-video bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
            ></div>
            <div
              class="aspect-video bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
            ></div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class SidebarExampleFull {}
