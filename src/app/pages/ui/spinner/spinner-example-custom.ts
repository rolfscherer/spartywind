import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideLoader } from '@ng-icons/lucide';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-custom',
  standalone: true,
  imports: [HlmSpinner],
  providers: [provideIcons({ lucideLoader })],
  template: `
    <div class="flex items-center">
      <hlm-spinner icon="lucideLoader" />
    </div>
  `,
})
export class SpinnerExampleCustom {}
