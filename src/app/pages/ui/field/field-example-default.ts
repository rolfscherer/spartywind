import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrnSelect, BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmSelectImports } from '@spartan-ng/helm/select';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

@Component({
  selector: 'app-field-example-default',
  imports: [
    HlmCheckbox,
    HlmTextarea,
    HlmButton,
    HlmInput,
    HlmFieldImports,
    BrnSelectImports,
    HlmSelectImports,
    ReactiveFormsModule,
    BrnSelect,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full max-w-md',
  },
  template: `
    <form class="w-full">
      <div hlmFieldGroup>
        <fieldset hlmFieldSet>
          <legend hlmFieldLegend class="text-blue-600 dark:text-blue-400 font-bold">
            Payment Details
          </legend>
          <p hlmFieldDescription>Securely enter your credit card information.</p>

          <div hlmFieldGroup class="mt-4">
            <div hlmField class="w-full">
              <label hlmFieldLabel for="cc-name">Name on Card</label>
              <input hlmInput placeholder="e.g. Jane Smith" id="cc-name" class="w-full" />
            </div>

            <div hlmField class="w-full">
              <label hlmFieldLabel for="cc-number">Card Number</label>
              <input hlmInput placeholder="0000 0000 0000 0000" id="cc-number" class="w-full" />
              <p hlmFieldDescription>The 16-digit number on the front of your card.</p>
            </div>

            <div class="grid grid-cols-3 gap-4 w-full">
              <div hlmField class="w-full">
                <label hlmFieldLabel for="cc-month--trigger">Month</label>
                <hlm-select id="cc-month" placeholder="MM" class="w-full">
                  <hlm-select-trigger class="w-full">
                    <hlm-select-value />
                  </hlm-select-trigger>
                  <hlm-select-content>
                    @for (m of months; track m) {
                      <hlm-option [value]="m">{{ m }}</hlm-option>
                    }
                  </hlm-select-content>
                </hlm-select>
              </div>
              <div hlmField class="w-full">
                <label hlmFieldLabel for="cc-year--trigger">Year</label>
                <hlm-select id="cc-year" placeholder="YYYY" class="w-full">
                  <hlm-select-trigger class="w-full">
                    <hlm-select-value />
                  </hlm-select-trigger>
                  <hlm-select-content>
                    @for (y of years; track y) {
                      <hlm-option [value]="y">{{ y }}</hlm-option>
                    }
                  </hlm-select-content>
                </hlm-select>
              </div>
              <div hlmField class="w-full">
                <label hlmFieldLabel for="cc-cvv">CVV</label>
                <input hlmInput placeholder="123" id="cc-cvv" class="w-full" />
              </div>
            </div>
          </div>
        </fieldset>

        <hlm-field-separator />

        <fieldset hlmFieldSet>
          <legend hlmFieldLegend class="text-purple-600 dark:text-purple-400 font-bold">
            Billing
          </legend>
          <div hlmField orientation="horizontal" class="mt-2">
            <hlm-checkbox id="billing-same" [checked]="true" />
            <label hlmFieldLabel for="billing-same">Billing address same as shipping</label>
          </div>
        </fieldset>

        <div hlmField class="mt-4 w-full">
          <label hlmFieldLabel for="order-notes">Order Notes</label>
          <textarea
            hlmTextarea
            class="resize-none h-24 w-full"
            placeholder="Special instructions..."
            id="order-notes"
          ></textarea>
        </div>

        <div class="flex gap-3 pt-4">
          <button hlmBtn class="bg-blue-600 hover:bg-blue-700">Complete Purchase</button>
          <button hlmBtn variant="outline">Save for Later</button>
        </div>
      </div>
    </form>
  `,
})
export class FieldExampleDefault {
  protected readonly months = Array.from({ length: 12 }, (_, i) =>
    (i + 1).toString().padStart(2, '0'),
  );
  protected readonly years = Array.from({ length: 6 }, (_, i) => (2024 + i).toString());
}
