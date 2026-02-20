import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  selector: 'app-resizable-example-default',
  imports: [HlmResizableImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-resizable-group
      class="h-[300px] w-full max-w-2xl rounded-xl border border-border bg-card shadow-sm"
    >
      <hlm-resizable-panel [defaultSize]="25">
        <div class="flex h-full items-center justify-center p-6 bg-blue-50/10 dark:bg-blue-900/10">
          <span class="font-bold text-blue-600 dark:text-blue-400">Sidebar</span>
        </div>
      </hlm-resizable-panel>
      <hlm-resizable-handle />
      <hlm-resizable-panel [defaultSize]="75">
        <hlm-resizable-group direction="vertical">
          <hlm-resizable-panel [defaultSize]="30">
            <div
              class="flex h-full items-center justify-center p-6 bg-green-50/10 dark:bg-green-900/10"
            >
              <span class="font-semibold text-green-600 dark:text-green-400 text-lg">Header</span>
            </div>
          </hlm-resizable-panel>
          <hlm-resizable-handle />
          <hlm-resizable-panel [defaultSize]="70">
            <div class="flex h-full items-center justify-center p-6 bg-muted/20">
              <div class="text-center space-y-2">
                <p class="font-medium text-muted-foreground italic">Main Editor View</p>
                <p class="text-xs text-muted-foreground/60">Drag handles to resize workspaces</p>
              </div>
            </div>
          </hlm-resizable-panel>
        </hlm-resizable-group>
      </hlm-resizable-panel>
    </hlm-resizable-group>
  `,
})
export class ResizableExampleDefault {}
