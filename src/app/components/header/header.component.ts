import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideMenu,
  lucideSun,
  lucideMoon,
  lucidePanelLeft,
  lucideMaximize,
  lucideMinimize,
} from '@ng-icons/lucide';
import { ThemeService } from '../../theme.service';
import { LayoutService } from '../../layout.service';
import { AuthService } from '../../auth/auth.service';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmAvatar, HlmAvatarFallback, HlmAvatarImage } from '@spartan-ng/helm/avatar';
import { HlmSidebarTrigger } from '@spartan-ng/helm/sidebar';
import { LanguagePickerComponent } from '../language-picker/language-picker.component';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    NgIcon,
    HlmButton,
    HlmAvatar,
    HlmAvatarFallback,
    HlmAvatarImage,
    HlmSidebarTrigger,
    RouterLink,
    LanguagePickerComponent,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideMenu,
      lucideSun,
      lucideMoon,
      lucidePanelLeft,
      lucideMaximize,
      lucideMinimize,
    }),
  ],
  template: `
    <header class="flex h-16 items-center gap-4 border-b bg-background px-6 shadow-sm">
      <div class="flex flex-1 items-center justify-between">
        <div class="flex items-center gap-4">
          <button hlmSidebarTrigger>
            <ng-icon name="lucidePanelLeft" class="h-5 w-5"></ng-icon>
          </button>
          <h2 class="text-lg font-semibold">
            <span class="md:hidden">Spartywind</span>
            <span class="hidden md:inline">{{ 'common.header.title' | transloco }}</span>
          </h2>
        </div>
        <div class="flex items-center gap-4">
          <app-language-picker />

          <button
            class="hidden md:inline"
            hlmBtn
            variant="ghost"
            size="icon"
            (click)="layoutService.toggleWidth()"
            [title]="'common.sidebar.toggleLayout' | transloco"
          >
            @if (layoutService.isLimitedWidth()) {
              <ng-icon name="lucideMaximize" class="h-5 w-5"></ng-icon>
            } @else {
              <ng-icon name="lucideMinimize" class="h-5 w-5"></ng-icon>
            }
          </button>

          <button hlmBtn variant="ghost" size="icon" (click)="themeService.toggleTheme()">
            @if (themeService.isDarkMode()) {
              <ng-icon name="lucideSun" class="h-5 w-5"></ng-icon>
            } @else {
              <ng-icon name="lucideMoon" class="h-5 w-5"></ng-icon>
            }
          </button>
          <a
            [routerLink]="['/', lang(), 'profile']"
            class="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <hlm-avatar size="sm">
              <img src="https://github.com/shadcn.png" alt="@shadcn" hlmAvatarImage />
              <span class="bg-sky-500 text-sky-50" hlmAvatarFallback>
                {{ authService.currentUser()?.email?.substring(0, 2)?.toUpperCase() || 'CN' }}
              </span>
            </hlm-avatar>
            <span class="hidden text-sm font-medium md:block">{{
              authService.currentUser()?.email || 'User'
            }}</span>
          </a>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly layoutService = inject(LayoutService);
  protected readonly authService = inject(AuthService);
  private readonly translocoService = inject(TranslocoService);
  protected readonly lang = computed(() => this.translocoService.getActiveLang());
}
