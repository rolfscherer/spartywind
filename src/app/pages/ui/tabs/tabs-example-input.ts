import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'app-tabs-example-input',
  standalone: true,
  imports: [HlmTabsImports, HlmInput, HlmButton],
  template: `
    <hlm-tabs tab="overview" class="w-full max-w-xl">
      <div class="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
        <hlm-tabs-list>
          <button hlmTabsTrigger="overview">Overview</button>
          <button hlmTabsTrigger="analytics">Analytics</button>
          <button hlmTabsTrigger="reports">Reports</button>
        </hlm-tabs-list>

        <div class="ml-auto flex items-center gap-2">
          <input hlmInput placeholder="Search metrics..." class="h-9 w-full sm:w-[200px]" />
          <button hlmBtn size="sm">Export</button>
        </div>
      </div>

      <div hlmTabsContent="overview" class="rounded-lg border p-10 text-center bg-muted/10">
        <p class="text-muted-foreground">General dashboard overview and statistics.</p>
      </div>
      <div hlmTabsContent="analytics" class="rounded-lg border p-10 text-center bg-muted/10">
        <p class="text-muted-foreground">Deep dive into data trends and user behavior.</p>
      </div>
      <div hlmTabsContent="reports" class="rounded-lg border p-10 text-center bg-muted/10">
        <p class="text-muted-foreground">Custom report generation and automated exports.</p>
      </div>
    </hlm-tabs>
  `,
})
export class TabsExampleInput {}
