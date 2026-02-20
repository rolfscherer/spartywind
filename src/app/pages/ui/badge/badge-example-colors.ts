import { Component } from '@angular/core';
import { HlmBadge } from '@spartan-ng/helm/badge';

@Component({
  selector: 'app-badge-example-colors',
  standalone: true,
  imports: [HlmBadge],
  template: `
    <div class="flex flex-wrap gap-2 justify-center">
      <span
        hlmBadge
        class="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800"
        >Blue</span
      >
      <span
        hlmBadge
        class="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800"
        >Green</span
      >
      <span
        hlmBadge
        class="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800"
        >Amber</span
      >
      <span
        hlmBadge
        class="bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800"
        >Purple</span
      >
      <span
        hlmBadge
        class="bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 border-rose-200 dark:border-rose-800"
        >Rose</span
      >
    </div>
  `,
})
export class BadgeExampleColors {}
