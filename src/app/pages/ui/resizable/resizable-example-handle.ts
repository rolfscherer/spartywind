import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  selector: 'app-resizable-example-handle',
  imports: [HlmResizableImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="p-4 border rounded-lg bg-blue-50/10 dark:bg-blue-900/10">
        <h4
          class="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-tighter mb-4"
        >
          Visible Handles (withHandle)
        </h4>
        <hlm-resizable-group class="min-h-[150px] w-full max-w-lg rounded-xl border shadow-sm">
          <hlm-resizable-panel [defaultSize]="30">
            <div class="flex h-full items-center justify-center p-6 bg-muted/20">
              <span class="font-medium">Sidebar</span>
            </div>
          </hlm-resizable-panel>
          <hlm-resizable-handle withHandle />
          <hlm-resizable-panel [defaultSize]="70">
            <div class="flex h-full items-center justify-center p-6">
              <span class="font-medium text-muted-foreground italic">Content Area</span>
            </div>
          </hlm-resizable-panel>
        </hlm-resizable-group>
      </div>

      <div class="p-4 border rounded-lg bg-green-50/10 dark:bg-green-900/10">
        <h4
          class="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-tighter mb-4"
        >
          Hidden Handles (Standard)
        </h4>
        <hlm-resizable-group class="min-h-[150px] w-full max-w-lg rounded-xl border shadow-sm">
          <hlm-resizable-panel [defaultSize]="50">
            <div class="flex h-full items-center justify-center p-6 bg-muted/20">
              <span class="font-medium">Panel Left</span>
            </div>
          </hlm-resizable-panel>
          <hlm-resizable-handle />
          <hlm-resizable-panel [defaultSize]="50">
            <div class="flex h-full items-center justify-center p-6">
              <span class="font-medium">Panel Right</span>
            </div>
          </hlm-resizable-panel>
        </hlm-resizable-group>
        <p class="mt-3 text-[10px] text-muted-foreground text-center italic">
          Tip: Standard handles are invisible but still interactive.
        </p>
      </div>
    </div>
  `,
})
export class ResizableExampleHandle {}
