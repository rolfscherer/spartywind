import { Component } from '@angular/core';
import { toast } from 'ngx-sonner';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmToaster } from '@spartan-ng/helm/sonner';

@Component({
  selector: 'app-sonner-example-colors',
  standalone: true,
  imports: [HlmButton, HlmToaster],
  template: `
    <hlm-toaster richColors />
    <div class="flex flex-wrap gap-2">
      <button
        class="text-green-600 border-green-200 hover:bg-green-50 dark:text-green-400 dark:border-green-900 dark:hover:bg-green-950"
        hlmBtn
        variant="outline"
        (click)="showSuccess()"
      >
        Success
      </button>
      <button
        class="text-blue-600 border-blue-200 hover:bg-blue-50 dark:text-blue-400 dark:border-blue-900 dark:hover:bg-blue-950"
        hlmBtn
        variant="outline"
        (click)="showInfo()"
      >
        Info
      </button>
      <button
        class="text-amber-600 border-yellow-200 hover:bg-yellow-50 dark:text-amber-400 dark:border-yellow-900 dark:hover:bg-yellow-950"
        hlmBtn
        variant="outline"
        (click)="showWarning()"
      >
        Warning
      </button>
      <button
        class="text-destructive border-destructive/20 hover:bg-destructive/10"
        hlmBtn
        variant="outline"
        (click)="showError()"
      >
        Error
      </button>
    </div>
  `,
})
export class SonnerExampleColors {
  showSuccess() {
    toast.success('Project has been created', {
      description: 'Your new Angular project is ready.',
      action: {
        label: 'View',
        onClick: () => console.log('View'),
      },
    });
  }

  showInfo() {
    toast.info('New update available', {
      description: 'A new version of spartan/ui is out.',
      action: {
        label: 'Update',
        onClick: () => console.log('Update'),
      },
    });
  }

  showWarning() {
    toast.warning('Storage almost full', {
      description: 'You have used 90% of your data limit.',
      action: {
        label: 'Upgrade',
        onClick: () => console.log('Upgrade'),
      },
    });
  }

  showError() {
    toast.error('Failed to save changes', {
      description: 'Please check your internet connection.',
      action: {
        label: 'Retry',
        onClick: () => console.log('Retry'),
      },
    });
  }
}
