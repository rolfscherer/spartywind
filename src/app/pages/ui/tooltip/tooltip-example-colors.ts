import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-tooltip-colors',
  standalone: true,
  imports: [HlmButton, HlmTooltipImports],
  template: `
    <div class="flex flex-wrap items-center gap-4 py-8">
      <!-- Success/Green -->
      <button
        hlmBtn
        variant="outline"
        [hlmTooltip]="'Operation successful!'"
        class="border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30"
      >
        Success Tooltip
      </button>

      <!-- Warning/Yellow -->
      <button
        hlmBtn
        variant="outline"
        [hlmTooltip]="'Warning: Low disk space!'"
        class="border-yellow-500 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-950/30"
      >
        Warning Tooltip
      </button>

      <!-- Info/Blue -->
      <button
        hlmBtn
        variant="outline"
        [hlmTooltip]="'New updates are available!'"
        class="border-blue-500 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30"
      >
        Info Tooltip
      </button>

      <!-- Destructive/Red -->
      <button
        hlmBtn
        variant="outline"
        [hlmTooltip]="'Error: Connection failed!'"
        class="border-destructive text-destructive hover:bg-destructive/10"
      >
        Error Tooltip
      </button>
    </div>
  `,
})
export class TooltipColorsComponent {}
