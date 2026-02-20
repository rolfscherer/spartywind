import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideInfo } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-input-group-example-tooltip',
  standalone: true,
  imports: [HlmInputGroupImports, HlmTooltip, HlmIcon, NgIcon],
  providers: [
    provideIcons({
      lucideInfo,
    }),
  ],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup class="border-blue-200">
      <input hlmInputGroupInput placeholder="Enter password" type="password" />
      <div hlmInputGroupAddon align="inline-end">
        <button
          hlmInputGroupButton
          [hlmTooltip]="'Password must be at least 8 characters'"
          variant="ghost"
          aria-label="Info"
          size="icon-xs"
          class="text-blue-600"
        >
          <ng-icon hlm name="lucideInfo" />
        </button>
      </div>
    </div>
    <div hlmInputGroup class="border-orange-200">
      <input hlmInputGroupInput placeholder="Your email address" />
      <div hlmInputGroupAddon align="inline-end">
        <button
          hlmInputGroupButton
          [hlmTooltip]="tooltip"
          variant="ghost"
          aria-label="Info"
          size="icon-xs"
          class="text-orange-600"
        >
          <ng-icon hlm name="lucideInfo" />
        </button>
        <ng-template #tooltip>
          <div class="p-1">
            <p class="font-bold border-b mb-1 pb-1">Email Privacy</p>
            <p class="text-xs">We'll use this to send you notifications and security alerts.</p>
          </div>
        </ng-template>
      </div>
    </div>
    <div hlmInputGroup class="border-purple-200">
      <input hlmInputGroupInput placeholder="Enter API key" />
      <div hlmInputGroupAddon>
        <button
          hlmInputGroupButton
          [hlmTooltip]="'Click for help with API keys'"
          hlmTooltipSide="left"
          variant="ghost"
          aria-label="Info"
          size="icon-xs"
          class="text-purple-600"
        >
          <ng-icon hlm name="lucideInfo" />
        </button>
      </div>
    </div>
  `,
})
export class InputGroupExampleTooltip {}
