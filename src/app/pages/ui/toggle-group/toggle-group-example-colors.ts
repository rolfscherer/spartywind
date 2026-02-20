import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBold, lucideItalic, lucideUnderline } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';

@Component({
  selector: 'app-toggle-group-colors',
  standalone: true,
  imports: [HlmToggleGroupImports, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideBold, lucideItalic, lucideUnderline })],
  template: `
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium text-green-600 dark:text-green-400">Success Theme</span>
        <hlm-toggle-group type="multiple" variant="outline" spacing="2">
          <button
            hlmToggleGroupItem
            value="bold"
            class="data-[state=on]:border-green-500 data-[state=on]:bg-green-50 data-[state=on]:text-green-700 dark:data-[state=on]:bg-green-950 dark:data-[state=on]:text-green-300"
          >
            <ng-icon hlm name="lucideBold" />
          </button>
          <button
            hlmToggleGroupItem
            value="italic"
            class="data-[state=on]:border-green-500 data-[state=on]:bg-green-50 data-[state=on]:text-green-700 dark:data-[state=on]:bg-green-950 dark:data-[state=on]:text-green-300"
          >
            <ng-icon hlm name="lucideItalic" />
          </button>
        </hlm-toggle-group>
      </div>

      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium text-red-600 dark:text-red-400">Destructive Theme</span>
        <hlm-toggle-group type="single" variant="outline" spacing="2">
          <button
            hlmToggleGroupItem
            value="bold"
            class="data-[state=on]:border-destructive data-[state=on]:bg-destructive/10 data-[state=on]:text-destructive"
          >
            <ng-icon hlm name="lucideBold" />
          </button>
          <button
            hlmToggleGroupItem
            value="underline"
            class="data-[state=on]:border-destructive data-[state=on]:bg-destructive/10 data-[state=on]:text-destructive"
          >
            <ng-icon hlm name="lucideUnderline" />
          </button>
        </hlm-toggle-group>
      </div>

      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium text-blue-600 dark:text-blue-400">Info Theme</span>
        <hlm-toggle-group type="multiple" variant="outline" spacing="2">
          <button
            hlmToggleGroupItem
            value="italic"
            class="data-[state=on]:border-blue-500 data-[state=on]:bg-blue-50 data-[state=on]:text-blue-700 dark:data-[state=on]:bg-blue-950 dark:data-[state=on]:text-blue-300"
          >
            <ng-icon hlm name="lucideItalic" />
          </button>
          <button
            hlmToggleGroupItem
            value="underline"
            class="data-[state=on]:border-blue-500 data-[state=on]:bg-blue-50 data-[state=on]:text-blue-700 dark:data-[state=on]:bg-blue-950 dark:data-[state=on]:text-blue-300"
          >
            <ng-icon hlm name="lucideUnderline" />
          </button>
        </hlm-toggle-group>
      </div>
    </div>
  `,
})
export class ToggleGroupColorsComponent {}
