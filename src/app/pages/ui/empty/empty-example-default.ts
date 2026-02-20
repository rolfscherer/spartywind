import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowUpRight, lucideFolderCode } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-empty-example-default',
  standalone: true,
  imports: [NgIcon, HlmIcon, HlmButton, HlmEmptyImports],
  providers: [provideIcons({ lucideFolderCode, lucideArrowUpRight })],
  template: `
    <div hlmEmpty>
      <div hlmEmptyHeader>
        <div hlmEmptyMedia variant="icon" class="bg-primary/10 text-primary p-3 rounded-full">
          <ng-icon hlm name="lucideFolderCode" size="xl" />
        </div>
        <div hlmEmptyTitle class="text-xl font-bold">No Projects Yet</div>
        <div hlmEmptyDescription class="max-w-xs text-center">
          You haven't created any projects yet. Get started by creating your first project or
          importing an existing one.
        </div>
      </div>
      <div hlmEmptyContent>
        <div class="flex gap-3">
          <button hlmBtn>Create Project</button>
          <button hlmBtn variant="outline">Import Project</button>
        </div>
      </div>
      <button hlmBtn class="text-muted-foreground mt-4" variant="link" size="sm">
        Learn more about projects
        <ng-icon hlm name="lucideArrowUpRight" size="sm" class="ml-1" />
      </button>
    </div>
  `,
})
export class EmptyExampleDefault {}
