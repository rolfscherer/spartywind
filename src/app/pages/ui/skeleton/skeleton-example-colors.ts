import { Component } from '@angular/core';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

@Component({
  selector: 'app-skeleton-example-colors',
  standalone: true,
  imports: [HlmSkeleton],
  template: `
    <div class="space-y-4">
      <div class="flex items-center space-x-4">
        <hlm-skeleton class="size-12 rounded-full bg-blue-200 dark:bg-blue-800" />
        <div class="space-y-2">
          <hlm-skeleton class="h-4 w-[250px] bg-blue-100 dark:bg-blue-900" />
          <hlm-skeleton class="h-4 w-[200px] bg-blue-50 dark:bg-blue-950" />
        </div>
      </div>

      <div class="flex items-center space-x-4">
        <hlm-skeleton class="size-12 rounded-full bg-green-200 dark:bg-green-800" />
        <div class="space-y-2">
          <hlm-skeleton class="h-4 w-[250px] bg-green-100 dark:bg-green-900" />
          <hlm-skeleton class="h-4 w-[200px] bg-green-50 dark:bg-green-950" />
        </div>
      </div>

      <div class="flex items-center space-x-4">
        <hlm-skeleton class="size-12 rounded-full bg-orange-200 dark:bg-orange-800" />
        <div class="space-y-2">
          <hlm-skeleton class="h-4 w-[250px] bg-orange-100 dark:bg-orange-900" />
          <hlm-skeleton class="h-4 w-[200px] bg-orange-50 dark:bg-orange-950" />
        </div>
      </div>
    </div>
  `,
})
export class SkeletonExampleColors {}
