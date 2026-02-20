import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayout, lucideFileText, lucideDatabase, lucideShare2 } from '@ng-icons/lucide';
import {
  HlmSidebarImports,
  HlmSidebarService,
  provideHlmSidebarConfig,
} from '@spartan-ng/helm/sidebar';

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
    provideIcons({
      lucideLayout,
      lucideFileText,
      lucideDatabase,
      lucideShare2,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-8">
      <!-- Floating Variant -->
      <div
        hlmSidebarWrapper
        class="h-[400px] border rounded-lg overflow-hidden relative bg-muted/30 group/example"
      >
        <hlm-sidebar
          collapsible="none"
          variant="floating"
          sidebarContainerClass="absolute h-full"
          class="border-r"
        >
          <div hlmSidebarContent class="p-2">
            <div hlmSidebarGroup>
              <div
                hlmSidebarGroupLabel
                class="text-blue-600 font-bold uppercase tracking-tighter text-xs"
              >
                Floating Menu
              </div>
              <div hlmSidebarGroupContent>
                <ul hlmSidebarMenu>
                  <li hlmSidebarMenuItem>
                    <a
                      hlmSidebarMenuButton
                      href="javascript:void(0)"
                      class="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                    >
                      <ng-icon hlm name="lucideLayout" class="mr-2" />
                      <span>Blueprints</span>
                    </a>
                  </li>
                  <li hlmSidebarMenuItem>
                    <a
                      hlmSidebarMenuButton
                      href="javascript:void(0)"
                      class="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                    >
                      <ng-icon hlm name="lucideFileText" class="mr-2" />
                      <span>Documents</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </hlm-sidebar>
        <main
          hlmSidebarInset
          class="p-6 bg-background flex flex-col justify-center text-center h-full overflow-auto"
        >
          <h4 class="text-lg font-bold mb-2 text-blue-600">Floating Workspace</h4>
          <p class="text-sm text-muted-foreground max-w-xs mx-auto">
            The sidebar floats above the main content area with a shadow and rounded corners,
            perfect for focused tools and utilities.
          </p>
          <div
            class="mt-6 h-32 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-xl border-dashed"
          ></div>
        </main>
      </div>
      <!-- Inset Variant -->
      <div
        hlmSidebarWrapper
        class="h-[400px] border rounded-lg overflow-hidden relative bg-sidebar group/example"
      >
        <hlm-sidebar
          collapsible="none"
          variant="sidebar"
          sidebarContainerClass="absolute h-full"
          class="border-r"
        >
          <div hlmSidebarContent>
            <div hlmSidebarGroup>
              <div
                hlmSidebarGroupLabel
                class="text-emerald-600 font-bold uppercase tracking-tighter text-xs"
              >
                Inset Data
              </div>
              <div hlmSidebarGroupContent>
                <ul hlmSidebarMenu>
                  <li hlmSidebarMenuItem>
                    <a
                      hlmSidebarMenuButton
                      href="javascript:void(0)"
                      class="hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                    >
                      <ng-icon hlm name="lucideDatabase" class="mr-2" />
                      <span>Data Nodes</span>
                    </a>
                  </li>
                  <li hlmSidebarMenuItem>
                    <a
                      hlmSidebarMenuButton
                      href="javascript:void(0)"
                      class="hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                    >
                      <ng-icon hlm name="lucideShare2" class="mr-2" />
                      <span>Redundancy</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </hlm-sidebar>
        <main
          hlmSidebarInset
          class="p-6 bg-background rounded-tl-xl border-l border-t shadow-inner flex flex-col justify-center text-center h-full overflow-auto"
        >
          <h4 class="text-lg font-bold mb-2 text-emerald-600">Inset Explorer</h4>
          <p class="text-sm text-muted-foreground max-w-xs mx-auto">
            The main content is inset with its own background and borders, creating a clear modern
            separation for administrative dashboards.
          </p>
          <div class="mt-6 grid grid-cols-2 gap-2">
            <div class="h-16 bg-emerald-500/10 rounded-lg border border-emerald-500/20"></div>
            <div class="h-16 bg-emerald-500/10 rounded-lg border border-emerald-500/20"></div>
          </div>
        </main>
      </div>
    </div>
  `,
})
export class SidebarExampleVariants {}
