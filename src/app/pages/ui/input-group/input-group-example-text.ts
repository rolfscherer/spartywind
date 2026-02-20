import { Component } from '@angular/core';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';

@Component({
  selector: 'app-input-group-example-text',
  standalone: true,
  imports: [HlmInputGroupImports],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup class="border-blue-200">
      <input hlmInputGroupInput placeholder="example" class="font-medium" />
      <div hlmInputGroupAddon align="inline-end">
        <span hlmInputGroupText class="text-blue-600 dark:text-blue-400 font-mono text-xs"
          >.spartan.dev</span
        >
      </div>
    </div>

    <div hlmInputGroup class="border-slate-200 focus-within:border-slate-500">
      <div hlmInputGroupAddon>
        <span
          hlmInputGroupText
          class="bg-slate-100 dark:bg-slate-800 px-3 text-slate-500 font-semibold border-r leading-none"
          >ID</span
        >
      </div>
      <input hlmInputGroupInput placeholder="Reference number" class="!pl-3" />
    </div>

    <div hlmInputGroup class="border-purple-200">
      <input hlmInputGroupInput placeholder="0.00" class="text-right font-bold pr-2" />
      <div hlmInputGroupAddon align="inline-end">
        <span hlmInputGroupText class="text-purple-700 dark:text-purple-400 font-black">USD</span>
      </div>
    </div>
  `,
})
export class InputGroupExampleText {}
