import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideHeart, lucideStar, lucideZap, lucideBell } from '@ng-icons/lucide';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-colors',
  standalone: true,
  imports: [HlmToggle, NgIcon],
  providers: [provideIcons({ lucideHeart, lucideStar, lucideZap, lucideBell })],
  template: `
    <div class="flex flex-wrap gap-4">
      <!-- Success/Green Heart -->
      <button
        hlmToggle
        variant="outline"
        aria-label="Toggle favorite"
        class="data-[state=on]:border-green-500 data-[state=on]:bg-green-50 data-[state=on]:text-green-600 dark:data-[state=on]:bg-green-950/30"
      >
        <ng-icon name="lucideHeart" class="mr-2 h-4 w-4 data-[state=on]:fill-green-500" />
        Favorite
      </button>

      <!-- Warning/Yellow Star -->
      <button
        hlmToggle
        variant="outline"
        aria-label="Toggle star"
        class="data-[state=on]:border-yellow-500 data-[state=on]:bg-yellow-50 data-[state=on]:text-yellow-600 dark:data-[state=on]:bg-yellow-950/30"
      >
        <ng-icon name="lucideStar" class="mr-2 h-4 w-4 data-[state=on]:fill-yellow-500" />
        Star
      </button>

      <!-- Info/Blue Zap -->
      <button
        hlmToggle
        variant="outline"
        aria-label="Toggle energy"
        class="data-[state=on]:border-blue-500 data-[state=on]:bg-blue-50 data-[state=on]:text-blue-600 dark:data-[state=on]:bg-blue-950/30"
      >
        <ng-icon name="lucideZap" class="mr-2 h-4 w-4 data-[state=on]:fill-blue-500" />
        Energy
      </button>

      <!-- Destructive/Red Bell -->
      <button
        hlmToggle
        variant="outline"
        aria-label="Toggle notifications"
        class="data-[state=on]:border-destructive data-[state=on]:bg-destructive/10 data-[state=on]:text-destructive"
      >
        <ng-icon name="lucideBell" class="mr-2 h-4 w-4 data-[state=on]:fill-destructive" />
        Alerts
      </button>
    </div>
  `,
})
export class ToggleExampleColors {}
