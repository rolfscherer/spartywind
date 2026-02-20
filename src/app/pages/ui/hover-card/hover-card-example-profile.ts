import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideMapPin, lucideTwitter, lucideLink } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmHoverCardImports } from '@spartan-ng/helm/hover-card';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-hover-card-example-profile',
  standalone: true,
  imports: [HlmHoverCardImports, HlmButton, HlmIcon, HlmAvatarImports],
  providers: [provideIcons({ lucideMapPin, lucideTwitter, lucideLink })],
  template: `
    <div class="flex items-center space-x-2">
      <span class="text-sm text-muted-foreground italic">Developed by</span>
      <hlm-hover-card>
        <button
          hlmBtn
          variant="link"
          hlmHoverCardTrigger
          class="p-0 h-auto font-bold text-purple-600 dark:text-purple-400"
        >
          @spartan-ui
        </button>
        <hlm-hover-card-content
          *hlmHoverCardPortal
          class="w-80 bg-purple-50/50 dark:bg-purple-950/10 border-purple-100 dark:border-purple-900"
        >
          <div class="flex flex-col space-y-4">
            <div class="flex items-start justify-between">
              <hlm-avatar class="size-12 border-2 border-purple-200 dark:border-purple-800">
                <img src="https://github.com/goetzrobin.png" alt="Spartan Logo" hlmAvatarImage />
                <span class="bg-purple-600 text-white" hlmAvatarFallback>SP</span>
              </hlm-avatar>
              <button
                hlmBtn
                size="sm"
                variant="outline"
                class="h-8 border-purple-200 text-purple-700 hover:bg-purple-100 dark:border-purple-800 dark:text-purple-300 dark:hover:bg-purple-900/30"
              >
                Follow
              </button>
            </div>
            <div class="space-y-1">
              <h4 class="text-sm font-bold">spartan/ui</h4>
              <p class="text-sm text-muted-foreground leading-relaxed">
                Cutting-edge UI components for Angular. Accessible, unstyled, and fully
                customizable.
              </p>
            </div>
            <div class="flex flex-wrap gap-y-2 gap-x-4 text-xs text-muted-foreground">
              <div class="flex items-center">
                <ng-icon hlm name="lucideMapPin" class="mr-1 h-3 w-3" />
                Worldwide
              </div>
              <div class="flex items-center">
                <ng-icon hlm name="lucideLink" class="mr-1 h-3 w-3" />
                spartan.ng
              </div>
              <div class="flex items-center text-blue-500">
                <ng-icon hlm name="lucideTwitter" class="mr-1 h-3 w-3" />
                @spartan_ng
              </div>
            </div>
            <div class="flex space-x-4 pt-2 border-t border-purple-100 dark:border-purple-900">
              <div class="flex items-center space-x-1">
                <span class="text-sm font-bold text-foreground">1.2k</span>
                <span class="text-xs text-muted-foreground uppercase tracking-tight"
                  >Following</span
                >
              </div>
              <div class="flex items-center space-x-1">
                <span class="text-sm font-bold text-foreground">15.4k</span>
                <span class="text-xs text-muted-foreground uppercase tracking-tight"
                  >Followers</span
                >
              </div>
            </div>
          </div>
        </hlm-hover-card-content>
      </hlm-hover-card>
    </div>
  `,
})
export class HoverCardExampleProfile {}
