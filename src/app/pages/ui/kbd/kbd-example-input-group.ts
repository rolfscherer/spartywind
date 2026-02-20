import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch, lucideCommand } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-kbd-example-input-group',
  imports: [HlmKbdImports, HlmInputGroupImports, NgIcon, HlmIcon],
  providers: [provideIcons({ lucideSearch, lucideCommand })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex w-full max-w-sm flex-col gap-8">
      <!-- Search with Shortcut -->
      <div hlmInputGroup>
        <div hlmInputGroupAddon>
          <ng-icon hlm name="lucideSearch" class="text-muted-foreground" />
        </div>
        <input hlmInputGroupInput placeholder="Search global records..." />
        <div hlmInputGroupAddon align="inline-end" class="gap-1 px-2">
          <kbd hlmKbd class="text-[10px] bg-muted/50 border-muted-foreground/20">⌘</kbd>
          <kbd hlmKbd class="text-[10px] bg-muted/50 border-muted-foreground/20">K</kbd>
        </div>
      </div>

      <!-- Command Palette Style -->
      <div
        hlmInputGroup
        class="border-purple-200 dark:border-purple-900 shadow-sm shadow-purple-100"
      >
        <div hlmInputGroupAddon>
          <ng-icon hlm name="lucideCommand" class="text-purple-500" />
        </div>
        <input hlmInputGroupInput placeholder="Type a command..." />
        <div hlmInputGroupAddon align="inline-end" class="px-2">
          <kbd hlmKbdGroup>
            <kbd hlmKbd class="text-[10px] font-bold">⇧</kbd>
            <kbd hlmKbd class="text-[10px] font-bold">P</kbd>
          </kbd>
        </div>
      </div>
    </div>
  `,
})
export class KbdExampleInputGroup {}
