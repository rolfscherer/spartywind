import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideCalendar } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmHoverCardImports } from '@spartan-ng/helm/hover-card';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-hover-card-example-default',
  standalone: true,
  imports: [HlmHoverCardImports, HlmButton, HlmIcon, HlmAvatarImports],
  providers: [provideIcons({ lucideCalendar })],
  template: `
    <hlm-hover-card>
      <button
        hlmBtn
        variant="link"
        hlmHoverCardTrigger
        class="text-blue-600 dark:text-blue-400 p-0 h-auto font-semibold"
      >
        @analogjs
      </button>
      <hlm-hover-card-content *hlmHoverCardPortal class="w-80">
        <div class="flex justify-between space-x-4">
          <hlm-avatar size="sm">
            <img
              src="https://analogjs.org/img/logos/analog-logo.svg"
              alt="Analog Logo"
              hlmAvatarImage
            />
            <span
              class="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
              hlmAvatarFallback
              >AN</span
            >
          </hlm-avatar>
          <div class="space-y-1">
            <h4 class="text-sm font-semibold text-foreground">@analogjs</h4>
            <p class="text-sm text-muted-foreground">
              The Angular meta-framework – build Angular applications faster.
            </p>
            <div class="flex items-center pt-2">
              <ng-icon hlm size="sm" name="lucideCalendar" class="mr-2 opacity-70" />
              <span class="text-muted-foreground text-xs italic">Joined December 2021</span>
            </div>
          </div>
        </div>
      </hlm-hover-card-content>
    </hlm-hover-card>
  `,
})
export class HoverCardExampleDefault {}
