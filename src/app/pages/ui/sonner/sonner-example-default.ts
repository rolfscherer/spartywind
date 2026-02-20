import { Component } from '@angular/core';
import { toast } from 'ngx-sonner';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmToaster } from '@spartan-ng/helm/sonner';

@Component({
  selector: 'app-sonner-example-default',
  standalone: true,
  imports: [HlmButton, HlmToaster],
  template: `
    <hlm-toaster />
    <button hlmBtn (click)="showToast()">Show Toast</button>
  `,
})
export class SonnerExampleDefault {
  showToast() {
    toast('Event has been created', {
      description: 'Sunday, December 03, 2023 at 9:00 AM',
      action: {
        label: 'Undo',
        onClick: () => console.log('Undo'),
      },
    });
  }
}
