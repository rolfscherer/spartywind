import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

@Component({
  selector: 'app-textarea-example-button',
  standalone: true,
  imports: [HlmTextarea, HlmButton],
  template: `
    <div class="grid w-full max-w-sm gap-2">
      <textarea hlmTextarea placeholder="Type your message here."></textarea>
      <button hlmBtn class="w-fit" variant="secondary">Send message</button>
    </div>
  `,
})
export class TextareaExampleButton {}
