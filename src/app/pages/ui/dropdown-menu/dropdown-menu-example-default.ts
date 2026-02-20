import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import {
  lucideCircleHelp,
  lucideCirclePlus,
  lucideCircleUser,
  lucideCode,
  lucideCog,
  lucideGithub,
  lucideKeyboard,
  lucideLayers,
  lucideLogOut,
  lucideMail,
  lucideMessageSquare,
  lucidePlus,
  lucideSmile,
  lucideUser,
  lucideCreditCard,
  lucideSettings,
  lucideUserPlus,
  lucideUsers,
} from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-dropdown-menu-example-default',
  standalone: true,
  imports: [HlmDropdownMenuImports, HlmButton, HlmIcon],
  providers: [
    provideIcons({
      lucideUser,
      lucideLayers,
      lucideCog,
      lucideKeyboard,
      lucideCircleUser,
      lucideSmile,
      lucidePlus,
      lucideGithub,
      lucideCircleHelp,
      lucideCode,
      lucideLogOut,
      lucideMail,
      lucideMessageSquare,
      lucideCirclePlus,
      lucideCreditCard,
      lucideSettings,
      lucideUserPlus,
      lucideUsers,
    }),
  ],
  template: `
    <button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu">Open Menu</button>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-56">
        <hlm-dropdown-menu-label>My Account</hlm-dropdown-menu-label>
        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideUser" class="mr-2 h-4 w-4" />
            <span>Profile</span>
            <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut>
          </button>

          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideCreditCard" class="mr-2 h-4 w-4" />
            <span>Billing</span>
            <hlm-dropdown-menu-shortcut>⌘B</hlm-dropdown-menu-shortcut>
          </button>

          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideSettings" class="mr-2 h-4 w-4" />
            <span>Settings</span>
            <hlm-dropdown-menu-shortcut>⌘S</hlm-dropdown-menu-shortcut>
          </button>

          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideKeyboard" class="mr-2 h-4 w-4" />
            <span>Keyboard shortcuts</span>
            <hlm-dropdown-menu-shortcut>⌘K</hlm-dropdown-menu-shortcut>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideUsers" class="mr-2 h-4 w-4" />
            <span>Team</span>
          </button>

          <button hlmDropdownMenuItem [hlmDropdownMenuTrigger]="invite">
            <ng-icon hlm name="lucideUserPlus" class="mr-2 h-4 w-4" />
            <span>Invite Users</span>
            <hlm-dropdown-menu-item-sub-indicator />
          </button>

          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucidePlus" class="mr-2 h-4 w-4" />
            <span>New Team</span>
            <hlm-dropdown-menu-shortcut>⌘+T</hlm-dropdown-menu-shortcut>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideGithub" class="mr-2 h-4 w-4" />
            <span>GitHub</span>
          </button>

          <button hlmDropdownMenuItem>
            <ng-icon hlm name="lucideCircleHelp" class="mr-2 h-4 w-4" />
            <span>Support</span>
          </button>

          <button hlmDropdownMenuItem disabled>
            <ng-icon hlm name="lucideCode" class="mr-2 h-4 w-4" />
            <span>API</span>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <button hlmDropdownMenuItem class="text-red-600 dark:text-red-400">
          <ng-icon hlm name="lucideLogOut" class="mr-2 h-4 w-4" />
          <span>Log out</span>
          <hlm-dropdown-menu-shortcut>⇧⌘Q</hlm-dropdown-menu-shortcut>
        </button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #invite>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>
          <ng-icon hlm name="lucideMail" class="mr-2 h-4 w-4" />
          <span>Email</span>
        </button>

        <button hlmDropdownMenuItem>
          <ng-icon hlm name="lucideMessageSquare" class="mr-2 h-4 w-4" />
          <span>Message</span>
        </button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem>
          <ng-icon hlm name="lucideCirclePlus" class="mr-2 h-4 w-4" />
          <span>More...</span>
        </button>
      </hlm-dropdown-menu-sub>
    </ng-template>
  `,
})
export class DropdownMenuExampleDefault {}
