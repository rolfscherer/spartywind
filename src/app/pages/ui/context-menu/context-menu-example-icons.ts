import { Component } from '@angular/core';
import { HlmContextMenuImports } from '@spartan-ng/helm/context-menu';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCopy,
  lucideDownload,
  lucideEdit,
  lucideShare,
  lucideTrash,
  lucideUserPlus,
  lucideMail,
  lucideMessageSquare,
} from '@ng-icons/lucide';

@Component({
  selector: 'app-context-menu-example-icons',
  standalone: true,
  imports: [HlmContextMenuImports, HlmDropdownMenuImports, HlmIconImports, NgIcon],
  providers: [
    provideIcons({
      lucideCopy,
      lucideDownload,
      lucideEdit,
      lucideShare,
      lucideTrash,
      lucideUserPlus,
      lucideMail,
      lucideMessageSquare,
    }),
  ],
  template: `
    <div
      [hlmContextMenuTrigger]="menu"
      align="start"
      side="right"
      class="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm"
    >
      Right click file
    </div>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-64">
        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem inset>
            <ng-icon name="lucideEdit" hlmMenuIcon />
            Edit
            <hlm-dropdown-menu-shortcut>⌘E</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem inset>
            <ng-icon name="lucideCopy" hlmMenuIcon />
            Copy
            <hlm-dropdown-menu-shortcut>⌘C</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem inset>
            <ng-icon name="lucideDownload" hlmMenuIcon />
            Download
            <hlm-dropdown-menu-shortcut>⌘D</hlm-dropdown-menu-shortcut>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem inset [hlmDropdownMenuTrigger]="shareMenu">
            <ng-icon name="lucideShare" hlmMenuIcon />
            Share
            <hlm-dropdown-menu-item-sub-indicator />
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <button
          hlmDropdownMenuItem
          inset
          class="text-destructive focus:bg-destructive/10 focus:text-destructive"
        >
          <ng-icon name="lucideTrash" hlmMenuIcon />
          Delete
          <hlm-dropdown-menu-shortcut>⌘⌫</hlm-dropdown-menu-shortcut>
        </button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #shareMenu>
      <hlm-dropdown-menu-sub class="w-48">
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideMail" hlmMenuIcon />
          Email
        </button>
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideMessageSquare" hlmMenuIcon />
          Message
        </button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideUserPlus" hlmMenuIcon />
          Invite person
        </button>
      </hlm-dropdown-menu-sub>
    </ng-template>
  `,
})
export class ContextMenuExampleIcons {}
