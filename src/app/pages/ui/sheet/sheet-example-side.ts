import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-sheet-example-side',
  imports: [HlmSheetImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-2 gap-4 max-w-sm">
      <hlm-sheet>
        <button hlmSheetTrigger side="top" hlmBtn variant="outline">Top</button>
        <hlm-sheet-content *hlmSheetPortal="let ctx">
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Top Sheet</h3>
            <p hlmSheetDescription>This sheet appears from the top of the screen.</p>
          </hlm-sheet-header>
          <div class="p-6 text-sm">
            Top sheets are great for global search or quick navigation menus.
          </div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet>
        <button hlmSheetTrigger side="bottom" hlmBtn variant="outline">Bottom</button>
        <hlm-sheet-content *hlmSheetPortal="let ctx">
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Bottom Sheet</h3>
            <p hlmSheetDescription>This sheet appears from the bottom of the screen.</p>
          </hlm-sheet-header>
          <div class="p-6 text-sm">
            Bottom sheets are commonly used on mobile for selection menus.
          </div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet>
        <button hlmSheetTrigger side="left" hlmBtn variant="outline">Left</button>
        <hlm-sheet-content *hlmSheetPortal="let ctx">
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Left Sheet</h3>
            <p hlmSheetDescription>This sheet appears from the left side of the screen.</p>
          </hlm-sheet-header>
          <div class="p-6 text-sm">Left sheets are perfect for primary navigation sidebars.</div>
        </hlm-sheet-content>
      </hlm-sheet>

      <hlm-sheet>
        <button hlmSheetTrigger side="right" hlmBtn variant="outline">Right</button>
        <hlm-sheet-content *hlmSheetPortal="let ctx">
          <hlm-sheet-header>
            <h3 hlmSheetTitle>Right Sheet</h3>
            <p hlmSheetDescription>This sheet appears from the right side of the screen.</p>
          </hlm-sheet-header>
          <div class="p-6 text-sm">
            Right sheets (the default) are ideal for property editors and secondary details.
          </div>
        </hlm-sheet-content>
      </hlm-sheet>
    </div>
  `,
})
export class SheetExampleSide {}
