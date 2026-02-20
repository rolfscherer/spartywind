import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { NgScrollbarModule } from 'ngx-scrollbar';

@Component({
  selector: 'app-scroll-area-example-themed',
  imports: [HlmScrollAreaImports, NgScrollbarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Professional Blue -->
      <div class="space-y-2">
        <h4 class="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-tight">
          System Logs (Blue)
        </h4>
        <ng-scrollbar
          hlm
          class="h-48 w-full rounded-lg border-blue-200 bg-blue-50/20 dark:border-blue-900/50 dark:bg-blue-950/20"
          appearance="compact"
        >
          <div class="p-4 font-mono text-xs">
            @for (log of logs; track log) {
              <div class="py-1 border-b border-blue-100 dark:border-blue-900 last:border-0">
                <span class="text-blue-500">[INFO]</span> {{ log }}
              </div>
            }
          </div>
        </ng-scrollbar>
      </div>

      <!-- Success Green -->
      <div class="space-y-2">
        <h4 class="text-sm font-bold text-green-600 dark:text-green-400 uppercase tracking-tight">
          Recent Activity (Green)
        </h4>
        <ng-scrollbar
          hlm
          class="h-48 w-full rounded-lg border-green-200 bg-green-50/20 dark:border-green-900/50 dark:bg-green-950/20"
          appearance="compact"
        >
          <div class="p-4 text-sm">
            @for (activity of activities; track activity) {
              <div class="flex items-center gap-2 py-2">
                <div class="size-2 rounded-full bg-green-500"></div>
                <span class="text-muted-foreground">{{ activity }}</span>
              </div>
            }
          </div>
        </ng-scrollbar>
      </div>
    </div>
  `,
})
export class ScrollAreaExampleThemed {
  public logs = Array.from({ length: 20 }).map(
    () => `Task executed successfully. ID: ${Math.random().toString(36).substring(7)}`,
  );
  public activities = Array.from({ length: 15 }).map(
    (_, i) => `User ${i + 1} updated their profile settings.`,
  );
}
