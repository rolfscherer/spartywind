import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';

@Component({
  selector: 'app-popover-example-colors',
  imports: [HlmPopoverImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap gap-4">
      <!-- Blue / Info -->
      <hlm-popover sideOffset="5">
        <button hlmPopoverTrigger hlmBtn class="bg-blue-600 hover:bg-blue-700 text-white">
          System Info
        </button>
        <hlm-popover-content
          class="w-80 border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20"
          *hlmPopoverPortal="let ctx"
        >
          <div class="space-y-2 text-blue-900 dark:text-blue-100">
            <h4 class="font-bold">Server Status: Online</h4>
            <p class="text-sm italic">All systems are operational in the EU-West region.</p>
            <div
              class="p-2 bg-blue-100 dark:bg-blue-900/50 rounded text-xs font-mono border border-blue-200 dark:border-blue-800"
            >
              Uptime: 99.99% <br />
              Latency: 12ms
            </div>
          </div>
        </hlm-popover-content>
      </hlm-popover>

      <!-- Green / Success -->
      <hlm-popover sideOffset="5">
        <button hlmPopoverTrigger hlmBtn class="bg-green-600 hover:bg-green-700 text-white">
          Deployment
        </button>
        <hlm-popover-content
          class="w-80 border-green-200 dark:border-green-900 bg-green-50/50 dark:bg-green-950/20"
          *hlmPopoverPortal="let ctx"
        >
          <div class="space-y-2 text-green-900 dark:text-green-100">
            <h4 class="font-bold">Build Successful!</h4>
            <p class="text-sm">V2.4.0 has been pushed to production successfully.</p>
            <button
              hlmBtn
              variant="outline"
              size="sm"
              class="w-full border-green-300 hover:bg-green-100 dark:hover:bg-green-900/30"
            >
              View Deployment Logs
            </button>
          </div>
        </hlm-popover-content>
      </hlm-popover>

      <!-- Destructive / Danger -->
      <hlm-popover sideOffset="5">
        <button hlmPopoverTrigger hlmBtn variant="destructive">Critical Warning</button>
        <hlm-popover-content
          class="w-80 border-destructive/20 bg-destructive/5"
          *hlmPopoverPortal="let ctx"
        >
          <div class="space-y-3">
            <h4 class="font-bold text-destructive flex items-center gap-2">
              <span>⚠️</span> Access Restricted
            </h4>
            <p class="text-sm text-muted-foreground italic">
              You are attempting to modify system-level configurations. This action is irreversible.
            </p>
            <div class="flex gap-2 justify-end">
              <button hlmBtn variant="ghost" size="sm">Cancel</button>
              <button hlmBtn variant="destructive" size="sm">Acknowledge</button>
            </div>
          </div>
        </hlm-popover-content>
      </hlm-popover>
    </div>
  `,
})
export class PopoverExampleColors {}
