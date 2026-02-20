import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideHome,
  lucideUser,
  lucideSettings,
  lucideMousePointer2,
  lucideLogOut,
  lucideChevronDown,
  lucidePalette,
  lucideUsers,
  lucideServer,
  lucideFolder,
  lucideLogIn,
  lucideInfo,
  lucideCode,
  lucideLayers,
  lucideWind,
  lucideShield,
  lucideLayoutDashboard,
  lucideRocket,
  lucideCpu,
  lucideBriefcase,
  lucideListChecks,
  lucideLibrary,
  lucideLanguages,
} from '@ng-icons/lucide';
import { HlmSidebarImports, HlmSidebarService } from '@spartan-ng/helm/sidebar';
import {
  HlmCollapsible,
  HlmCollapsibleTrigger,
  HlmCollapsibleContent,
} from '@spartan-ng/helm/collapsible';
import { NgScrollbar } from 'ngx-scrollbar';
import { AuthService } from '../../auth/auth.service';
import { ThemeService } from '../../theme.service';
import { CommonModule } from '@angular/common';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    NgIcon,
    HlmSidebarImports,
    HlmCollapsible,
    HlmCollapsibleTrigger,
    HlmCollapsibleContent,
    NgScrollbar,
    TranslocoPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    provideIcons({
      lucideHome,
      lucideUser,
      lucideSettings,
      lucideMousePointer2,
      lucideLogOut,
      lucideChevronDown,
      lucidePalette,
      lucideUsers,
      lucideServer,
      lucideFolder,
      lucideLogIn,
      lucideInfo,
      lucideCode,
      lucideLayers,
      lucideWind,
      lucideShield,
      lucideLayoutDashboard,
      lucideRocket,
      lucideCpu,
      lucideBriefcase,
      lucideListChecks,
      lucideLibrary,
      lucideLanguages,
    }),
  ],
  template: `
    <hlm-sidebar
      class="bg-slate-50/50 dark:bg-zinc-950/50 border-r border-slate-200 dark:border-zinc-800 transition-all duration-300"
    >
      <hlm-sidebar-header class="border-b border-slate-100 dark:border-zinc-900/50">
        <h1
          class="text-xl font-bold px-4 py-3 transition-colors duration-300"
          [class.text-primary]="themeService.activeTheme() !== 'default'"
          [class.bg-gradient-to-r]="themeService.activeTheme() === 'default'"
          [class.from-indigo-600]="themeService.activeTheme() === 'default'"
          [class.to-violet-700]="themeService.activeTheme() === 'default'"
          [class.dark:from-indigo-400]="themeService.activeTheme() === 'default'"
          [class.dark:to-violet-400]="themeService.activeTheme() === 'default'"
          [class.bg-clip-text]="themeService.activeTheme() === 'default'"
          [class.text-transparent]="themeService.activeTheme() === 'default'"
        >
          Spartywind
        </h1>
      </hlm-sidebar-header>

      <ng-scrollbar class="flex-1">
        <div hlmSidebarContent class="py-4">
          <hlm-sidebar-group>
            <div hlmSidebarGroupLabel>{{ 'common.sidebar.application' | transloco }}</div>
            <div hlmSidebarGroupContent>
              <ul
                hlmSidebarMenu
                class="px-2 py-2 space-y-0.5 bg-white/60 dark:bg-zinc-900/40 rounded-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-sm mb-4 backdrop-blur-[1px]"
              >
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang()]"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    [routerLinkActiveOptions]="{ exact: true }"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideHome"></ng-icon>
                    <span>{{ 'common.sidebar.home' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'dashboard']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideLayoutDashboard"></ng-icon>
                    <span>{{ 'common.sidebar.dashboard' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'iot-cockpit']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideCpu"></ng-icon>
                    <span>{{ 'common.sidebar.iotCockpit' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'home-automation']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideHome"></ng-icon>
                    <span>{{ 'common.sidebar.homeAutomation' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'resources-management']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideBriefcase"></ng-icon>
                    <span>{{ 'common.sidebar.resourcesManagement' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'task-list']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideListChecks"></ng-icon>
                    <span>{{ 'common.sidebar.taskList' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'spartan-showcase']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideLibrary"></ng-icon>
                    <span>{{ 'common.sidebar.spartanShowcase' | transloco }}</span>
                  </button>
                </li>
                @if (authService.currentUser()?.roles?.includes('user')) {
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'profile']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideUser"></ng-icon>
                      <span>{{ 'common.sidebar.profile' | transloco }}</span>
                    </button>
                  </li>
                }
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'settings']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideSettings"></ng-icon>
                    <span>{{ 'common.sidebar.settings' | transloco }}</span>
                  </button>
                </li>
              </ul>
            </div>
          </hlm-sidebar-group>

          <hlm-sidebar-group>
            <div hlmSidebarGroupLabel>{{ 'common.sidebar.uiComponents' | transloco }}</div>
            <div hlmSidebarGroupContent>
              <ul
                hlmSidebarMenu
                class="py-2 bg-white/60 dark:bg-zinc-900/40 rounded-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-sm mb-4 backdrop-blur-[1px]"
              >
                <li hlmSidebarMenuItem>
                  <hlm-collapsible>
                    <button
                      hlmCollapsibleTrigger
                      hlmSidebarMenuButton
                      class="w-full justify-between transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <div class="flex items-center">
                        <ng-icon name="lucideMousePointer2" class="mr-2"></ng-icon>
                        <span>{{ 'common.sidebar.uiComponents' | transloco }}</span>
                      </div>
                      <ng-icon
                        name="lucideChevronDown"
                        class="hlm-collapsible-icon transition-transform"
                      ></ng-icon>
                    </button>
                    <div hlmCollapsibleContent class="mt-1 mb-2">
                      <ul
                        hlmSidebarMenu
                        class="pl-2 pr-1 py-1 space-y-0.5 bg-slate-100/50 dark:bg-zinc-900/40 ml-2 mr-2"
                      >
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'accordion']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Accordion</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'alert']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Alert</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'alert-dialog']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Alert Dialog</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'aspect-ratio']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Aspect Ratio</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'autocomplete']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Autocomplete</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'avatar']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Avatar</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'badge']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Badge</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'breadcrumb']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Breadcrumb</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'button']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Button</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'button-group']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Button Group</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'calendar']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Calendar</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'card']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Card</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'carousel']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Carousel</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'checkbox']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Checkbox</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'collapsible']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Collapsible</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'combobox']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Combobox</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'context-menu']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Context Menu</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'data-table']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Data Table</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'date-picker']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Date Picker</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'dialog']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Dialog</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'dropdown-menu']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Dropdown Menu</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'empty']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Empty</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'field']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Field</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'form-field']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Form Field</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'hover-card']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Hover Card</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'icon']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Icon</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'input']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Input</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'input-group']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Input Group</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'input-otp']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Input OTP</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'item']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Item</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'kbd']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Kbd</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'label']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Label</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'menubar']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Menubar</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'navigation-menu']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Navigation Menu</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'pagination']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Pagination</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'popover']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Popover</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'progress']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Progress</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'radio-group']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Radio Group</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'resizable']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Resizable</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'scroll-area']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Scroll Area</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'select']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Select</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'separator']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Separator</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'sheet']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Sheet</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'sidebar']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Sidebar</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'skeleton']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Skeleton</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'slider']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Slider</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'sonner']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Sonner</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'spinner']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Spinner</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'switch']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Switch</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'table']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Table</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'tabs']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Tabs</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'textarea']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Textarea</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'toggle']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Toggle</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'toggle-group']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Toggle Group</a
                          >
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'ui', 'tooltip']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                            >Tooltip</a
                          >
                        </li>
                      </ul>
                    </div>
                  </hlm-collapsible>
                </li>
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'about', 'getting-started']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucideRocket"></ng-icon>
                    <span>{{ 'common.sidebar.gettingStarted' | transloco }}</span>
                  </button>
                </li>
                <li hlmSidebarMenuItem>
                  <hlm-collapsible>
                    <button
                      hlmCollapsibleTrigger
                      hlmSidebarMenuButton
                      class="w-full justify-between transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <div class="flex items-center">
                        <ng-icon name="lucideInfo" class="mr-2"></ng-icon>
                        <span>{{ 'common.sidebar.technologies' | transloco }}</span>
                      </div>
                      <ng-icon
                        name="lucideChevronDown"
                        class="hlm-collapsible-icon transition-transform"
                      ></ng-icon>
                    </button>
                    <div hlmCollapsibleContent class="mt-1 mb-2">
                      <ul
                        hlmSidebarMenu
                        class="pl-2 pr-1 py-1 space-y-0.5 bg-slate-100/50 dark:bg-zinc-900/40  ml-2 mr-2"
                      >
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'about', 'angular']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="text-xs transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                          >
                            <ng-icon name="lucideCode" class="mr-2 h-3.5 w-3.5"></ng-icon>
                            {{ 'common.sidebar.angular' | transloco }}
                          </a>
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'about', 'angular-ssr']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="text-xs transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                          >
                            <ng-icon name="lucideLayers" class="mr-2 h-3.5 w-3.5"></ng-icon>
                            {{ 'common.sidebar.angularSsr' | transloco }}
                          </a>
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'about', 'tailwind']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="text-xs transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                          >
                            <ng-icon name="lucideWind" class="mr-2 h-3.5 w-3.5"></ng-icon>
                            {{ 'common.sidebar.tailwind' | transloco }}
                          </a>
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'about', 'spartan-ng']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="text-xs transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                          >
                            <ng-icon name="lucideShield" class="mr-2 h-3.5 w-3.5"></ng-icon>
                            {{ 'common.sidebar.spartanNg' | transloco }}
                          </a>
                        </li>
                        <li hlmSidebarMenuItem>
                          <a
                            hlmSidebarMenuButton
                            [routerLink]="['/', lang(), 'about', 'further-tools']"
                            routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                            class="text-xs transition-all duration-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                          >
                            <ng-icon name="lucideCode" class="mr-2 h-3.5 w-3.5"></ng-icon>
                            {{ 'common.sidebar.furtherTools' | transloco }}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </hlm-collapsible>
                </li>
              </ul>
            </div>
          </hlm-sidebar-group>

          <hlm-sidebar-group>
            <div hlmSidebarGroupLabel>{{ 'common.sidebar.themes' | transloco }}</div>
            <div hlmSidebarGroupContent>
              <ul
                hlmSidebarMenu
                class="py-2 bg-white/60 dark:bg-zinc-900/40 rounded-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-sm mb-4 backdrop-blur-[1px]"
              >
                <li hlmSidebarMenuItem>
                  <button
                    hlmSidebarMenuButton
                    [routerLink]="['/', lang(), 'themes', 'color']"
                    routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                    class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                  >
                    <ng-icon name="lucidePalette"></ng-icon>
                    <span>{{ 'common.sidebar.color' | transloco }}</span>
                  </button>
                </li>
              </ul>
            </div>
          </hlm-sidebar-group>

          @if (authService.currentUser()?.roles?.includes('admin')) {
            <hlm-sidebar-group>
              <div hlmSidebarGroupLabel>{{ 'common.sidebar.adminProtected' | transloco }}</div>
              <div hlmSidebarGroupContent>
                <ul
                  hlmSidebarMenu
                  class="py-2 bg-white/60 dark:bg-zinc-900/40 rounded-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-sm mb-4 backdrop-blur-[1px]"
                >
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'admin', 'user-management']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideUsers"></ng-icon>
                      <span>{{ 'common.sidebar.userManagement' | transloco }}</span>
                    </button>
                  </li>
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'admin', 'server-info']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideServer"></ng-icon>
                      <span>{{ 'common.sidebar.serverInfo' | transloco }}</span>
                    </button>
                  </li>
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'admin', 'filesystem']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideFolder"></ng-icon>
                      <span>{{ 'common.sidebar.filesystem' | transloco }}</span>
                    </button>
                  </li>
                </ul>
              </div>
            </hlm-sidebar-group>
          } @else {
            <hlm-sidebar-group>
              <div hlmSidebarGroupLabel>{{ 'common.sidebar.admin' | transloco }}</div>
              <div hlmSidebarGroupContent>
                <ul
                  hlmSidebarMenu
                  class="py-2 bg-white/60 dark:bg-zinc-900/40 rounded-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-sm mb-4 backdrop-blur-[1px]"
                >
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'admin', 'user-management']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideUsers"></ng-icon>
                      <span>{{ 'common.sidebar.userManagement' | transloco }}</span>
                    </button>
                  </li>
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'admin', 'server-info']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideServer"></ng-icon>
                      <span>{{ 'common.sidebar.serverInfo' | transloco }}</span>
                    </button>
                  </li>
                  <li hlmSidebarMenuItem>
                    <button
                      hlmSidebarMenuButton
                      [routerLink]="['/', lang(), 'admin', 'filesystem']"
                      routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
                      class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
                    >
                      <ng-icon name="lucideFolder"></ng-icon>
                      <span>{{ 'common.sidebar.filesystem' | transloco }}</span>
                    </button>
                  </li>
                </ul>
              </div>
            </hlm-sidebar-group>
          }
        </div>
      </ng-scrollbar>

      <hlm-sidebar-footer>
        <ul hlmSidebarMenu class="mb-2">
          <li hlmSidebarMenuItem>
            <button
              hlmSidebarMenuButton
              [routerLink]="['/', lang(), 'legal-notice']"
              routerLinkActive="bg-white dark:bg-zinc-900 shadow-sm border border-slate-200 dark:border-zinc-800 text-primary font-medium"
              class="transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-900/50"
            >
              <ng-icon name="lucideShield" class="text-slate-400"></ng-icon>
              <span>{{ 'common.sidebar.legalNotice' | transloco }}</span>
            </button>
          </li>
        </ul>

        @if (authService.isLoggedIn()) {
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>
              <button
                hlmSidebarMenuButton
                (click)="authService.logout()"
                class="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <ng-icon name="lucideLogOut"></ng-icon>
                <span>{{ 'common.sidebar.logout' | transloco }}</span>
              </button>
            </li>
          </ul>
        } @else {
          <ul hlmSidebarMenu>
            <li hlmSidebarMenuItem>
              <button hlmSidebarMenuButton [routerLink]="['/', lang(), 'login']">
                <ng-icon name="lucideLogIn"></ng-icon>
                <span>{{ 'common.sidebar.login' | transloco }}</span>
              </button>
            </li>
          </ul>
        }
      </hlm-sidebar-footer>
    </hlm-sidebar>
  `,
})
export class SidebarComponent {
  protected readonly authService = inject(AuthService);
  protected readonly sidebarService = inject(HlmSidebarService);
  protected readonly themeService = inject(ThemeService);
  private readonly translocoService = inject(TranslocoService);

  constructor() {
    const router = inject(Router);
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (
        event instanceof NavigationEnd &&
        this.sidebarService.isMobile() &&
        this.sidebarService.openMobile()
      ) {
        this.sidebarService.setOpenMobile(false);
      }
    });
  }

  protected readonly lang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });
}
