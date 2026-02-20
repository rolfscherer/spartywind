import { ChangeDetectionStrategy, Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideUser, lucideMail, lucideSave, lucideX } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-sheet-example-default',
  imports: [HlmSheetImports, HlmButton, HlmInput, HlmLabel, NgIcon],
  providers: [provideIcons({ lucideUser, lucideMail, lucideSave, lucideX })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-sheet side="right">
      <button id="edit-profile" hlmSheetTrigger hlmBtn variant="outline">
        <ng-icon name="lucideUser" class="mr-2 h-4 w-4" />
        Edit Profile
      </button>
      <hlm-sheet-content *hlmSheetPortal="let ctx">
        <hlm-sheet-header>
          <h3 hlmSheetTitle>Edit Profile</h3>
          <p hlmSheetDescription>Make changes to your profile here. Click save when you're done.</p>
        </hlm-sheet-header>
        <div class="grid flex-1 auto-rows-min gap-6 px-4 py-6">
          <div class="grid gap-3">
            <label hlmLabel for="sheet-name">Name</label>
            <input hlmInput id="sheet-name" value="Pedro Duarte" placeholder="Enter your name" />
          </div>
          <div class="grid gap-3">
            <label hlmLabel for="sheet-username">Username</label>
            <div class="relative">
              <ng-icon
                name="lucideMail"
                class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4"
              />
              <input
                hlmInput
                id="sheet-username"
                value="@peduarte"
                class="pl-9"
                placeholder="Enter your username"
              />
            </div>
          </div>
        </div>
        <hlm-sheet-footer>
          <button hlmBtn type="submit" class="w-full sm:w-auto">
            <ng-icon name="lucideSave" class="mr-2 h-4 w-4" />
            Save Changes
          </button>
          <button hlmSheetClose hlmBtn variant="ghost" class="w-full sm:w-auto">Cancel</button>
        </hlm-sheet-footer>
      </hlm-sheet-content>
    </hlm-sheet>
  `,
})
export class SheetExampleDefault {}
