import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ResizableExampleDefault } from './resizable-example-default';
import { ResizableExampleVertical } from './resizable-example-vertical';
import { ResizableExampleHandle } from './resizable-example-handle';

@Component({
  selector: 'app-resizable',
  imports: [
    Tabs,
    Code,
    CodePreview,
    ResizableExampleDefault,
    ResizableExampleVertical,
    ResizableExampleHandle,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Resizable</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          A group of resizable horizontal and vertical panels, powered by
          <code>ngx-resizable-panels</code>
          and styled with Spartan/UI.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Resizable component suite allows you to create flexible, interactive layouts that
          users can adjust. It is ideal for complex dashboards, IDE-like interfaces, and
          split-screen views. It supports both horizontal and vertical directions and nested groups.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the resizable component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui resizable" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui resizable" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="resizable-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default (Nested)</h3>
        <p class="text-sm text-muted-foreground">
          A complex layout combining horizontal and vertical resizable panels.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-resizable-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="resizable-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Vertical -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Vertical Stack</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>direction="vertical"</code> input to stack panels vertically.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-resizable-example-vertical />
          </div>
          <app-code secondTab [code]="verticalSnippet" fileName="resizable-example-vertical.ts" />
        </app-tabs>
      </section>

      <!-- Handle -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Handle Options</h3>
        <p class="text-sm text-muted-foreground">
          Visible handles using <code>withHandle</code> or standard invisible interactive areas.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-resizable-example-handle />
          </div>
          <app-code secondTab [code]="handleSnippet" fileName="resizable-example-handle.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            Resizable components use three main elements to build layouts.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">hlm-resizable-group</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    Root container. Inputs: <code>direction</code> ('horizontal' | 'vertical').
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">hlm-resizable-panel</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    Individual panel. Inputs: <code>defaultSize</code>, <code>minSize</code>,
                    <code>maxSize</code>.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">hlm-resizable-handle</td>
                  <td class="py-3 text-muted-foreground text-xs">
                    Draggable handle. Inputs: <code>withHandle</code> (boolean).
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
export class ResizableComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Resizable Component – UI Components',
      description:
        'Accessible resizable panel groups and layouts with keyboard support. Learn how to create horizontal and vertical resizable layouts.',
    });
  }
  protected readonly usageSnippet = `
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  imports: [HlmResizableImports],
  template: \`
    <hlm-resizable-group direction="horizontal">
      <hlm-resizable-panel>Left</hlm-resizable-panel>
      <hlm-resizable-handle />
      <hlm-resizable-panel>Right</hlm-resizable-panel>
    </hlm-resizable-group>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  selector: 'app-resizable-example-default',
  imports: [HlmResizableImports],
  template: \`
    <hlm-resizable-group class="h-[300px] w-full max-w-2xl rounded-xl border border-border bg-card shadow-sm">
      <hlm-resizable-panel [defaultSize]="25">
        <div class="flex h-full items-center justify-center p-6 bg-blue-50/10 dark:bg-blue-900/10">
          <span class="font-bold text-blue-600 dark:text-blue-400">Sidebar</span>
        </div>
      </hlm-resizable-panel>
      <hlm-resizable-handle />
      <hlm-resizable-panel [defaultSize]="75">
        <hlm-resizable-group direction="vertical">
          <hlm-resizable-panel [defaultSize]="30">
            <div class="flex h-full items-center justify-center p-6 bg-green-50/10 dark:bg-green-900/10">
              <span class="font-semibold text-green-600 dark:text-green-400 text-lg">Header</span>
            </div>
          </hlm-resizable-panel>
          <hlm-resizable-handle />
          <hlm-resizable-panel [defaultSize]="70">
            <div class="flex h-full items-center justify-center p-6 bg-muted/20">
              <p class="font-medium text-muted-foreground italic">Main Editor View</p>
            </div>
          </hlm-resizable-panel>
        </hlm-resizable-group>
      </hlm-resizable-panel>
    </hlm-resizable-group>
  \`,
})
export class ResizableExampleDefault {}
  `;

  protected readonly verticalSnippet = `
import { Component } from '@angular/core';
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  selector: 'app-resizable-example-vertical',
  imports: [HlmResizableImports],
  template: \`
    <hlm-resizable-group direction="vertical" class="min-h-[300px] w-full max-w-md rounded-lg border">
      <hlm-resizable-panel [defaultSize]="25">
        <div class="flex h-full items-center justify-center p-6 bg-purple-50/20">
          <span class="font-semibold text-purple-700">Navigation</span>
        </div>
      </hlm-resizable-panel>
      <hlm-resizable-handle />
      <hlm-resizable-panel [defaultSize]="50">
        <div class="flex h-full items-center justify-center p-6 bg-muted/10">
          <span class="font-semibold">Main Workspace</span>
        </div>
      </hlm-resizable-panel>
      <hlm-resizable-handle />
      <hlm-resizable-panel [defaultSize]="25">
        <div class="flex h-full items-center justify-center p-6 bg-muted/30">
          <span class="text-sm text-muted-foreground italic">Logs & Console</span>
        </div>
      </hlm-resizable-panel>
    </hlm-resizable-group>
  \`,
})
export class ResizableExampleVertical {}
  `;

  protected readonly handleSnippet = `
import { Component } from '@angular/core';
import { HlmResizableImports } from '@spartan-ng/helm/resizable';

@Component({
  selector: 'app-resizable-example-handle',
  imports: [HlmResizableImports],
  template: \`
    <div class="space-y-6">
      <hlm-resizable-group class="min-h-[150px] w-full max-w-lg rounded-xl border">
        <hlm-resizable-panel [defaultSize]="30">
          <div class="flex h-full items-center justify-center p-6 bg-muted/20">
            <span class="font-medium">Sidebar</span>
          </div>
        </hlm-resizable-panel>
        <hlm-resizable-handle withHandle />
        <hlm-resizable-panel [defaultSize]="70">
          <div class="flex h-full items-center justify-center p-6">
            <span class="font-medium text-muted-foreground italic">Content Area</span>
          </div>
        </hlm-resizable-panel>
      </hlm-resizable-group>
    </div>
  \`,
})
export class ResizableExampleHandle {}
  `;
}
