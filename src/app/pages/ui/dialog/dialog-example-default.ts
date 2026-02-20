import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-dialog-example-default',
  standalone: true,
  imports: [HlmDialogImports, HlmLabel, HlmInput, HlmButton],
  template: `
    <hlm-dialog>
      <button id="edit-profile" hlmDialogTrigger hlmBtn variant="outline">Edit Profile</button>
      <hlm-dialog-content class="sm:max-w-[425px]" *hlmDialogPortal="let ctx">
        <hlm-dialog-header>
          <h3 hlmDialogTitle>Edit profile</h3>
          <p hlmDialogDescription>
            Make changes to your profile here. Click save when you're done.
          </p>
        </hlm-dialog-header>
        <div class="grid gap-4 py-4">
          <div class="grid grid-cols-4 items-center gap-4">
            <label
              hlmLabel
              for="name"
              class="text-right font-medium text-blue-600 dark:text-blue-400"
            >
              Name
            </label>
            <input hlmInput id="name" value="Pedro Duarte" class="col-span-3" />
          </div>
          <div class="grid grid-cols-4 items-center gap-4">
            <label
              hlmLabel
              for="username"
              class="text-right font-medium text-purple-600 dark:text-purple-400"
            >
              Username
            </label>
            <input hlmInput id="username" value="@peduarte" class="col-span-3" />
          </div>
        </div>
        <hlm-dialog-footer>
          <button hlmBtn variant="outline" hlmDialogClose>Cancel</button>
          <button hlmBtn type="submit" class="bg-blue-600 hover:bg-blue-700 text-white">
            Save changes
          </button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogExampleDefault {}
