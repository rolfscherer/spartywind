import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-sheet-example-colors',
  imports: [HlmSheetImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap gap-4">
      <hlm-sheet side="right">
        <button
          hlmSheetTrigger
          hlmBtn
          variant="outline"
          class="border-blue-500 text-blue-600 hover:bg-blue-50"
        >
          Professional Blue
        </button>
        <hlm-sheet-content *hlmSheetPortal="let ctx" class="border-l-blue-500 border-l-4">
          <hlm-sheet-header>
            <h3 hlmSheetTitle class="text-blue-700 dark:text-blue-400">System Analytics</h3>
            <p hlmSheetDescription>Detailed performance metrics and user engagement reports.</p>
          </hlm-sheet-header>
          <div class="p-6 space-y-4">
            <div
              class="h-24 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800 flex items-center justify-center"
            >
              <span class="text-blue-600 dark:text-blue-300 font-medium"
                >Analytics Chart Placeholder</span
              >
            </div>
            <p class="text-sm text-muted-foreground">
              This sheet is used for deep dives into data without losing context.
            </p>
          </div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet side="right">
        <button
          hlmSheetTrigger
          hlmBtn
          variant="outline"
          class="border-green-500 text-green-600 hover:bg-green-50"
        >
          Success Green
        </button>
        <hlm-sheet-content *hlmSheetPortal="let ctx" class="border-l-green-500 border-l-4">
          <hlm-sheet-header>
            <h3 hlmSheetTitle class="text-green-700 dark:text-green-400">Task Completed</h3>
            <p hlmSheetDescription>The deployment process finished successfully.</p>
          </hlm-sheet-header>
          <div class="p-6">
            <ul class="space-y-2">
              <li class="flex items-center text-sm">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Assets Minified
              </li>
              <li class="flex items-center text-sm">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Tests Passed (482/482)
              </li>
              <li class="flex items-center text-sm">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Bundle Uploaded
              </li>
            </ul>
          </div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet side="right">
        <button
          hlmSheetTrigger
          hlmBtn
          variant="outline"
          class="border-destructive text-destructive hover:bg-red-50"
        >
          Critical Warning
        </button>
        <hlm-sheet-content *hlmSheetPortal="let ctx" class="border-l-destructive border-l-4">
          <hlm-sheet-header>
            <h3 hlmSheetTitle class="text-destructive">System Alert</h3>
            <p hlmSheetDescription>Immediate action required for server nodes.</p>
          </hlm-sheet-header>
          <div class="p-6 bg-red-50 dark:bg-red-950/20 rounded-md m-4">
            <p class="text-red-700 dark:text-red-300 text-sm font-semibold italic">
              "Memory usage exceeded 95% on primary cluster."
            </p>
          </div>
          <hlm-sheet-footer>
            <button hlmBtn variant="destructive" class="w-full">Restart Services</button>
          </hlm-sheet-footer>
        </hlm-sheet-content>
      </hlm-sheet>
    </div>
  `,
})
export class SheetExampleColors {}
