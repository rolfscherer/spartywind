import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideChevronRight,
  lucideLayers,
  lucideTerminal,
  lucideBoxes,
  lucidePalette,
} from '@ng-icons/lucide';
import {
  HlmSidebarImports,
  HlmSidebarService,
  provideHlmSidebarConfig,
} from '@spartan-ng/helm/sidebar';
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';

@Component({
  selector: 'app-sidebar-example-nested',
  imports: [HlmSidebarImports, HlmCollapsibleImports, NgIcon],
  providers: [
    HlmSidebarService,
    provideHlmSidebarConfig({
      sidebarCookieName: 'sidebar_state_example_nested',
      sidebarCookieMaxAge: 1,
      sidebarKeyboardShortcut: 'none',
      mobileBreakpoint: '0px',
    }),
    provideIcons({
      lucideChevronRight,
      lucideLayers,
      lucideTerminal,
      lucideBoxes,
      lucidePalette,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmSidebarWrapper
      class="h-[600px] border rounded-lg overflow-hidden relative bg-muted/5 group/example"
    >
      <hlm-sidebar collapsible="none" sidebarContainerClass="absolute h-full" class="w-72 border-r">
        <div hlmSidebarContent>
          <div hlmSidebarGroup>
            <div hlmSidebarGroupLabel class="text-violet-600 dark:text-violet-400">
              Platform Architecture
            </div>
            <div hlmSidebarGroupContent>
              <ul hlmSidebarMenu>
                @for (item of _items; track item.title) {
                  <hlm-collapsible [expanded]="item.defaultOpen" class="group/collapsible">
                    <li hlmSidebarMenuItem>
                      <button
                        hlmCollapsibleTrigger
                        hlmSidebarMenuButton
                        class="flex w-full items-center justify-between hover:bg-violet-50 dark:hover:bg-violet-900/10"
                      >
                        <div class="flex items-center">
                          <ng-icon hlm [name]="item.icon" class="mr-2 text-violet-500" />
                          <span>{{ item.title }}</span>
                        </div>
                        <ng-icon
                          name="lucideChevronRight"
                          class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                          hlm
                        />
                      </button>
                      <div hlmCollapsibleContent>
                        <ul hlmSidebarMenuSub>
                          @for (subItem of item.items; track subItem.title) {
                            <li hlmSidebarMenuSubItem>
                              <button
                                hlmSidebarMenuSubButton
                                class="w-full text-left transition-colors hover:text-violet-600"
                                [class.font-bold]="subItem.isActive"
                              >
                                <span>{{ subItem.title }}</span>
                              </button>
                            </li>
                          }
                        </ul>
                      </div>
                    </li>
                  </hlm-collapsible>
                }
              </ul>
            </div>
          </div>
        </div>
      </hlm-sidebar>
      <main hlmSidebarInset class="p-8 bg-background shadow-inner h-full overflow-auto">
        <div class="max-w-2xl mx-auto space-y-6">
          <div class="h-8 w-48 bg-muted rounded-md animate-pulse"></div>
          <div
            class="h-32 w-full bg-muted/50 rounded-xl border-2 border-dashed border-muted-foreground/20 flex items-center justify-center"
          >
            <span class="text-muted-foreground italic">Content Canvas</span>
          </div>
          <div class="grid grid-cols-3 gap-4">
            <div class="h-20 bg-violet-100/50 rounded-lg"></div>
            <div class="h-20 bg-indigo-100/50 rounded-lg"></div>
            <div class="h-20 bg-fuchsia-100/50 rounded-lg"></div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class SidebarExampleNested {
  protected readonly _items = [
    {
      title: 'UI Components',
      icon: 'lucideLayers',
      defaultOpen: true,
      items: [
        { title: 'Base Elements', isActive: true },
        { title: 'Forms & Inputs' },
        { title: 'Data Display' },
      ],
    },
    {
      title: 'CLI Tools',
      icon: 'lucideTerminal',
      defaultOpen: false,
      items: [{ title: 'Generators' }, { title: 'Migrations' }, { title: 'Environment' }],
    },
    {
      title: 'Styling Engine',
      icon: 'lucidePalette',
      defaultOpen: false,
      items: [{ title: 'Tailwind Config' }, { title: 'Theme Switching' }, { title: 'Variables' }],
    },
  ];
}
