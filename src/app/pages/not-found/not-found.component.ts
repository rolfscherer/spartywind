import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTriangleAlert, lucideHouse } from '@ng-icons/lucide';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmButton } from '@spartan-ng/helm/button';
import { TranslocoService } from '@jsverse/transloco';
import { SeoService } from '../../seo.server';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, NgIcon, HlmIconImports, HlmButton],
  providers: [provideIcons({ lucideTriangleAlert, lucideHouse })],
  template: `
    <div
      class="flex flex-col items-center justify-center text-center gap-6 py-20 px-6 max-w-2xl mx-auto"
    >
      <div class="inline-flex items-center justify-center p-4 bg-destructive/10 rounded-full">
        <ng-icon name="lucideTriangleAlert" class="w-10 h-10 text-destructive"></ng-icon>
      </div>
      <h1 class="text-6xl font-extrabold tracking-tight">404</h1>
      <p class="text-xl font-semibold">Seite nicht gefunden</p>
      <p class="text-muted-foreground">
        Die angeforderte Seite existiert nicht oder wurde verschoben.
      </p>
      <a hlmBtn [routerLink]="['/', lang()]" class="gap-2">
        <ng-icon name="lucideHouse" class="w-4 h-4"></ng-icon>
        Zur Startseite
      </a>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  protected readonly lang = computed(() => this.transloco.getActiveLang());

  constructor() {
    this.seo.updateMeta({
      title: '404 – Seite nicht gefunden | Spartywind',
      description: 'Die angeforderte Seite existiert nicht.',
      index: false,
    });
  }
}
