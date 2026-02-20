import { Component } from '@angular/core';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

@Component({
  selector: 'app-textarea-example-disabled',
  standalone: true,
  imports: [HlmTextarea],
  template: `
    <textarea
      hlmTextarea
      class="w-full max-w-sm"
      disabled
      placeholder="This textarea is disabled."
    ></textarea>
  `,
})
export class TextareaExampleDisabled {}
