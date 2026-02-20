import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideChartPie,
  lucideEllipsis,
  lucideFrame,
  lucideMap,
  lucidePlus,
} from '@ng-icons/lucide';
import {
  HlmSidebarImports,
  HlmSidebarService,
  provideHlmSidebarConfig,
} from '@spartan-ng/helm/sidebar';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  selector: 'app-sidebar-example-actions',
  imports: [HlmSidebarImports, NgIcon, HlmDropdownMenuImports],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_actions',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({
      lucideFrame,
      lucideChartPie,
      lucideMap,
      lucidePlus,
      lucideEllipsis,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmSidebarWrapper
      class="h-[450px] border rounded-lg overflow-hidden relative bg-muted/10 group/example"
    >
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel class="text-indigo-600 font-semibold">Active Projects</div>
            <button
              hlmSidebarGroupAction
              title="New Project"
              class="hover:bg-indigo-50 text-indigo-500"
            >
              <ng-icon hlm name="lucidePlus" />
              <span class="sr-only">Add Project</span>
            </button>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                @for (project of projects; track project.name) {
                  <li hlmSidebarMenuItem>
                    <a hlmSidebarMenuButton href="javascript:void(0)">
                      <ng-icon hlm [name]="project.icon" [class]="project.color" />
                      <span>{{ project.name }}</span>
                    </a>
                    <button hlmSidebarMenuAction [hlmDropdownMenuTrigger]="menu">
                      <ng-icon hlm name="lucideEllipsis" />
                      <span class="sr-only">Options</span>
                    </button>
                    <ng-template #menu>
                      <hlm-dropdown-menu class="w-48">
                        <button hlmDropdownMenuItem>
                          <span>Rename Project</span>
                        </button>
                        <button hlmDropdownMenuItem>
                          <span>Archive</span>
                        </button>
                        <hlm-dropdown-menu-separator />
                        <button hlmDropdownMenuItem class="text-destructive">
                          <span>Delete</span>
                        </button>
                      </hlm-dropdown-menu>
                    </ng-template>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main
        hlmSidebarInset
        class="p-6 flex items-center justify-center bg-background h-full overflow-auto"
      >
        <div class="text-center">
          <h3 class="text-lg font-medium">Project Workspace</h3>
          <p class="text-sm text-muted-foreground">Select a project to see actions</p>
        </div>
      </main>
    </div>
  `,
})
export class SidebarExampleActions {
  projects = [
    { name: 'Core Engine', icon: 'lucideFrame', color: 'text-blue-500' },
    { name: 'Marketing Web', icon: 'lucideChartPie', color: 'text-emerald-500' },
    { name: 'Global Map', icon: 'lucideMap', color: 'text-amber-500' },
  ];
}
