import { Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-accordion-example-multiple',
  standalone: true,
  imports: [HlmButtonImports, HlmAccordionImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideChevronDown })],
  template: `
    <div class="flex flex-col space-y-4">
      <hlm-accordion type="multiple" class="w-full">
        <hlm-accordion-item [isOpened]="true">
          <h3 class="contents">
            <button hlmAccordionTrigger>
              What is spartan/ui?
              <ng-icon name="lucideChevronDown" hlm hlmAccIcon />
            </button>
          </h3>
          <hlm-accordion-content>
            spartan/ui is a collection of accessible and customizable UI components for Angular,
            built on top of Tailwind CSS and Radix UI (via brain directives).
          </hlm-accordion-content>
        </hlm-accordion-item>

        <hlm-accordion-item>
          <h3 class="contents">
            <button hlmAccordionTrigger>
              Does it support multiple mode?
              <ng-icon name="lucideChevronDown" hlm hlmAccIcon />
            </button>
          </h3>
          <hlm-accordion-content>
            Yes! By setting <code>type="multiple"</code>, you can allow multiple items to be opened
            at the same time. The default mode is <code>single</code>.
          </hlm-accordion-content>
        </hlm-accordion-item>

        <hlm-accordion-item (openedChange)="_thirdOpened.set($event)" [isOpened]="_thirdOpened()">
          <h3 class="contents">
            <button hlmAccordionTrigger>
              Programmatic Control
              <ng-icon name="lucideChevronDown" hlm hlmAccIcon />
            </button>
          </h3>
          <hlm-accordion-content>
            You can control the state of each item via the <code>isOpened</code> input and the
            <code>openedChange</code> output. Click the button below to toggle this item.
          </hlm-accordion-content>
        </hlm-accordion-item>
      </hlm-accordion>

      <button hlmBtn variant="outline" class="w-fit" (click)="toggleThird()">
        {{ _thirdOpened() ? 'Close' : 'Open' }} the third item
      </button>
    </div>
  `,
})
export class AccordionExampleMultiple {
  protected readonly _thirdOpened = signal(false);

  toggleThird() {
    this._thirdOpened.set(!this._thirdOpened());
  }
}
