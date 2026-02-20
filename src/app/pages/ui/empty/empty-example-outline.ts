import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCloud } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';

import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-empty-example-outline',
  standalone: true,
  imports: [NgIcon, HlmIcon, HlmButton, HlmEmptyImports],
  providers: [provideIcons({ lucideCloud })],
  template: `
    <div hlmEmpty class="border-2 border-dashed border-muted-foreground/20 rounded-xl p-12">
      <div hlmEmptyHeader>
        <div hlmEmptyMedia variant="icon" class="text-muted-foreground/50">
          <ng-icon hlm name="lucideCloud" size="xl" />
        </div>
        <div hlmEmptyTitle class="text-lg">Cloud Storage Empty</div>
        <div hlmEmptyDescription>Upload files to your cloud storage to access them anywhere.</div>
      </div>
      <div hlmEmptyContent>
        <button hlmBtn variant="outline" class="border-primary text-primary hover:bg-primary/5">
          Upload Files
        </button>
      </div>
    </div>
  `,
})
export class EmptyExampleOutline {}
