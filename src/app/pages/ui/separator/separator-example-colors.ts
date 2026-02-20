import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmSeparator } from '@spartan-ng/helm/separator';

@Component({
  selector: 'app-separator-example-colors',
  imports: [HlmSeparator],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-8 w-full max-w-lg">
      <!-- Blue Theme -->
      <div class="space-y-4">
        <div class="flex items-center justify-between text-blue-600 dark:text-blue-400 font-bold">
          <span>System Analysis</span>
          <span
            class="text-xs uppercase tracking-widest bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded"
            >Core</span
          >
        </div>
        <hlm-separator class="bg-blue-500/50" />
        <p class="text-sm text-muted-foreground italic">
          Deep scanning of available resources and background processes.
        </p>
      </div>

      <!-- Success Theme -->
      <div class="space-y-4">
        <div class="flex items-center justify-between text-green-600 dark:text-green-400 font-bold">
          <span>Deployment Ready</span>
          <span
            class="text-xs uppercase tracking-widest bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded"
            >Stable</span
          >
        </div>
        <hlm-separator class="bg-green-500/50 h-[2px]" />
        <p class="text-sm text-muted-foreground italic">
          All pipelines passed. Production environment is synchronized.
        </p>
      </div>

      <!-- Destructive Theme -->
      <div class="space-y-4 p-4 border border-destructive/20 bg-destructive/5 rounded-lg">
        <div
          class="flex items-center justify-between text-destructive font-bold uppercase tracking-tighter"
        >
          <span>Danger Zone Area</span>
        </div>
        <hlm-separator class="bg-destructive/50" />
        <div class="flex h-5 items-center space-x-4 text-xs font-mono text-destructive/80">
          <div>Wipe Data</div>
          <hlm-separator orientation="vertical" class="bg-destructive/30" />
          <div>Reset Keys</div>
          <hlm-separator orientation="vertical" class="bg-destructive/30" />
          <div>Purge Logs</div>
        </div>
      </div>
    </div>
  `,
})
export class SeparatorExampleColors {}
