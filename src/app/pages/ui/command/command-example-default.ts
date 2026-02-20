import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import {
  lucideCalculator,
  lucideCalendar,
  lucideCog,
  lucidePlus,
  lucideSmile,
  lucideUser,
  lucideWallet,
} from '@ng-icons/lucide';
import { HlmCommandImports } from '@spartan-ng/helm/command';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-command-example-default',
  standalone: true,
  imports: [HlmCommandImports, HlmIconImports, NgIcon],
  providers: [
    provideIcons({
      lucideCalendar,
      lucideSmile,
      lucidePlus,
      lucideUser,
      lucideWallet,
      lucideCog,
      lucideCalculator,
    }),
  ],
  template: `
    <hlm-command class="rounded-lg border shadow-md md:min-w-[450px]">
      <hlm-command-input placeholder="Type a command or search..." />
      <hlm-command-list>
        <div *hlmCommandEmptyState hlmCommandEmpty>No results found.</div>
        <hlm-command-group>
          <hlm-command-group-label>Suggestions</hlm-command-group-label>
          <button hlm-command-item value="Calendar">
            <ng-icon name="lucideCalendar" class="mr-2 h-4 w-4" />
            <span>Calendar</span>
          </button>
          <button hlm-command-item value="Search Emoji">
            <ng-icon name="lucideSmile" class="mr-2 h-4 w-4" />
            <span>Search Emoji</span>
          </button>
          <button hlm-command-item value="Calculator" disabled>
            <ng-icon name="lucideCalculator" class="mr-2 h-4 w-4" />
            <span>Calculator</span>
          </button>
        </hlm-command-group>
        <hlm-command-separator />
        <hlm-command-group>
          <hlm-command-group-label>Settings</hlm-command-group-label>
          <button hlm-command-item value="Profile">
            <ng-icon name="lucideUser" class="mr-2 h-4 w-4" />
            <span>Profile</span>
            <hlm-command-shortcut>⌘P</hlm-command-shortcut>
          </button>
          <button hlm-command-item value="Billing">
            <ng-icon name="lucideWallet" class="mr-2 h-4 w-4" />
            <span>Billing</span>
            <hlm-command-shortcut>⌘B</hlm-command-shortcut>
          </button>
          <button hlm-command-item value="Settings">
            <ng-icon name="lucideCog" class="mr-2 h-4 w-4" />
            <span>Settings</span>
            <hlm-command-shortcut>⌘S</hlm-command-shortcut>
          </button>
        </hlm-command-group>
      </hlm-command-list>
    </hlm-command>
  `,
})
export class CommandExampleDefault {}
