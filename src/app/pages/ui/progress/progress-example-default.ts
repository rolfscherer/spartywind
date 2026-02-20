import { ChangeDetectionStrategy, Component, signal, OnInit, OnDestroy } from '@angular/core';
import { HlmProgressImports } from '@spartan-ng/helm/progress';

@Component({
  selector: 'app-progress-example-default',
  imports: [HlmProgressImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-4 w-full max-w-sm">
      <div class="flex justify-between text-sm font-medium">
        <span>System Setup</span>
        <span class="text-blue-600 dark:text-blue-400 font-mono">{{ value() }}%</span>
      </div>
      <hlm-progress [value]="value()">
        <hlm-progress-indicator />
      </hlm-progress>
      <p class="text-xs text-muted-foreground italic">
        Initializing core modules and verifying local configuration...
      </p>
    </div>
  `,
})
export class ProgressExampleDefault implements OnInit, OnDestroy {
  public readonly value = signal(15);
  private _intervalId?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this._intervalId = setInterval(() => {
      this.value.update((v) => (v >= 100 ? 0 : v + 5));
    }, 1000);
  }

  ngOnDestroy() {
    if (this._intervalId) {
      clearInterval(this._intervalId);
    }
  }
}
