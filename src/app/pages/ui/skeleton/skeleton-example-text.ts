import { Component } from '@angular/core';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

@Component({
  selector: 'app-skeleton-example-text',
  standalone: true,
  imports: [HlmSkeleton],
  template: `
    <div class="space-y-6 max-w-md">
      <div class="space-y-2">
        <h4 class="text-sm font-medium">Profile Loading</h4>
        <p class="text-xs text-muted-foreground mb-4">
          Skeletons are used to provide a visual cue that content is being loaded. This improves
          perceived performance by showing the user where content will appear.
        </p>
        <div class="flex items-center space-x-4">
          <hlm-skeleton class="size-10 rounded-full" />
          <div class="space-y-2">
            <hlm-skeleton class="h-3 w-[150px]" />
            <hlm-skeleton class="h-3 w-[100px]" />
          </div>
        </div>
      </div>

      <div class="space-y-2 pt-4 border-t border-border">
        <h4 class="text-sm font-medium">Article Preview</h4>
        <p class="text-xs text-muted-foreground mb-4">
          For more complex layouts like articles or blog posts, combine multiple skeleton elements
          to match the structure of the final content.
        </p>
        <div class="space-y-3">
          <hlm-skeleton class="h-4 w-full" />
          <hlm-skeleton class="h-4 w-5/6" />
          <hlm-skeleton class="h-4 w-4/6" />
        </div>
      </div>
    </div>
  `,
})
export class SkeletonExampleText {}
