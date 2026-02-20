import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmAlertDialogImports } from '@spartan-ng/helm/alert-dialog';
import { BrnAlertDialogContent } from '@spartan-ng/brain/alert-dialog';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-alert-dialog-example-input',
  standalone: true,
  imports: [
    FormsModule,
    HlmAlertDialogImports,
    BrnAlertDialogContent,
    HlmButtonImports,
    HlmInput,
    HlmLabel,
  ],
  template: `
    <hlm-alert-dialog>
      <button id="input-trigger" hlmAlertDialogTrigger hlmBtn variant="secondary">
        Change Username
      </button>
      <hlm-alert-dialog-content *brnAlertDialogContent="let ctx">
        <hlm-alert-dialog-header>
          <h3 hlmAlertDialogTitle>Change Username</h3>
          <p hlmAlertDialogDescription>Please enter your new username below.</p>
        </hlm-alert-dialog-header>

        <div class="py-4">
          <label hlmLabel for="username" class="mb-2 block">New Username</label>
          <input
            hlmInput
            id="username"
            [ngModel]="_username()"
            (ngModelChange)="_username.set($event)"
            placeholder="spartan_user"
            class="w-full"
          />
        </div>

        <hlm-alert-dialog-footer>
          <button hlmAlertDialogCancel (click)="ctx.close()">Cancel</button>
          <button hlmAlertDialogAction (click)="save(ctx)">Save Changes</button>
        </hlm-alert-dialog-footer>
      </hlm-alert-dialog-content>
    </hlm-alert-dialog>
  `,
})
export class AlertDialogExampleInput {
  protected readonly _username = signal('');

  save(ctx: { close: () => void }) {
    console.log('New Username:', this._username());
    ctx.close();
  }
}
