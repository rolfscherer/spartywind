import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLoader } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-input-group-example-spinner',
  standalone: true,
  imports: [HlmInputGroupImports, HlmIcon, HlmSpinner, NgIcon],
  providers: [provideIcons({ lucideLoader })],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup data-disabled="true" class="opacity-80">
      <input hlmInputGroupInput placeholder="Searching records..." disabled />
      <div hlmInputGroupAddon align="inline-end">
        <hlm-spinner size="sm" class="text-blue-600" />
      </div>
    </div>

    <div hlmInputGroup data-disabled="true" class="border-amber-200">
      <input hlmInputGroupInput placeholder="Processing payment..." disabled />
      <div hlmInputGroupAddon>
        <hlm-spinner size="sm" class="text-amber-600" />
      </div>
    </div>

    <div hlmInputGroup data-disabled="true">
      <input hlmInputGroupInput placeholder="Saving changes..." disabled />
      <div hlmInputGroupAddon align="inline-end">
        <span hlmInputGroupText class="text-xs font-medium text-muted-foreground mr-2"
          >Syncing...</span
        >
        <hlm-spinner size="xs" />
      </div>
    </div>

    <div hlmInputGroup data-disabled="true" class="border-green-200">
      <input hlmInputGroupInput placeholder="Refreshing data..." disabled />

      <div hlmInputGroupAddon>
        <ng-icon hlm name="lucideLoader" class="motion-safe:animate-spin text-green-600" />
      </div>

      <div hlmInputGroupAddon align="inline-end">
        <span hlmInputGroupText class="text-xs text-green-700 dark:text-green-400 font-mono"
          >LIVE_UPDATE</span
        >
      </div>
    </div>
  `,
})
export class InputGroupExampleSpinner {}
