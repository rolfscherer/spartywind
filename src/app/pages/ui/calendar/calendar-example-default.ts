import { Component } from '@angular/core';
import { HlmCalendarImports } from '@spartan-ng/helm/calendar';

@Component({
  selector: 'app-calendar-example-default',
  standalone: true,
  imports: [HlmCalendarImports],
  template: ` <hlm-calendar [(date)]="selectedDate" [min]="minDate" [max]="maxDate" /> `,
})
export class CalendarExampleDefault {
  /** The selected date */
  public selectedDate = new Date();
  /** The minimum date */
  public minDate = new Date(2023, 0, 1);
  /** The maximum date */
  public maxDate = new Date(2030, 11, 31);
}
