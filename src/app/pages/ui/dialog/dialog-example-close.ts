import { Component, viewChild } from '@angular/core';
import { BrnDialog } from '@spartan-ng/brain/dialog';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';

@Component({
  selector: 'app-dialog-example-close',
  standalone: true,
  imports: [HlmDialogImports, HlmButton],
  template: `
    <hlm-dialog #dialogRef>
      <button hlmDialogTrigger hlmBtn class="bg-indigo-600 hover:bg-indigo-700 text-white">
        Open Dialog Control
      </button>
      <hlm-dialog-content class="sm:max-w-[425px]" *hlmDialogPortal="let ctx">
        <hlm-dialog-header>
          <h3 hlmDialogTitle>Closing Methods</h3>
          <p hlmDialogDescription>
            Explore different ways to programmatically close the spartan/ui dialog.
          </p>
        </hlm-dialog-header>
        <div class="grid gap-6 py-6">
          <div class="flex items-center justify-between gap-4 p-3 border rounded-md bg-muted/20">
            <span class="text-xs font-semibold uppercase text-muted-foreground px-1">
              Directive
            </span>
            <button hlmBtn size="sm" hlmDialogClose variant="secondary">Close Now</button>
          </div>

          <div class="flex items-center justify-between gap-4 p-3 border rounded-md bg-muted/20">
            <span class="text-xs font-semibold uppercase text-muted-foreground px-1">
              Template Ref
            </span>
            <button hlmBtn size="sm" variant="outline" (click)="dialogRef.close({})">
              Close Ref
            </button>
          </div>

          <div class="flex items-center justify-between gap-4 p-3 border rounded-md bg-muted/20">
            <span class="text-xs font-semibold uppercase text-muted-foreground px-1">
              ViewChild
            </span>
            <button hlmBtn size="sm" variant="ghost" (click)="closeViaViewChild()">
              Close View
            </button>
          </div>
        </div>
        <hlm-dialog-footer>
          <p class="text-[10px] text-muted-foreground italic">
            All methods emit the 'closed' event and clean up correctly.
          </p>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogExampleClose {
  public readonly dialogComponent = viewChild(BrnDialog);

  closeViaViewChild() {
    this.dialogComponent()?.close({});
  }
}
