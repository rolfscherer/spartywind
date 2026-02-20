import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch, lucideInfo, lucideArrowUp, lucideCheck, lucidePlus } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmTooltip } from '@spartan-ng/helm/tooltip';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-input-group-example-default',
  imports: [HlmInputGroupImports, NgIcon, HlmTooltip, HlmIcon],
  providers: [provideIcons({ lucideSearch, lucideInfo, lucideArrowUp, lucideCheck, lucidePlus })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid w-full max-w-sm gap-6">
      <!-- Search Example -->
      <div hlmInputGroup>
        <input hlmInputGroupInput placeholder="Search records..." />
        <div hlmInputGroupAddon>
          <ng-icon hlm name="lucideSearch" class="text-muted-foreground" />
        </div>
        <div
          hlmInputGroupAddon
          align="inline-end"
          class="text-xs font-medium text-blue-600 dark:text-blue-400"
        >
          12 results
        </div>
      </div>

      <!-- URL Example with Tooltip -->
      <div hlmInputGroup>
        <input hlmInputGroupInput placeholder="example.com" class="!pl-1" />
        <div hlmInputGroupAddon>
          <span hlmInputGroupText class="text-muted-foreground font-mono">https://</span>
        </div>
        <div hlmInputGroupAddon align="inline-end">
          <button
            hlmInputGroupButton
            class="rounded-full hover:text-blue-600"
            size="icon-xs"
            [hlmTooltip]="'Verified secure connection'"
          >
            <ng-icon hlm name="lucideInfo" />
          </button>
        </div>
      </div>

      <!-- Verified User Example -->
      <div hlmInputGroup>
        <input hlmInputGroupInput placeholder="@username" />
        <div hlmInputGroupAddon align="inline-end">
          <div
            class="bg-green-500 text-white flex size-4 items-center justify-center rounded-full shadow-sm"
          >
            <ng-icon hlm name="lucideCheck" size="xs" />
          </div>
        </div>
      </div>
    </div>
  `,
})
export class InputGroupExampleDefault {}
