import { Component } from '@angular/core';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

@Component({
  selector: 'app-textarea-example-default',
  standalone: true,
  imports: [HlmTextarea],
  template: `
    <textarea hlmTextarea class="w-full max-w-sm" placeholder="Type your message here."></textarea>
  `,
})
export class TextareaExampleDefault {}
