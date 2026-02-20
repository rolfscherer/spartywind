import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ProgressExampleDefault } from './progress-example-default';
import { ProgressExampleIndeterminate } from './progress-example-indeterminate';
import { ProgressExampleColors } from './progress-example-colors';
import { ProgressExampleLabels } from './progress-example-labels';

@Component({
  selector: 'app-progress',
  imports: [
    Tabs,
    Code,
    CodePreview,
    ProgressExampleDefault,
    ProgressExampleIndeterminate,
    ProgressExampleColors,
    ProgressExampleLabels,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Progress</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Displays an indicator showing the completion progress of a task, typically displayed as a
          progress bar.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Progress component provides a visual representation of a task's status. It can be used
          for determinate tasks (where the completion percentage is known) or indeterminate tasks
          (where the duration is unknown).
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the progress component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui progress" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui progress" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="progress-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default (Determinate)</h3>
        <p class="text-sm text-muted-foreground">
          A standard progress bar that updates its value over time.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-progress-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="progress-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Indeterminate -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Indeterminate</h3>
        <p class="text-sm text-muted-foreground">
          Used for processes where the exact progress cannot be determined.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-progress-example-indeterminate />
          </div>
          <app-code
            secondTab
            [code]="indeterminateSnippet"
            fileName="progress-example-indeterminate.ts"
          />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Semantic Colors</h3>
        <p class="text-sm text-muted-foreground">
          Apply semantic colors to reflect the state of the task (Success, Warning, Error).
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-progress-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="progress-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Labels -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">With Labels</h3>
        <p class="text-sm text-muted-foreground">
          Integrate labels and percentage indicators for better user guidance.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-progress-example-labels />
          </div>
          <app-code secondTab [code]="labelsSnippet" fileName="progress-example-labels.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            Progress is composed of a container and an indicator directive.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive / Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmProgress</td>
                  <td class="py-3 font-mono">hlm-progress</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The root container for the progress bar.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmProgressIndicator</td>
                  <td class="py-3 font-mono">hlm-progress-indicator</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    The moving part that represents the progress.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ProgressComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Progress Component – UI Components',
      description:
        'Displays an indicator showing the completion progress of a task. Explore determinate and indeterminate states, custom colors, and labels.',
    });
  }
  protected readonly usageSnippet = `
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  imports: [HlmProgressImports],
  template: \`
    <hlm-progress [value]="33">
       <hlm-progress-indicator />
    </hlm-progress>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-default',
  imports: [HlmProgressImports],
  template: \`
    <div class="flex flex-col gap-4 w-full max-w-sm">
      <div class="flex justify-between text-sm font-medium">
        <span>System Setup</span>
        <span class="text-blue-600 dark:text-blue-400 font-mono">{{ value() }}%</span>
      </div>
      <hlm-progress [value]="value()">
        <hlm-progress-indicator />
      </hlm-progress>
    </div>
  \`,
})
export class ProgressExampleDefault implements OnInit, OnDestroy {
  public readonly value = signal(15);
  private _intervalId?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this._intervalId = setInterval(() => {
      this.value.update((v) => (v >= 100 ? 0 : v + 5));
    }, 1000);
  }

  ngOnDestroy() {
    if (this._intervalId) clearInterval(this._intervalId);
  }
}
  `;

  protected readonly indeterminateSnippet = `
import { Component } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-indeterminate',
  imports: [HlmProgressImports],
  template: \`
    <hlm-progress>
      <hlm-progress-indicator class="bg-blue-600 dark:bg-blue-400" />
    </hlm-progress>
  \`,
})
export class ProgressExampleIndeterminate {}
  `;

  protected readonly colorsSnippet = `
import { Component } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-colors',
  imports: [HlmProgressImports],
  template: \`
    <div class="flex flex-col gap-8 w-full max-w-sm">
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-bold text-green-600">
          <span>Deployment Status</span>
          <span>Success</span>
        </div>
        <hlm-progress [value]="100" class="h-2">
          <hlm-progress-indicator class="bg-green-500" />
        </hlm-progress>
      </div>

      <div class="space-y-2">
        <div class="flex justify-between text-xs font-bold text-destructive">
          <span>CPU Usage</span>
          <span>98%</span>
        </div>
        <hlm-progress [value]="98" class="h-2 bg-destructive/10">
          <hlm-progress-indicator class="bg-destructive" />
        </hlm-progress>
      </div>
    </div>
  \`,
})
export class ProgressExampleColors {}
  `;

  protected readonly labelsSnippet = `
import { Component } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-labels',
  imports: [HlmProgressImports],
  template: \`
    <div class="flex flex-col gap-6 w-full max-w-md bg-muted/20 p-6 rounded-xl border">
      <div class="grid gap-2">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium leading-none">Development</span>
          <span class="text-xs font-mono text-blue-600 dark:text-blue-400">72%</span>
        </div>
        <hlm-progress [value]="72" class="h-2">
          <hlm-progress-indicator class="bg-blue-600" />
        </hlm-progress>
      </div>
    </div>
  \`,
})
export class ProgressExampleLabels {}
  `;
}
