import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmCalendar } from '@spartan-ng/helm/calendar';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-calendar-example-dropdown',
  standalone: true,
  imports: [HlmCalendar, BrnSelectImports, HlmSelectImports, FormsModule],
  host: {
    class: 'flex flex-col gap-4',
  },
  template: `
    <hlm-calendar [captionLayout]="_captionLayout()" />
    <brn-select
      class="inline-block w-[200px]"
      placeholder="Select layout"
      [(ngModel)]="_captionLayout"
    >
      <hlm-select-trigger class="w-full">
        <hlm-select-value />
      </hlm-select-trigger>
      <hlm-select-content>
        <hlm-option value="dropdown">Month and Year</hlm-option>
        <hlm-option value="dropdown-months">Only Month</hlm-option>
        <hlm-option value="dropdown-years">Only Year</hlm-option>
        <hlm-option value="label">Label (Default)</hlm-option>
      </hlm-select-content>
    </brn-select>
  `,
})
export class CalendarExampleDropdown {
  protected readonly _captionLayout = model<
    'dropdown' | 'label' | 'dropdown-months' | 'dropdown-years'
  >('dropdown');
}
