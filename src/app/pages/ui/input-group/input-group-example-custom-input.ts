import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component } from '@angular/core';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';

@Component({
  selector: 'app-input-group-example-custom-input',
  standalone: true,
  imports: [HlmInputGroupImports, CdkTextareaAutosize],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div
      hlmInputGroup
      class="border-purple-200 focus-within:border-purple-500 dark:border-purple-900"
    >
      <textarea
        data-slot="input-group-control"
        placeholder="Autoresize textarea..."
        cdkTextareaAutosize
        class="flex min-h-[100px] w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
      ></textarea>

      <div hlmInputGroupAddon align="block-end">
        <button
          hlmInputGroupButton
          class="ml-auto bg-purple-600 text-white hover:bg-purple-700"
          size="sm"
          variant="default"
        >
          Submit Post
        </button>
      </div>
    </div>
  `,
})
export class InputGroupExampleCustomInput {}
