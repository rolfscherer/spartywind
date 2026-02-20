import { Component } from '@angular/core';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmCardImports } from '@spartan-ng/helm/card';

@Component({
  selector: 'app-checkbox-example-cards',
  standalone: true,
  imports: [HlmCheckboxImports, HlmLabel, HlmCardImports],
  template: `
    <div class="grid gap-6 md:grid-cols-2">
      <!-- Standard Card -->
      <section hlmCard>
        <div hlmCardHeader>
          <h3 hlmCardTitle>Notifications</h3>
          <p hlmCardDescription>Manage your alert preferences.</p>
        </div>
        <div hlmCardContent class="grid gap-4">
          <div class="flex items-start space-x-4">
            <hlm-checkbox id="emails" [checked]="true" />
            <div class="grid gap-1.5 leading-none">
              <label hlmLabel for="emails" class="pl-1">Email Notifications</label>
              <p class="text-sm text-muted-foreground">Receive daily updates via email.</p>
            </div>
          </div>
          <div class="flex items-start space-x-4">
            <hlm-checkbox id="sms" />
            <div class="grid gap-1.5 leading-none">
              <label hlmLabel for="sms" class="pl-1">SMS Alerts</label>
              <p class="text-sm text-muted-foreground">
                Get instant text messages for critical events.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Colored Card -->
      <section hlmCard>
        <div hlmCardHeader>
          <h3 hlmCardTitle>Favorite Colors</h3>
          <p hlmCardDescription>Custom styled checkboxes.</p>
        </div>
        <div hlmCardContent class="grid gap-4">
          <div class="flex items-center space-x-3">
            <hlm-checkbox
              id="cb-red"
              class="data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500"
            />
            <label hlmLabel for="cb-red" class="pl-1">Red Theme</label>
          </div>
          <div class="flex items-center space-x-3">
            <hlm-checkbox
              id="cb-green"
              class="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
            />
            <label hlmLabel for="cb-green" class="pl-1">Green Theme</label>
          </div>
          <div class="flex items-center space-x-3">
            <hlm-checkbox
              id="cb-blue"
              class="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
            />
            <label hlmLabel for="cb-blue" class="pl-1">Blue Theme</label>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CheckboxExampleCards {}
