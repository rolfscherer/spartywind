import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-card-example-form',
  standalone: true,
  imports: [
    HlmCardImports,
    HlmButtonImports,
    HlmInputImports,
    HlmLabelImports,
    BrnSelectImports,
    HlmSelectImports,
  ],
  template: `
    <div hlmCard class="w-full max-w-lg">
      <div hlmCardHeader>
        <h3 hlmCardTitle>Shipping Address</h3>
        <p hlmCardDescription>Enter your shipping address below.</p>
      </div>
      <div hlmCardContent class="grid gap-4">
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <label hlmLabel for="first-name">First Name</label>
            <input hlmInput id="first-name" placeholder="John" />
          </div>
          <div class="space-y-2">
            <label hlmLabel for="last-name">Last Name</label>
            <input hlmInput id="last-name" placeholder="Doe" />
          </div>
        </div>
        <div class="space-y-2">
          <label hlmLabel for="address">Address</label>
          <input hlmInput id="address" placeholder="123 Main St" />
        </div>
        <div class="grid grid-cols-3 gap-4">
          <div class="space-y-2 col-span-2">
            <label hlmLabel for="city">City</label>
            <input hlmInput id="city" placeholder="Anytown" />
          </div>
          <div class="space-y-2">
            <label hlmLabel for="zip">ZIP Code</label>
            <input hlmInput id="zip" placeholder="12345" />
          </div>
        </div>
        <div class="space-y-2">
          <label hlmLabel for="country">Country</label>
          <brn-select class="w-full" id="country" placeholder="Select a country">
            <hlm-select-trigger>
              <hlm-select-value />
            </hlm-select-trigger>
            <hlm-select-content>
              <hlm-option value="us">United States</hlm-option>
              <hlm-option value="ca">Canada</hlm-option>
              <hlm-option value="mx">Mexico</hlm-option>
            </hlm-select-content>
          </brn-select>
        </div>
      </div>
      <div hlmCardFooter class="flex justify-end">
        <button hlmBtn>Save Address</button>
      </div>
    </div>
  `,
})
export class CardExampleForm {}
