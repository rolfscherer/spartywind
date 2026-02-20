import { Component } from '@angular/core';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';

@Component({
  selector: 'app-accordion-example-default',
  standalone: true,
  imports: [HlmAccordionImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideChevronDown })],
  template: `
    <hlm-accordion>
      <hlm-accordion-item value="item-1">
        <h3 class="contents">
          <button hlmAccordionTrigger>
            Product Information
            <ng-icon hlmAccIcon name="lucideChevronDown" />
          </button>
        </h3>
        <hlm-accordion-content>
          <p>
            Our flagship product combines cutting-edge technology with sleek design. Manufactured
            from high-quality materials, it offers unparalleled performance and reliability.
          </p>
          <p class="mt-2 text-muted-foreground">
            The intuitive user interface is optimized for both beginners and experts.
          </p>
        </hlm-accordion-content>
      </hlm-accordion-item>

      <hlm-accordion-item value="item-2">
        <h3 class="contents">
          <button hlmAccordionTrigger>
            Shipping Details
            <ng-icon hlmAccIcon name="lucideChevronDown" />
          </button>
        </h3>
        <hlm-accordion-content>
          <p>
            We offer worldwide shipping via trusted courier partners. Standard delivery typically
            takes 3-5 business days.
          </p>
          <ul class="list-disc ml-4 mt-2 space-y-1">
            <li>Free shipping on orders over $50</li>
            <li>Real-time shipment tracking</li>
            <li>Insured shipping</li>
          </ul>
        </hlm-accordion-content>
      </hlm-accordion-item>

      <hlm-accordion-item value="item-3">
        <h3 class="contents">
          <button hlmAccordionTrigger>
            Return Policy
            <ng-icon hlmAccIcon name="lucideChevronDown" />
          </button>
        </h3>
        <hlm-accordion-content>
          We stand behind our products with a comprehensive 30-day return guarantee. If you are not
          completely satisfied, you can return the item in its original condition.
        </hlm-accordion-content>
      </hlm-accordion-item>
    </hlm-accordion>
  `,
})
export class AccordionExampleDefault {}
