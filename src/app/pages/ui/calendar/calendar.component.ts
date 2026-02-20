import { Component, inject } from '@angular/core';
import { injectBrnCalendarI18n } from '@spartan-ng/brain/calendar';
import { HlmButton } from '@spartan-ng/helm/button';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { CalendarExampleDefault } from './calendar-example-default';
import { CalendarExampleMultiple } from './calendar-example-multiple';
import { CalendarExampleRange } from './calendar-example-range';
import { CalendarExampleDropdown } from './calendar-example-dropdown';

import calendarDefaultSnippet from './calendar-example-default.ts?raw' with {
  loader: 'text',
};
import calendarMultipleSnippet from './calendar-example-multiple.ts?raw' with {
  loader: 'text',
};
import calendarRangeSnippet from './calendar-example-range.ts?raw' with {
  loader: 'text',
};
import calendarDropdownSnippet from './calendar-example-dropdown.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    HlmButton,
    CalendarExampleDefault,
    CalendarExampleMultiple,
    CalendarExampleRange,
    CalendarExampleDropdown,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold mb-2 dark:text-white">Calendar</h2>
            <p class="text-gray-600 dark:text-gray-400">
              A date field component that allows users to enter and edit date.
            </p>
          </div>
          <div class="flex gap-2">
            <button hlmBtn variant="outline" size="sm" (click)="switchToEnglish()">English</button>
            <button hlmBtn variant="outline" size="sm" (click)="switchToGerman()">German</button>
            <button hlmBtn variant="outline" size="sm" (click)="switchToFrench()">French</button>
          </div>
        </div>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard calendar component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-calendar-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="calendar-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Multiple Selection -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Multiple Selection</h3>
        <p class="text-sm text-muted-foreground">
          Select multiple dates. Use <code>minSelection</code> and <code>maxSelection</code> to
          limit selection.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-calendar-example-multiple />
          </div>
          <app-code secondTab [code]="multipleSnippet" fileName="calendar-example-multiple.ts" />
        </app-tabs>
      </section>

      <!-- Range Selection -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Range Selection</h3>
        <p class="text-sm text-muted-foreground">
          Select a range of dates using <code>startDate</code> and <code>endDate</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-calendar-example-range />
          </div>
          <app-code secondTab [code]="rangeSnippet" fileName="calendar-example-range.ts" />
        </app-tabs>
      </section>

      <!-- Caption Layout -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Month and Year Selector</h3>
        <p class="text-sm text-muted-foreground">
          Customize the header with dropdowns for quick month and year navigation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-calendar-example-dropdown />
          </div>
          <app-code secondTab [code]="dropdownSnippet" fileName="calendar-example-dropdown.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui calendar'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Skeleton
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>

      <!-- Internationalization -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Internationalization</h3>
        <p class="text-sm text-muted-foreground">
          The calendar supports i18n via <code>BrnCalendarI18nService</code>.
        </p>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Global Configuration
          </h4>
          <p class="text-sm">Use <code>provideBrnCalendarI18n</code> in your app bootstrap:</p>
          <app-code [code]="i18nGlobalSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Runtime Configuration
          </h4>
          <p class="text-sm">Dynamically switch language using the <code>use()</code> method:</p>
          <app-code [code]="i18nRuntimeSnippet" language="ts" />
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            Core functionality and state management for the calendar.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs / Outputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnCalendar</td>
                  <td class="py-3 font-mono">[brnCalendar]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>date: Date</code></li>
                      <li><code>min: Date</code></li>
                      <li><code>max: Date</code></li>
                      <li><code>captionLayout: 'dropdown' | 'label' | ...</code></li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">Styling and UI components for the calendar.</p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCalendar</td>
                  <td class="py-3 font-mono">hlm-calendar</td>
                  <td class="py-3">The default styled calendar component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCalendarMulti</td>
                  <td class="py-3 font-mono">hlm-calendar-multi</td>
                  <td class="py-3">Calendar for multiple date selection.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCalendarRange</td>
                  <td class="py-3 font-mono">hlm-calendar-range</td>
                  <td class="py-3">Calendar for date range selection.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CalendarComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Calendar Component – UI Components',
      description:
        'A date field component that allows users to enter and edit date. Learn how to use single, multiple, and range selection modes.',
    });
  }
  private readonly _i18n = injectBrnCalendarI18n();

  protected readonly defaultSnippet = calendarDefaultSnippet;
  protected readonly multipleSnippet = calendarMultipleSnippet;
  protected readonly rangeSnippet = calendarRangeSnippet;
  protected readonly dropdownSnippet = calendarDropdownSnippet;

  protected readonly importsSnippet = `
import { HlmCalendarImports } from '@spartan-ng/helm/calendar';
`;

  protected readonly skeletonSnippet = `
<hlm-calendar [(date)]="date" />
`;

  protected readonly i18nGlobalSnippet = `
provideBrnCalendarI18n({
  formatWeekdayName: (i) => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][i],
  formatHeader: (m, y) => new Date(y, m).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }),
  labelPrevious: () => 'Vorheriger Monat',
  labelNext: () => 'Nächster Monat',
  labelWeekday: (i) => ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][i],
  firstDayOfWeek: () => 1,
})
`;

  protected readonly i18nRuntimeSnippet = `
private readonly _i18n = injectBrnCalendarI18n();

switchToFrench() {
  this._i18n.use({
    labelNext: () => 'Mois suivant',
    labelPrevious: () => 'Mois précédent',
    // ... other methods
  });
}
`;

  switchToEnglish() {
    this._i18n.use({
      labelNext: () => 'Next Month',
      labelPrevious: () => 'Previous Month',
      firstDayOfWeek: () => 0,
      formatYear: (y) => y.toString(),
      formatMonth: (m) => new Date(2000, m).toLocaleDateString('en-US', { month: 'long' }),
      formatWeekdayName: (i) =>
        new Date(2000, 0, i + 2).toLocaleDateString('en-US', { weekday: 'short' }),
      formatHeader: (m, y) =>
        new Date(y, m).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      labelWeekday: (i) =>
        new Date(2000, 0, i + 2).toLocaleDateString('en-US', { weekday: 'long' }),
      months: () =>
        Array.from({ length: 12 }, (_, i) =>
          new Date(2000, i).toLocaleDateString('en-US', { month: 'long' }),
        ) as [
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
        ],
      years: (min, max) => {
        const start = min ?? 1900;
        const end = max ?? 2100;
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
      },
    });
  }

  switchToGerman() {
    this._i18n.use({
      formatWeekdayName: (i) => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][i],
      formatHeader: (m, y) =>
        new Date(y, m).toLocaleDateString('de-DE', {
          month: 'long',
          year: 'numeric',
        }),
      labelPrevious: () => 'Vorheriger Monat',
      labelNext: () => 'Nächster Monat',
      labelWeekday: (i) =>
        ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][i],
      firstDayOfWeek: () => 1,
      formatYear: (y) => y.toString(),
      formatMonth: (m) => new Date(2000, m).toLocaleDateString('de-DE', { month: 'long' }),
      months: () =>
        Array.from({ length: 12 }, (_, i) =>
          new Date(2000, i).toLocaleDateString('de-DE', { month: 'long' }),
        ) as [
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
        ],
      years: (min, max) => {
        const start = min ?? 1900;
        const end = max ?? 2100;
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
      },
    });
  }

  switchToFrench() {
    this._i18n.use({
      labelNext: () => 'Mois suivant',
      labelPrevious: () => 'Mois précédent',
      firstDayOfWeek: () => 1,
      formatYear: (y) => y.toString(),
      formatMonth: (m) => new Date(2000, m).toLocaleDateString('fr-FR', { month: 'long' }),
      formatWeekdayName: (i) =>
        new Date(2000, 0, i + 3).toLocaleDateString('fr-FR', { weekday: 'short' }),
      formatHeader: (m, y) =>
        new Date(y, m).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
      labelWeekday: (i) =>
        new Date(2000, 0, i + 3).toLocaleDateString('fr-FR', { weekday: 'long' }),
      months: () =>
        Array.from({ length: 12 }, (_, i) =>
          new Date(2000, i).toLocaleDateString('fr-FR', { month: 'long' }),
        ) as [
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
        ],
      years: (min, max) => {
        const start = min ?? 1900;
        const end = max ?? 2100;
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
      },
    });
  }
}
