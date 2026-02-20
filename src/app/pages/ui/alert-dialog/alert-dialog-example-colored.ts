import { Component } from '@angular/core';
import { HlmAlertDialogImports } from '@spartan-ng/helm/alert-dialog';
import { BrnAlertDialogContent } from '@spartan-ng/brain/alert-dialog';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-alert-dialog-example-colored',
  standalone: true,
  imports: [HlmAlertDialogImports, BrnAlertDialogContent, HlmButtonImports],
  template: `
    <div class="flex flex-wrap gap-4">
      <!-- Error (Destructive) -->
      <hlm-alert-dialog>
        <button id="error-trigger" hlmAlertDialogTrigger hlmBtn variant="destructive">
          Delete Account (Error)
        </button>
        <hlm-alert-dialog-content *brnAlertDialogContent="let ctx">
          <hlm-alert-dialog-header>
            <h3 hlmAlertDialogTitle class="text-destructive">Delete Account</h3>
            <p hlmAlertDialogDescription>
              You are about to delete your account. This action is irreversible.
            </p>
          </hlm-alert-dialog-header>
          <hlm-alert-dialog-footer>
            <button hlmAlertDialogCancel (click)="ctx.close()">Cancel</button>
            <button hlmAlertDialogAction variant="destructive" (click)="ctx.close()">
              Delete Account
            </button>
          </hlm-alert-dialog-footer>
        </hlm-alert-dialog-content>
      </hlm-alert-dialog>

      <!-- Warning (Custom Color) -->
      <hlm-alert-dialog>
        <button
          id="warning-trigger"
          hlmAlertDialogTrigger
          hlmBtn
          class="bg-orange-500 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700"
        >
          Reset Settings (Warning)
        </button>
        <hlm-alert-dialog-content *brnAlertDialogContent="let ctx">
          <hlm-alert-dialog-header>
            <h3 hlmAlertDialogTitle class="text-orange-600 dark:text-orange-500">Reset Settings</h3>
            <p hlmAlertDialogDescription>
              This will reset your configuration to default values. Your saved data will remain
              intact.
            </p>
          </hlm-alert-dialog-header>
          <hlm-alert-dialog-footer>
            <button hlmAlertDialogCancel (click)="ctx.close()">Cancel</button>
            <button
              hlmAlertDialogAction
              class="bg-orange-500 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700"
              (click)="ctx.close()"
            >
              Reset
            </button>
          </hlm-alert-dialog-footer>
        </hlm-alert-dialog-content>
      </hlm-alert-dialog>
    </div>
  `,
})
export class AlertDialogExampleColored {}
