import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBookmark, lucideHeart, lucideStar } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';

@Component({
  selector: 'app-toggle-group-form',
  standalone: true,
  imports: [HlmToggleGroupImports, HlmButton, NgIcon, ReactiveFormsModule],
  providers: [provideIcons({ lucideStar, lucideHeart, lucideBookmark })],
  template: `
    <form class="space-y-6" [formGroup]="form" (ngSubmit)="submit()">
      <hlm-toggle-group
        formControlName="action"
        type="single"
        variant="outline"
        spacing="2"
        size="sm"
      >
        <button
          hlmToggleGroupItem
          value="star"
          aria-label="Toggle star"
          class="data-[state=on]:bg-transparent data-[state=on]:*:[ng-icon]:*:[svg]:fill-yellow-500 data-[state=on]:*:[ng-icon]:*:[svg]:stroke-yellow-500"
        >
          <ng-icon name="lucideStar" />
          Star
        </button>
        <button
          hlmToggleGroupItem
          value="heart"
          aria-label="Toggle heart"
          class="data-[state=on]:bg-transparent data-[state=on]:*:[ng-icon]:*:[svg]:fill-red-500 data-[state=on]:*:[ng-icon]:*:[svg]:stroke-red-500"
        >
          <ng-icon name="lucideHeart" />
          Heart
        </button>
        <button
          hlmToggleGroupItem
          value="bookmark"
          aria-label="Toggle bookmark"
          class="data-[state=on]:bg-transparent data-[state=on]:*:[ng-icon]:*:[svg]:fill-blue-500 data-[state=on]:*:[ng-icon]:*:[svg]:stroke-blue-500"
        >
          <ng-icon name="lucideBookmark" />
          Bookmark
        </button>
      </hlm-toggle-group>
      <button hlmBtn type="submit">Submit</button>
      <p class="text-sm text-muted-foreground mt-2">
        Selected Action: <span class="font-medium text-foreground">{{ form.value.action }}</span>
      </p>
    </form>
  `,
})
export class ToggleGroupFormComponent {
  private readonly _formBuilder = inject(FormBuilder);
  public form = this._formBuilder.group({
    action: ['star', Validators.required],
  });

  submit() {
    alert('Form submitted with action: ' + this.form.value.action);
  }
}
