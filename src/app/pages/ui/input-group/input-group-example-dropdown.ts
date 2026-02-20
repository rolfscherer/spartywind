import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideEllipsis } from '@ng-icons/lucide';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';

@Component({
  selector: 'app-input-group-example-dropdown',
  standalone: true,
  imports: [HlmInputGroupImports, HlmIcon, HlmDropdownMenuImports, NgIcon],
  providers: [
    provideIcons({
      lucideEllipsis,
      lucideChevronDown,
    }),
  ],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup>
      <input hlmInputGroupInput placeholder="Enter file name" />

      <div hlmInputGroupAddon align="inline-end">
        <button
          hlmInputGroupButton
          variant="ghost"
          aria-label="More"
          size="icon-xs"
          [hlmDropdownMenuTrigger]="fileMenu"
          align="end"
        >
          <ng-icon hlm name="lucideEllipsis" />
        </button>
      </div>
    </div>
    <div hlmInputGroup class="[--radius:1rem] border-orange-200 focus-within:border-orange-500">
      <input hlmInputGroupInput placeholder="Search records..." />

      <div hlmInputGroupAddon align="inline-end">
        <button
          hlmInputGroupButton
          variant="ghost"
          class="!pr-1.5 text-xs text-orange-600 dark:text-orange-400 font-medium"
          [hlmDropdownMenuTrigger]="searchMenu"
          align="end"
        >
          Filter by
          <ng-icon hlm name="lucideChevronDown" class="ml-1" />
        </button>
      </div>
    </div>

    <ng-template #fileMenu>
      <hlm-dropdown-menu class="w-48">
        <button hlmDropdownMenuItem>Settings</button>
        <button hlmDropdownMenuItem>Copy path</button>
        <button hlmDropdownMenuItem>Open location</button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #searchMenu>
      <hlm-dropdown-menu class="w-56 [--radius:0.95rem]">
        <button hlmDropdownMenuItem>Documentation</button>
        <button hlmDropdownMenuItem>Blog Posts</button>
        <button hlmDropdownMenuItem>Changelog</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class InputGroupExampleDropdown {}
