import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { BrnSheet } from '@spartan-ng/brain/sheet';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-sheet-example-close',
  imports: [HlmSheetImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-sheet #sheetRef side="right">
      <button hlmSheetTrigger hlmBtn variant="outline">Close Methods</button>
      <hlm-sheet-content *hlmSheetPortal="let ctx">
        <hlm-sheet-header>
          <h3 hlmSheetTitle>Closure Demonstration</h3>
          <p hlmSheetDescription>Explore different ways to programmatically dismiss this sheet.</p>
        </hlm-sheet-header>
        <div class="grid flex-1 auto-rows-min gap-8 px-4 py-10">
          <div class="flex flex-col gap-2">
            <span class="text-xs font-bold uppercase text-muted-foreground">Standard</span>
            <button hlmBtn hlmSheetClose variant="secondary">
              Direct Directive (hlmSheetClose)
            </button>
          </div>

          <div class="flex flex-col gap-2">
            <span class="text-xs font-bold uppercase text-muted-foreground"
              >Template Reference</span
            >
            <button
              hlmBtn
              (click)="sheetRef.close({})"
              variant="outline"
              class="border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              Reference via #sheetRef
            </button>
          </div>

          <div class="flex flex-col gap-2">
            <span class="text-xs font-bold uppercase text-muted-foreground">Component Logic</span>
            <button
              hlmBtn
              (click)="closeViaService()"
              variant="outline"
              class="border-purple-500 text-purple-600 hover:bg-purple-50"
            >
              Programmatic via viewChild
            </button>
          </div>
        </div>
      </hlm-sheet-content>
    </hlm-sheet>
  `,
})
export class SheetExampleClose {
  public readonly sheetReference = viewChild(BrnSheet);

  closeViaService() {
    this.sheetReference()?.close({});
  }
}
