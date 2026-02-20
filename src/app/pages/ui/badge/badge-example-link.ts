import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowUpRight } from '@ng-icons/lucide';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-badge-example-link',
  standalone: true,
  imports: [HlmBadge, RouterLink, NgIcon],
  providers: [provideIcons({ lucideArrowUpRight })],
  template: `
    <div class="flex flex-wrap gap-2 justify-center">
      <a
        hlmBadge
        [routerLink]="['/', lang(), 'ui', 'badge']"
        class="hover:bg-primary/80 transition-colors"
      >
        Internal Link
      </a>
      <a
        hlmBadge
        variant="secondary"
        href="https://spartan.ng"
        target="_blank"
        rel="noopener noreferrer"
        class="gap-1 hover:bg-secondary/80 transition-colors"
      >
        External Site
        <ng-icon name="lucideArrowUpRight" size="sm" />
      </a>
    </div>
  `,
})
export class BadgeExampleLink {
  private readonly transloco = inject(TranslocoService);
  protected readonly lang = computed(() => this.transloco.getActiveLang());
}
