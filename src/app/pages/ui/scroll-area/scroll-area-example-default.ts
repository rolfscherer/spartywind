import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { NgScrollbarModule } from 'ngx-scrollbar';

@Component({
  selector: 'app-scroll-area-example-default',
  imports: [HlmSeparator, HlmScrollAreaImports, NgScrollbarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-scrollbar hlm class="h-72 w-48 rounded-md border" appearance="compact">
      <div class="p-4">
        <h4 class="mb-4 text-sm leading-none font-medium text-blue-600 dark:text-blue-400">
          Release Tags
        </h4>
        @for (tag of tags; track tag) {
          <div class="text-sm">
            {{ tag }}
            <div hlmSeparator class="my-2"></div>
          </div>
        }
      </div>
    </ng-scrollbar>
  `,
})
export class ScrollAreaExampleDefault {
  public tags = Array.from({ length: 50 }).map((_, i, a) => `v2.0.0-rc.${a.length - i}`);
}
