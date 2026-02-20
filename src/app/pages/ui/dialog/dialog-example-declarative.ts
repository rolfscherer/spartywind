import { Component, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { debounceTime, map } from 'rxjs/operators';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmMuted } from '@spartan-ng/helm/typography';

@Component({
  selector: 'app-dialog-example-declarative',
  standalone: true,
  imports: [FormsModule, HlmDialogImports, HlmLabel, HlmInput, HlmMuted],
  template: `
    <div class="space-y-4 max-w-sm">
      <div class="flex flex-col gap-2 p-4 border rounded-lg bg-muted/30">
        <label hlmLabel for="passphrase" class="px-1 font-semibold">
          Enter passphrase to open dialog
        </label>
        <input
          id="passphrase"
          name="passphrase"
          hlmInput
          placeholder="Type 'sparta'..."
          [ngModel]="_passphrase()"
          (ngModelChange)="_passphrase.set($event)"
          class="bg-background"
        />
        <p hlmMuted class="px-1 text-xs">
          Hint: The secret word is <span class="font-bold text-primary">sparta</span>
        </p>
      </div>
    </div>

    <hlm-dialog [state]="_state()" (closed)="_passphrase.set('')">
      <hlm-dialog-content class="sm:max-w-[425px]" *hlmDialogPortal="let ctx">
        <hlm-dialog-header>
          <h3 hlmDialogTitle class="text-green-600 dark:text-green-400">Access Granted</h3>
          <p hlmDialogDescription>
            You have successfully opened the dialog using a declarative state.
          </p>
        </hlm-dialog-header>
        <div class="py-6 flex justify-center">
          <div class="rounded-full bg-green-100 p-3 dark:bg-green-900/30">
            <svg
              class="h-12 w-12 text-green-600 dark:text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
        </div>
        <hlm-dialog-footer>
          <button hlmBtn (click)="_passphrase.set('')">Close</button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogExampleDeclarative {
  protected readonly _passphrase = signal<string>('');
  private readonly _debouncedState$ = toObservable(this._passphrase).pipe(
    debounceTime(300),
    map((passphrase: string) => (passphrase.toLowerCase() === 'sparta' ? 'open' : 'closed')),
  );
  protected readonly _state = toSignal(this._debouncedState$, {
    initialValue: 'closed' as 'open' | 'closed',
  });
}
