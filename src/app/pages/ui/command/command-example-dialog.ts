import { Component, signal } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import {
  lucideCalendar,
  lucideCog,
  lucideLayers,
  lucidePlus,
  lucideSearch,
  lucideSmile,
  lucideUser,
} from '@ng-icons/lucide';
import { HlmCommandImports } from '@spartan-ng/helm/command';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmKbd } from '@spartan-ng/helm/kbd';
import { NgIcon } from '@ng-icons/core';
import { BrnDialogState } from '@spartan-ng/brain/dialog';

@Component({
  selector: 'app-command-example-dialog',
  standalone: true,
  imports: [HlmCommandImports, HlmIconImports, HlmKbd, NgIcon],
  providers: [
    provideIcons({
      lucideCalendar,
      lucideSmile,
      lucidePlus,
      lucideUser,
      lucideLayers,
      lucideCog,
      lucideSearch,
    }),
  ],
  host: {
    '(window:keydown)': 'onKeyDown($event)',
  },
  template: `
    <div
      class="mx-auto flex max-w-screen-sm flex-col items-center justify-center space-y-4 py-10 text-sm"
    >
      <p class="text-muted-foreground">
        Press <kbd hlmKbd>Ctrl + J</kbd> or <kbd hlmKbd>⌘ + J</kbd> to open the command palette.
      </p>
      <div class="flex items-center gap-2">
        <span class="font-medium">Last selected:</span>
        <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-sm border">
          {{ command() || 'none' }}
        </code>
      </div>
    </div>

    <hlm-command-dialog [state]="state()" (stateChange)="stateChanged($event)">
      <hlm-command>
        <hlm-command-input placeholder="Type a command or search..." />
        <hlm-command-list>
          <div *hlmCommandEmptyState hlmCommandEmpty>No results found.</div>
          <hlm-command-group>
            <hlm-command-group-label>Suggestions</hlm-command-group-label>
            <button hlm-command-item value="calendar" (selected)="commandSelected('calendar')">
              <ng-icon name="lucideCalendar" class="mr-2 h-4 w-4" />
              <span>Calendar</span>
            </button>
            <button hlm-command-item value="emojy" (selected)="commandSelected('emoji')">
              <ng-icon name="lucideSmile" class="mr-2 h-4 w-4" />
              <span>Search Emoji</span>
            </button>
            <button hlm-command-item value="calculator" (selected)="commandSelected('calculator')">
              <ng-icon name="lucidePlus" class="mr-2 h-4 w-4" />
              <span>Calculator</span>
            </button>
          </hlm-command-group>
          <hlm-command-separator />
          <hlm-command-group>
            <hlm-command-group-label>Settings</hlm-command-group-label>
            <button hlm-command-item value="profile" (selected)="commandSelected('profile')">
              <ng-icon name="lucideUser" class="mr-2 h-4 w-4" />
              <span>Profile</span>
              <hlm-command-shortcut>⌘P</hlm-command-shortcut>
            </button>
            <button hlm-command-item value="billing" (selected)="commandSelected('billing')">
              <ng-icon name="lucideLayers" class="mr-2 h-4 w-4" />
              <span>Billing</span>
              <hlm-command-shortcut>⌘B</hlm-command-shortcut>
            </button>
            <button hlm-command-item value="settings" (selected)="commandSelected('settings')">
              <ng-icon name="lucideCog" class="mr-2 h-4 w-4" />
              <span>Settings</span>
              <hlm-command-shortcut>⌘S</hlm-command-shortcut>
            </button>
          </hlm-command-group>
        </hlm-command-list>
      </hlm-command>
    </hlm-command-dialog>
  `,
})
export class CommandExampleDialog {
  public readonly command = signal('');
  public readonly state = signal<BrnDialogState>('closed');

  onKeyDown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && (event.key === 'j' || event.key === 'J')) {
      this.state.set('open');
    }
  }

  stateChanged(state: BrnDialogState) {
    this.state.set(state);
  }

  commandSelected(selected: string) {
    this.state.set('closed');
    this.command.set(selected);
  }
}
