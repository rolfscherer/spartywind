import { Component } from '@angular/core';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';

@Component({
  selector: 'app-field-example-radio',
  standalone: true,
  imports: [HlmFieldImports, HlmRadioGroupImports],
  host: {
    class: 'block w-full max-w-md',
  },
  template: `
    <fieldset hlmFieldSet>
      <legend hlmFieldLegend class="text-indigo-600 dark:text-indigo-400 font-bold mb-2">
        Subscription Plan
      </legend>
      <p hlmFieldDescription>Choose the billing cycle that fits your needs.</p>
      <hlm-radio-group value="monthly" class="mt-4">
        <div hlmField orientation="horizontal">
          <hlm-radio value="monthly" id="plan-monthly">
            <hlm-radio-indicator indicator />
          </hlm-radio>
          <label hlmFieldLabel for="plan-monthly" class="font-normal cursor-pointer">
            Monthly <span class="text-muted-foreground ml-2">($9.99/mo)</span>
          </label>
        </div>
        <div hlmField orientation="horizontal">
          <hlm-radio value="yearly" id="plan-yearly">
            <hlm-radio-indicator indicator />
          </hlm-radio>
          <label hlmFieldLabel for="plan-yearly" class="font-normal cursor-pointer">
            Yearly <span class="text-green-600 dark:text-green-400 font-medium ml-2">Save 20%</span>
          </label>
        </div>
        <div hlmField orientation="horizontal">
          <hlm-radio value="lifetime" id="plan-lifetime">
            <hlm-radio-indicator indicator />
          </hlm-radio>
          <label hlmFieldLabel for="plan-lifetime" class="font-normal cursor-pointer">
            Lifetime
            <span class="text-indigo-600 dark:text-indigo-400 font-medium ml-2">Best Value</span>
          </label>
        </div>
      </hlm-radio-group>
    </fieldset>
  `,
})
export class FieldExampleRadio {}
