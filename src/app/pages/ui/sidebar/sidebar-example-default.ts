import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideHouse,
  lucideInbox,
  lucideCalendar,
  lucideSearch,
  lucideSettings,
} from '@ng-icons/lucide';
import {
  HlmSidebarImports,
  HlmSidebarService,
  provideHlmSidebarConfig,
} from '@spartan-ng/helm/sidebar';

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
    provideIcons({
      lucideHouse,
      lucideInbox,
      lucideCalendar,
      lucideSearch,
      lucideSettings,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmSidebarWrapper
      class="h-[400px] border rounded-lg overflow-hidden relative group/example"
    >
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel>Application</div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                @for (item of _items; track item.title) {
                  <li hlmSidebarMenuItem>
                    <a hlmSidebarMenuButton href="javascript:void(0)">
                      <ng-icon hlm [name]="item.icon" class="mr-2" />
                      <span>{{ item.title }}</span>
                    </a>
                  </li>
                }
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
        <div class="space-y-4">
          <p class="text-muted-foreground">Select an item from the sidebar to navigate.</p>
          <div class="grid grid-cols-2 gap-4">
            <div
              class="h-24 bg-muted rounded-md border border-dashed border-muted-foreground/50"
            ></div>
            <div
              class="h-24 bg-muted rounded-md border border-dashed border-muted-foreground/50"
            ></div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class SidebarExampleDefault {
  protected readonly _items = [
    {
      title: 'Home',
      url: '#',
      icon: 'lucideHouse',
    },
    {
      title: 'Inbox',
      url: '#',
      icon: 'lucideInbox',
    },
    {
      title: 'Calendar',
      url: '#',
      icon: 'lucideCalendar',
    },
    {
      title: 'Search',
      url: '#',
      icon: 'lucideSearch',
    },
    {
      title: 'Settings',
      url: '#',
      icon: 'lucideSettings',
    },
  ];
}
