import { Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmTextarea } from '@spartan-ng/helm/textarea';

@Component({
  selector: 'app-textarea-example-label',
  standalone: true,
  imports: [HlmTextarea, HlmLabel],
  template: `
    <div class="grid w-full max-w-sm items-center gap-1.5">
      <label hlmLabel for="message-2" class="text-primary font-bold">Your message</label>
      <textarea hlmTextarea id="message-2" placeholder="Type your message here."></textarea>
      <p class="text-sm text-muted-foreground">Your message will be sent to the support team.</p>
    </div>
  `,
})
export class TextareaExampleLabel {}
