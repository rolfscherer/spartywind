import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCreditCard } from '@ng-icons/lucide';
import { remixAppleFill, remixPaypalFill } from '@ng-icons/remixicon';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';
import { hlm } from '@spartan-ng/helm/utils';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-radio-group-example-card',
  standalone: true,
  imports: [FormsModule, HlmRadioGroupImports, NgIcon, HlmIcon, HlmLabel],
  providers: [provideIcons({ lucideCreditCard, remixPaypalFill, remixAppleFill })],
  template: `
    <hlm-radio-group class="grid grid-cols-3 gap-4" [(ngModel)]="payment">
      <div [class]="cardClass">
        <hlm-radio value="card" id="payment-card">
          <ng-icon hlm name="lucideCreditCard" />
        </hlm-radio>
        <label hlmLabel for="payment-card" class="mt-3"> Card </label>
      </div>
      <div [class]="cardClass">
        <hlm-radio value="paypal" id="payment-paypal">
          <ng-icon hlm name="remixPaypalFill" />
        </hlm-radio>
        <label hlmLabel for="payment-paypal" class="mt-3"> PayPal </label>
      </div>
      <div [class]="cardClass">
        <hlm-radio value="apple" id="payment-apple">
          <ng-icon hlm name="remixAppleFill" />
        </hlm-radio>
        <label hlmLabel for="payment-apple" class="mt-3"> Apple </label>
      </div>
    </hlm-radio-group>
  `,
})
export class RadioGroupExampleCard {
  public payment = 'card';

  public readonly cardClass = hlm(
    'relative block space-x-0',
    // base card styles
    'border-border flex flex-col items-center justify-center rounded-lg border-2 px-4 py-8',
    // hover and background styles
    'bg-background hover:bg-accent/10 cursor-pointer transition-colors',
    // target the checked state properly
    '[&:has([data-checked=true])]:border-primary [&:has([data-checked=true])]:border-2',
  );
}
