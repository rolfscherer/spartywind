import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-colors',
  imports: [HlmProgressImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-8 w-full max-w-sm">
      <!-- Success Green -->
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-bold text-green-600 dark:text-green-400">
          <span>Deployment Status</span>
          <span>Success</span>
        </div>
        <hlm-progress [value]="100" class="h-2">
          <hlm-progress-indicator class="bg-green-500" />
        </hlm-progress>
      </div>

      <!-- Warning Yellow -->
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-bold text-amber-600 dark:text-amber-400">
          <span>Storage Capacity</span>
          <span>85%</span>
        </div>
        <hlm-progress [value]="85" class="h-2 bg-amber-100 dark:bg-amber-900/20">
          <hlm-progress-indicator class="bg-amber-500" />
        </hlm-progress>
      </div>

      <!-- Critical Red -->
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-bold text-destructive">
          <span>CPU Usage</span>
          <span>98%</span>
        </div>
        <hlm-progress [value]="98" class="h-2 bg-destructive/10">
          <hlm-progress-indicator class="bg-destructive" />
        </hlm-progress>
      </div>

      <!-- Professional Blue -->
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
          <span>Database Migration</span>
          <span>42%</span>
        </div>
        <hlm-progress [value]="42" class="h-2">
          <hlm-progress-indicator class="bg-blue-600" />
        </hlm-progress>
      </div>
    </div>
  `,
})
export class ProgressExampleColors {}
