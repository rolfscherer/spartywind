import { Component } from '@angular/core';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideMinus } from '@ng-icons/lucide';

@Component({
  selector: 'app-accordion-example-custom-icons',
  standalone: true,
  imports: [HlmAccordionImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucidePlus, lucideMinus })],
  template: `
    <hlm-accordion class="w-full max-w-lg">
      <hlm-accordion-item>
        <h3 class="contents">
          <button hlmAccordionTrigger>
            <span>Using Plus/Minus Icons</span>
            <div class="relative ml-2 size-4">
              <ng-icon
                name="lucidePlus"
                class="absolute transition-all duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:scale-0"
              />
              <ng-icon
                name="lucideMinus"
                class="absolute rotate-90 scale-0 transition-all duration-300 group-data-[state=open]:rotate-0 group-data-[state=open]:scale-100"
              />
            </div>
          </button>
        </h3>
        <hlm-accordion-content>
          You can replace the default chevron with any icon from your preferred icon library. This
          example uses a combination of Plus and Minus icons with custom transitions.
        </hlm-accordion-content>
      </hlm-accordion-item>
    </hlm-accordion>
  `,
})
export class AccordionExampleCustomIcons {}
