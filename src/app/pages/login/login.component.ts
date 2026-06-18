import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { lucideEye, lucideEyeOff } from '@ng-icons/lucide';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { AuthService } from '../../auth/auth.service';
import { SeoService } from '../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    HlmCardImports,
    HlmButton,
    HlmInput,
    HlmLabel,
    HlmCheckboxImports,
    NgIcon,
    TranslocoPipe,
  ],
  providers: [provideIcons({ lucideEye, lucideEyeOff })],
  template: `
    <div class="flex items-center justify-center p-4">
      <div hlmCard class="w-full max-w-sm">
        <div hlmCardHeader class="text-center">
          <h3 hlmCardTitle>{{ 'login.title' | transloco }}</h3>
          <p hlmCardDescription>{{ 'login.subtitle' | transloco }}</p>
        </div>
        <div hlmCardContent class="grid gap-4">
          <div class="space-y-2">
            <label hlmLabel for="email">{{ 'login.email' | transloco }}</label>
            <input
              hlmInput
              id="email"
              [(ngModel)]="username"
              [placeholder]="'login.emailHint' | transloco"
            />
            <p class="text-xs text-muted-foreground">{{ 'login.emailHint' | transloco }}</p>
          </div>
          <div class="space-y-2">
            <label hlmLabel for="password">{{ 'login.password' | transloco }}</label>
            <div class="relative">
              <input
                hlmInput
                id="password"
                [type]="showPassword() ? 'text' : 'password'"
                [(ngModel)]="password"
                [placeholder]="'login.passwordHint' | transloco"
                (keyup.enter)="onLogin()"
                class="pr-10"
              />
              <button
                type="button"
                hlmBtn
                variant="ghost"
                size="sm"
                (click)="showPassword.set(!showPassword())"
                class="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                [attr.aria-label]="
                  (showPassword() ? 'login.hidePassword' : 'login.showPassword') | transloco
                "
              >
                <ng-icon
                  [name]="showPassword() ? 'lucideEyeOff' : 'lucideEye'"
                  class="h-4 w-4 text-muted-foreground"
                />
              </button>
            </div>
            <p class="text-xs text-muted-foreground">{{ 'login.passwordHint' | transloco }}</p>
          </div>
          <div class="flex items-center space-x-2">
            <hlm-checkbox id="keep-logged-in" [(ngModel)]="keepLoggedIn" />
            <label hlmLabel for="keep-logged-in" class="ml-2">{{
              'login.keepLoggedIn' | transloco
            }}</label>
          </div>
          @if (errorMessage()) {
            <p class="text-sm text-destructive">{{ errorMessage() }}</p>
          }
        </div>
        <div hlmCardFooter>
          <button hlmBtn class="w-full" (click)="onLogin()">
            {{ 'login.submit' | transloco }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);
  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.login.seo.title'),
        description: this.transloco.translate('common.login.seo.description'),
        index: false,
      });
    });
  }
  private readonly _authService = inject(AuthService);
  private readonly _router = inject(Router);

  username = 'admin@mail.com';
  password = 'password123';
  keepLoggedIn = false;
  showPassword = signal(false);
  errorMessage = signal('');

  onLogin() {
    this.errorMessage.set('');
    if (!this.username || !this.password) {
      this.errorMessage.set('Email and password are required.');
      return;
    }

    this._authService
      .login(this.username, this.password, this.keepLoggedIn)
      .subscribe((success) => {
        if (success) {
          const activeLang = this.transloco.getActiveLang();
          this._router.navigate(['/', activeLang, 'dashboard']);
        } else {
          this.errorMessage.set('Invalid credentials. Please try again.');
        }
      });
  }
}
