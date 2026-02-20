import { Component } from '@angular/core';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';
import { HlmFieldImports } from '@spartan-ng/helm/field';

@Component({
  selector: 'app-field-example-checkbox',
  standalone: true,
  imports: [HlmFieldImports, HlmCheckbox],
  host: {
    class: 'block w-full max-w-md',
  },
  template: `
    <div hlmFieldGroup>
      <fieldset hlmFieldSet>
        <legend hlmFieldLegend class="text-blue-600 dark:text-blue-400 font-bold">
          Desktop Visibility
        </legend>
        <p hlmFieldDescription>Select the items you want to display on your desktop.</p>
        <div hlmFieldGroup class="gap-3 mt-4">
          <div hlmField orientation="horizontal">
            <hlm-checkbox id="field-hard-disks" />
            <label hlmFieldLabel for="field-hard-disks" class="font-normal cursor-pointer">
              Hard disks
            </label>
          </div>
          <div hlmField orientation="horizontal">
            <hlm-checkbox id="field-external-disks" />
            <label hlmFieldLabel for="field-external-disks" class="font-normal cursor-pointer">
              External disks
            </label>
          </div>
          <div hlmField orientation="horizontal">
            <hlm-checkbox id="field-connected-servers" />
            <label hlmFieldLabel for="field-connected-servers" class="font-normal cursor-pointer">
              Connected servers
            </label>
          </div>
        </div>
      </fieldset>

      <hlm-field-separator />

      <div hlmField orientation="horizontal" class="items-start">
        <hlm-checkbox id="field-sync-desktop" [checked]="true" />
        <div hlmFieldContent>
          <label
            hlmFieldLabel
            for="field-sync-desktop"
            class="text-purple-600 dark:text-purple-400"
          >
            Cloud Sync
          </label>
          <p hlmFieldDescription>
            Your desktop documents are automatically synced with your cloud storage for access
            across all your devices.
          </p>
        </div>
      </div>
    </div>
  `,
})
export class FieldExampleCheckbox {}
