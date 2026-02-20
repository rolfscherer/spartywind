import { Component, signal } from '@angular/core';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'app-tabs-example-paginated',
  standalone: true,
  imports: [HlmTabsImports],
  template: `
    <div class="w-full max-w-lg overflow-hidden">
      <hlm-tabs [tab]="activeTab()" class="w-full">
        <hlm-paginated-tabs-list class="w-full">
          @for (tab of lotsOfTabs; track tab) {
            <button [hlmTabsTrigger]="tab" (click)="activeTab.set(tab)">{{ tab }}</button>
          }
        </hlm-paginated-tabs-list>
        @for (tab of lotsOfTabs; track tab) {
          <div [hlmTabsContent]="tab" class="p-6 border rounded-b-lg bg-muted/30">
            Content for {{ tab }}
          </div>
        }
      </hlm-tabs>
    </div>
  `,
})
export class TabsExamplePaginated {
  public readonly activeTab = signal('Tab 0');
  public readonly lotsOfTabs = Array.from({ length: 20 }).map((_, index) => `Tab ${index}`);
}
