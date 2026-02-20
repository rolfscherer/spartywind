import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-indeterminate',
  imports: [HlmProgressImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-4 w-full max-w-sm p-4 rounded-lg border bg-card shadow-sm">
      <div class="flex items-center gap-2">
        <div class="size-2 rounded-full bg-blue-500 animate-pulse"></div>
        <span class="text-sm font-semibold uppercase tracking-wider">Syncing Data</span>
      </div>
      <hlm-progress>
        <hlm-progress-indicator class="bg-blue-600 dark:bg-blue-400" />
      </hlm-progress>
      <p class="text-[10px] text-muted-foreground italic">
        Connecting to the global cluster. This might take a few moments...
      </p>
    </div>
  `,
})
export class ProgressExampleIndeterminate {}
