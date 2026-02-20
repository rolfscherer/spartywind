import { Component } from '@angular/core';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideSettings, lucideLogOut } from '@ng-icons/lucide';

@Component({
  selector: 'app-avatar-example-dropdown',
  standalone: true,
  imports: [HlmAvatarImports, HlmButton, HlmDropdownMenuImports, NgIcon],
  providers: [provideIcons({ lucideUser, lucideSettings, lucideLogOut })],
  template: `
    <button
      [hlmDropdownMenuTrigger]="menu"
      hlmBtn
      variant="ghost"
      class="relative h-10 w-10 rounded-full"
    >
      <hlm-avatar size="default">
        <img src="https://github.com/shadcn.png" alt="@shadcn" hlmAvatarImage />
        <span hlmAvatarFallback>CN</span>
      </hlm-avatar>
    </button>

    <ng-template #menu>
      <div hlmDropdownMenu class="w-56">
        <div hlmDropdownMenuLabel>My Account</div>
        <div hlmDropdownMenuSeparator></div>
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideUser" hlm hlmMenuIcon />
          <span>Profile</span>
        </button>
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideSettings" hlm hlmMenuIcon />
          <span>Settings</span>
        </button>
        <div hlmDropdownMenuSeparator></div>
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideLogOut" hlm hlmMenuIcon />
          <span>Log out</span>
        </button>
      </div>
    </ng-template>
  `,
})
export class AvatarExampleDropdown {}
