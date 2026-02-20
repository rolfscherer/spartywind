import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-labels',
  imports: [HlmProgressImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-6 w-full max-w-md bg-muted/20 p-6 rounded-xl border">
      <h4 class="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">
        Project Velocity
      </h4>

      <!-- Design Label -->
      <div class="grid gap-2">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium leading-none">Design Phase</span>
          <span class="text-xs text-muted-foreground">Complete</span>
        </div>
        <hlm-progress [value]="100" class="h-2">
          <hlm-progress-indicator class="bg-primary" />
        </hlm-progress>
      </div>

      <!-- Development Label -->
      <div class="grid gap-2">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium leading-none">Development</span>
          <span class="text-xs font-mono text-blue-600 dark:text-blue-400">72%</span>
        </div>
        <hlm-progress [value]="72" class="h-2">
          <hlm-progress-indicator class="bg-blue-600" />
        </hlm-progress>
      </div>

      <!-- Testing Label -->
      <div class="grid gap-2">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium leading-none">QA & Testing</span>
          <span class="text-xs text-muted-foreground animate-pulse">In Progress...</span>
        </div>
        <hlm-progress [value]="35" class="h-2">
          <hlm-progress-indicator class="bg-amber-500" />
        </hlm-progress>
      </div>
    </div>
  `,
})
export class ProgressExampleLabels {}
