import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideMail,
  lucideMapPin,
  lucideUser,
  lucideShieldCheck,
  lucideServer,
  lucideLock,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmButton } from '@spartan-ng/helm/button';
import { SeoService } from '../../seo.server';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-legal-notice',
  standalone: true,
  imports: [CommonModule, NgIcon, HlmCardImports, HlmIconImports, HlmButton, TranslocoPipe],
  providers: [
    provideIcons({
      lucideMail,
      lucideMapPin,
      lucideUser,
      lucideShieldCheck,
      lucideServer,
      lucideLock,
    }),
  ],
  template: `
    <div class="p-6 lg:p-10 space-y-10 max-w-4xl mx-auto animate-in fade-in duration-500">
      <!-- Header -->
      <section class="space-y-4 text-center">
        <div class="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2">
          <ng-icon name="lucideShieldCheck" class="w-8 h-8 text-primary"></ng-icon>
        </div>
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl dark:text-white">
          {{ 'legalNotice.title' | transloco }}
        </h1>
        <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
          {{ 'legalNotice.description' | transloco }}
        </p>
      </section>

      <!-- Content Grid -->
      <div class="grid gap-6 md:grid-cols-2">
        <!-- Operator Details -->
        <section hlmCard class="border-t-4 border-t-primary shadow-sm">
          <div hlmCardHeader>
            <h2 hlmCardTitle class="flex items-center gap-2">
              <ng-icon name="lucideUser" class="w-5 h-5 text-primary"></ng-icon>
              {{ 'legalNotice.operator.title' | transloco }}
            </h2>
            <p hlmCardDescription>{{ 'legalNotice.operator.desc' | transloco }}</p>
          </div>
          <div hlmCardContent class="space-y-4 pt-2">
            <div class="flex items-start gap-3">
              <div class="mt-1 p-1.5 bg-muted rounded-md text-muted-foreground">
                <ng-icon name="lucideUser" class="w-4 h-4"></ng-icon>
              </div>
              <div>
                <p class="text-sm font-semibold text-foreground">Rolf Scherer</p>
                <p class="text-xs text-muted-foreground leading-relaxed">
                  {{ 'legalNotice.operator.role' | transloco }}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="mt-1 p-1.5 bg-muted rounded-md text-muted-foreground">
                <ng-icon name="lucideMapPin" class="w-4 h-4"></ng-icon>
              </div>
              <div>
                <p class="text-sm font-semibold text-foreground italic">
                  {{ 'legalNotice.operator.address' | transloco }}
                </p>
                <p class="text-sm text-muted-foreground leading-relaxed">
                  Beundengasse 22f<br />
                  3250 Lyss<br />
                  {{ 'legalNotice.operator.switzerland' | transloco }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Contact Information -->
        <section hlmCard class="border-t-4 border-t-blue-500 shadow-sm">
          <div hlmCardHeader>
            <h2 hlmCardTitle class="flex items-center gap-2">
              <ng-icon name="lucideMail" class="w-5 h-5 text-blue-500"></ng-icon>
              {{ 'legalNotice.contact.title' | transloco }}
            </h2>
            <p hlmCardDescription>{{ 'legalNotice.contact.desc' | transloco }}</p>
          </div>
          <div hlmCardContent class="space-y-6 pt-2">
            <div class="flex items-start gap-3">
              <div class="mt-1 p-1.5 bg-muted rounded-md text-muted-foreground">
                <ng-icon name="lucideMail" class="w-4 h-4"></ng-icon>
              </div>
              <div>
                <p class="text-sm font-semibold text-foreground italic">
                  {{ 'legalNotice.contact.emailLabel' | transloco }}
                </p>
                <a
                  href="mailto:sparty@allerate.ch"
                  class="text-sm text-blue-600 dark:text-blue-400 hover:underline transition-colors"
                >
                  sparty&#64;allerate.ch
                </a>
              </div>
            </div>

            <div class="pt-2">
              <a
                hlmBtn
                variant="outline"
                class="w-full justify-start gap-2"
                href="mailto:sparty@allerate.ch"
              >
                <ng-icon name="lucideMail" class="w-4 h-4"></ng-icon>
                {{ 'legalNotice.contact.sendMessage' | transloco }}
              </a>
            </div>
          </div>
        </section>
      </div>

      <!-- Additional Legal Info -->
      <section hlmCard class="bg-muted/30 border-dashed">
        <div hlmCardHeader>
          <h2 hlmCardTitle>{{ 'legalNotice.privacy.title' | transloco }}</h2>
        </div>
        <div hlmCardContent class="text-sm text-muted-foreground space-y-4">
          <p class="flex gap-3">
            <ng-icon name="lucideServer" class="w-5 h-5 text-primary shrink-0"></ng-icon>
            <span [innerHTML]="'legalNotice.privacy.p1' | transloco"></span>
          </p>
          <p class="flex gap-3 text-green-600 dark:text-green-400">
            <ng-icon name="lucideLock" class="w-5 h-5 shrink-0"></ng-icon>
            <span>{{ 'legalNotice.privacy.p2' | transloco }}</span>
          </p>
        </div>
      </section>

      <section hlmCard class="bg-muted/30 border-dashed">
        <div hlmCardHeader>
          <h2 hlmCardTitle>{{ 'legalNotice.disclaimer.title' | transloco }}</h2>
        </div>
        <div hlmCardContent class="text-sm text-muted-foreground space-y-4">
          <p>{{ 'legalNotice.disclaimer.p1' | transloco }}</p>
          <p>{{ 'legalNotice.disclaimer.p2' | transloco }}</p>
        </div>
      </section>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalNoticeComponent {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.updateMeta({
      title: 'Legal Notice & Privacy Policy – Spartywind',
      description:
        'Legal details and privacy policy for Spartywind. Learn about data handling and website ownership by Rolf Scherer.',
    });
  }
}
