import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';

/**
 * Semantischer Seiten-Footer mit crawlbaren `<a routerLink>`-Links zu allen
 * indexierbaren Inhaltsseiten.
 *
 * Wichtig fuer SEO: Die Sidebar wird im Layout via `@defer (on idle)` geladen
 * und ist daher NICHT im serverseitig gerenderten HTML enthalten. Ohne diesen
 * Footer enthaelt das SSR-HTML praktisch keine internen Links -> alle
 * Inhaltsseiten waeren "Orphan Pages". Dieser Footer wird NICHT deferred und
 * liefert die Links damit direkt im initialen HTML (View-Source) aus.
 *
 * Bewusst NICHT verlinkt: /ui/* (noindex), login/profile/settings/admin/*.
 */
@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer
      class="border-t border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-950/60 mt-10"
      aria-label="Footer"
    >
      <div class="mx-auto max-w-screen-xl px-6 py-10">
        <nav class="grid grid-cols-2 gap-8 sm:grid-cols-3" aria-label="Sitemap">
          <div>
            <h2 class="mb-3 text-sm font-semibold text-foreground">
              {{ 'common.sidebar.application' | transloco }}
            </h2>
            <ul class="space-y-2 text-sm">
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang()]"
                  >{{ 'common.sidebar.home' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'dashboard']"
                  >{{ 'common.sidebar.dashboard' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'iot-cockpit']"
                  >{{ 'common.sidebar.iotCockpit' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'home-automation']"
                  >{{ 'common.sidebar.homeAutomation' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'resources-management']"
                  >{{ 'common.sidebar.resourcesManagement' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'task-list']"
                  >{{ 'common.sidebar.taskList' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'spartan-showcase']"
                  >{{ 'common.sidebar.spartanShowcase' | transloco }}</a
                >
              </li>
            </ul>
          </div>

          <div>
            <h2 class="mb-3 text-sm font-semibold text-foreground">
              {{ 'common.sidebar.technologies' | transloco }}
            </h2>
            <ul class="space-y-2 text-sm">
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'about', 'getting-started']"
                  >{{ 'common.sidebar.gettingStarted' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'about', 'angular']"
                  >{{ 'common.sidebar.angular' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'about', 'angular-ssr']"
                  >{{ 'common.sidebar.angularSsr' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'about', 'tailwind']"
                  >{{ 'common.sidebar.tailwind' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'about', 'spartan-ng']"
                  >{{ 'common.sidebar.spartanNg' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'about', 'further-tools']"
                  >{{ 'common.sidebar.furtherTools' | transloco }}</a
                >
              </li>
            </ul>
          </div>

          <div>
            <h2 class="mb-3 text-sm font-semibold text-foreground">
              {{ 'common.sidebar.themes' | transloco }}
            </h2>
            <ul class="space-y-2 text-sm">
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'themes', 'color']"
                  >{{ 'common.sidebar.color' | transloco }}</a
                >
              </li>
              <li>
                <a
                  class="text-muted-foreground hover:text-primary hover:underline"
                  [routerLink]="['/', lang(), 'legal-notice']"
                  >{{ 'common.sidebar.legalNotice' | transloco }}</a
                >
              </li>
            </ul>
          </div>
        </nav>

        <div
          class="mt-8 flex flex-col gap-2 border-t border-slate-100 dark:border-zinc-900 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
          <p>© {{ year }} Spartywind</p>
          <p>
            Entwickelt von
            <a
              class="hover:text-primary hover:underline"
              href="https://allerate.com"
              target="_blank"
              rel="noopener"
              >allerate</a
            >
          </p>
          <a class="hover:text-primary hover:underline" [routerLink]="['/', otherLang()]">{{
            otherLangLabel()
          }}</a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly transloco = inject(TranslocoService);

  protected readonly year = new Date().getFullYear();

  protected readonly lang = toSignal(this.transloco.langChanges$, {
    initialValue: this.transloco.getActiveLang(),
  });

  /** Die jeweils andere Sprachversion (de <-> en) fuer einen crawlbaren Sprachlink. */
  protected readonly otherLang = computed(() => (this.lang() === 'de' ? 'en' : 'de'));
  protected readonly otherLangLabel = computed(() =>
    this.otherLang() === 'de' ? 'Deutsch' : 'English',
  );
}
