import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-sheet-example-size',
  imports: [HlmSheetImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap gap-4">
      <hlm-sheet side="right">
        <button hlmSheetTrigger hlmBtn variant="outline">Default Width</button>
        <hlm-sheet-content *hlmSheetPortal="let ctx">
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Default Size</h3>
            <p hlmSheetDescription>Standard width (typically 384px/sm:448px).</p>
          </hlm-sheet-header>
          <div class="py-4 px-6 italic text-muted-foreground">
            This sheet uses the built-in responsive widths.
          </div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet side="right">
        <button hlmSheetTrigger hlmBtn variant="outline">Wide Sheet</button>
        <hlm-sheet-content
          *hlmSheetPortal="let ctx"
          class="w-[400px] sm:w-[640px] lg:w-[800px] sm:max-w-none"
        >
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Custom Wide Size</h3>
            <p hlmSheetDescription>Extended width for complex forms or data tables.</p>
          </hlm-sheet-header>
          <div
            class="py-4 px-6 bg-slate-50 dark:bg-slate-900 rounded-md m-4 border border-dashed h-40 flex items-center justify-center"
          >
            Space for rich content or multi-column layouts.
          </div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet side="bottom">
        <button hlmSheetTrigger hlmBtn variant="outline">Full Height (Bottom)</button>
        <hlm-sheet-content *hlmSheetPortal="let ctx" class="h-[90vh]">
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Immersive Height</h3>
            <p hlmSheetDescription>A bottom sheet that covers most of the screen.</p>
          </hlm-sheet-header>
          <div class="p-10 flex flex-col items-center justify-center h-full">
            <div class="w-20 h-1 bg-muted rounded-full mb-8"></div>
            <p class="text-xl font-semibold">Maximum Viewport Coverage</p>
          </div>
        </hlm-sheet-content>
      </hlm-sheet>
    </div>
  `,
})
export class SheetExampleSize {}
