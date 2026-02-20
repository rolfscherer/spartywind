import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  selector: 'app-resizable-example-vertical',
  imports: [HlmResizableImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-4">
      <div
        class="text-sm font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wider"
      >
        Vertical Stack Layout
      </div>
      <hlm-resizable-group
        direction="vertical"
        class="min-h-[300px] w-full max-w-md rounded-lg border border-purple-200 dark:border-purple-900/50 bg-card overflow-hidden"
      >
        <hlm-resizable-panel [defaultSize]="25" [minSize]="20">
          <div
            class="flex h-full items-center justify-center p-6 bg-purple-50/20 dark:bg-purple-950/20"
          >
            <span class="font-semibold text-purple-700 dark:text-purple-300">Navigation</span>
          </div>
        </hlm-resizable-panel>
        <hlm-resizable-handle />
        <hlm-resizable-panel [defaultSize]="50">
          <div class="flex h-full items-center justify-center p-6 bg-muted/10">
            <span class="font-semibold">Main Workspace</span>
          </div>
        </hlm-resizable-panel>
        <hlm-resizable-handle />
        <hlm-resizable-panel [defaultSize]="25">
          <div class="flex h-full items-center justify-center p-6 bg-muted/30">
            <span class="text-sm text-muted-foreground italic">Logs & Console</span>
          </div>
        </hlm-resizable-panel>
      </hlm-resizable-group>
    </div>
  `,
})
export class ResizableExampleVertical {}
