import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronsUpDown } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';

@Component({
  selector: 'app-collapsible-example-default',
  standalone: true,
  imports: [HlmCollapsibleImports, HlmButtonImports, NgIcon],
  providers: [provideIcons({ lucideChevronsUpDown })],
  template: `
    <hlm-collapsible class="flex flex-col gap-2">
      <div class="flex w-[350px] items-center justify-between gap-4 px-4 py-2">
        <h4 class="text-sm font-semibold">@peduarte starred 3 repositories</h4>
        <button hlmCollapsibleTrigger hlmBtn variant="ghost" size="icon" class="size-8">
          <ng-icon name="lucideChevronsUpDown" />
          <span class="sr-only">Toggle</span>
        </button>
      </div>
      <div class="w-[350px] rounded-md border px-4 py-2 font-mono text-sm">@spartan-ng/brain</div>
      <hlm-collapsible-content class="flex flex-col gap-2">
        <div class="w-[350px] rounded-md border px-4 py-2 font-mono text-sm">@spartan-ng/helm</div>
        <div class="w-[350px] rounded-md border px-4 py-2 font-mono text-sm">@angular/core</div>
      </hlm-collapsible-content>
    </hlm-collapsible>
  `,
})
export class CollapsibleExampleDefault {}
