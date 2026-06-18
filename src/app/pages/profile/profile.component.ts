import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { User, UserInfo } from '../../models/user.model';
import { CommonModule } from '@angular/common';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { toast } from 'ngx-sonner';
import { SeoService } from '../../seo.server';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HlmCardImports,
    HlmBadge,
    HlmAvatarImports,
    HlmSeparator,
    HlmButton,
    HlmInput,
    HlmLabel,
    TranslocoPipe,
  ],
  template: `
    <div class="p-6 max-w-4xl mx-auto space-y-6">
      <h2 class="text-3xl font-bold tracking-tight">{{ 'profile.title' | transloco }}</h2>

      @if (profile(); as user) {
        <div class="grid gap-6 md:grid-cols-2">
          <!-- Personal Information -->
          <section hlmCard>
            <div hlmCardHeader class="flex flex-row items-center justify-between">
              <div class="flex flex-row items-center gap-4">
                <hlm-avatar class="h-16 w-16">
                  <span hlmAvatarFallback class="bg-primary text-primary-foreground text-xl">
                    {{ user.firstName?.substring(0, 1) }}{{ user.lastName?.substring(0, 1) }}
                  </span>
                </hlm-avatar>
                <div>
                  <h3 hlmCardTitle>{{ user.firstName }} {{ user.lastName }}</h3>
                  <p hlmCardDescription>{{ user.email }}</p>
                </div>
              </div>
              <button hlmBtn variant="outline" size="sm" (click)="toggleEdit()">
                {{
                  isEditing()
                    ? ('profile.personalInfo.cancel' | transloco)
                    : ('profile.personalInfo.edit' | transloco)
                }}
              </button>
            </div>
            <div hlmCardContent class="space-y-4">
              @if (isEditing()) {
                <form [formGroup]="profileForm" (ngSubmit)="updateProfile()" class="space-y-4">
                  <div class="space-y-1">
                    <label hlmLabel for="firstName">{{
                      'profile.personalInfo.firstName' | transloco
                    }}</label>
                    <input hlmInput id="firstName" formControlName="firstName" class="w-full" />
                  </div>
                  <div class="space-y-1">
                    <label hlmLabel for="lastName">{{
                      'profile.personalInfo.lastName' | transloco
                    }}</label>
                    <input hlmInput id="lastName" formControlName="lastName" class="w-full" />
                  </div>
                  <div class="space-y-1">
                    <label hlmLabel for="email">{{
                      'profile.personalInfo.email' | transloco
                    }}</label>
                    <input hlmInput id="email" formControlName="email" class="w-full" />
                  </div>
                  <button hlmBtn type="submit" class="w-full" [disabled]="profileForm.invalid">
                    {{ 'profile.personalInfo.save' | transloco }}
                  </button>
                </form>
              } @else {
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-muted-foreground">{{
                    'profile.personalInfo.firstName' | transloco
                  }}</span>
                  <span class="text-sm">{{ user.firstName }}</span>
                </div>
                <hlm-separator hlmSeparatorOrientation="horizontal" />
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-muted-foreground">{{
                    'profile.personalInfo.lastName' | transloco
                  }}</span>
                  <span class="text-sm">{{ user.lastName }}</span>
                </div>
                <hlm-separator hlmSeparatorOrientation="horizontal" />
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-muted-foreground">{{
                    'profile.personalInfo.email' | transloco
                  }}</span>
                  <span class="text-sm">{{ user.email }}</span>
                </div>
              }
              <hlm-separator hlmSeparatorOrientation="horizontal" />
              <div class="space-y-2 flex items-baseline-last gap-4 w-full">
                <div class="text-sm font-medium text-muted-foreground">
                  {{ 'profile.personalInfo.roles' | transloco }}
                </div>
                <div class="flex gap-2 w-full justify-end">
                  @for (role of user.roles; track role) {
                    <span hlmBadge [variant]="role === 'admin' ? 'destructive' : 'secondary'">{{
                      role
                    }}</span>
                  }
                </div>
              </div>
            </div>
          </section>

          <!-- Security / Change Password -->
          <section hlmCard>
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'profile.security.title' | transloco }}</h3>
              <p hlmCardDescription>{{ 'profile.security.desc' | transloco }}</p>
            </div>
            <div hlmCardContent>
              <form [formGroup]="passwordForm" (ngSubmit)="changePassword()" class="space-y-4">
                <div class="space-y-1">
                  <label hlmLabel for="currentPassword">{{
                    'profile.security.currentPassword' | transloco
                  }}</label>
                  <input
                    hlmInput
                    id="currentPassword"
                    type="password"
                    formControlName="currentPassword"
                    class="w-full"
                    placeholder="••••••••"
                  />
                </div>
                <div class="space-y-1">
                  <label hlmLabel for="newPassword">{{
                    'profile.security.newPassword' | transloco
                  }}</label>
                  <input
                    hlmInput
                    id="newPassword"
                    type="password"
                    formControlName="newPassword"
                    class="w-full"
                    placeholder="••••••••"
                  />
                </div>
                <div class="space-y-1">
                  <label hlmLabel for="confirmPassword">{{
                    'profile.security.confirmPassword' | transloco
                  }}</label>
                  <input
                    hlmInput
                    id="confirmPassword"
                    type="password"
                    formControlName="confirmPassword"
                    class="w-full"
                    placeholder="••••••••"
                  />
                  @if (
                    passwordForm.get('confirmPassword')?.touched &&
                    passwordForm.hasError('mismatch')
                  ) {
                    <p class="text-xs text-destructive">
                      {{ 'profile.security.mismatch' | transloco }}
                    </p>
                  }
                </div>
                <button
                  hlmBtn
                  type="submit"
                  class="w-full"
                  [disabled]="passwordForm.invalid || 1 === 1"
                >
                  {{ 'profile.security.update' | transloco }}
                </button>
              </form>
            </div>
          </section>

          <!-- Token Info -->
          <section hlmCard class="md:col-span-2">
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'profile.session.title' | transloco }}</h3>
              <p hlmCardDescription>{{ 'profile.session.desc' | transloco }}</p>
            </div>
            <div hlmCardContent class="grid gap-4 md:grid-cols-2">
              <div class="space-y-4">
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-muted-foreground">{{
                    'profile.session.iat' | transloco
                  }}</span>
                  <span class="text-sm font-mono">{{ formatDate(user.iat) }}</span>
                </div>
                <hlm-separator hlmSeparatorOrientation="horizontal" />
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-muted-foreground">{{
                    'profile.session.exp' | transloco
                  }}</span>
                  <span class="text-sm font-mono text-orange-600 dark:text-orange-400">
                    {{ formatDate(user.exp) }}
                  </span>
                </div>
              </div>
              <div class="space-y-2">
                <span class="text-sm font-medium text-muted-foreground">{{
                  'profile.session.rawRoles' | transloco
                }}</span>
                <div class="bg-muted p-2 rounded text-xs font-mono break-all">
                  {{ user.roles | json }}
                </div>
              </div>
            </div>
          </section>
        </div>
      } @else {
        <div class="flex flex-col items-center justify-center py-12 space-y-4">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p class="text-muted-foreground">{{ 'profile.personalInfo.loading' | transloco }}</p>
        </div>
      }
    </div>
  `,
})
export class ProfileComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.profile.seo.title'),
        description: this.transloco.translate('common.profile.seo.description'),
        index: false,
      });
    });
  }
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);

  protected readonly profile = signal<UserInfo | null>(null);
  protected readonly isEditing = signal(false);

  protected readonly profileForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  });

  protected readonly passwordForm = this.fb.group(
    {
      currentPassword: ['', [Validators.required, Validators.minLength(6)]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: this.passwordMatchValidator },
  );

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.authService.getUserInfo().subscribe({
      next: (data: User & { iat: number; exp: number }) => {
        this.profile.set(data);
        this.profileForm.patchValue({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
        });
      },
      error: (err: unknown) => {
        console.error('Failed to load profile', err);
        toast.error(this.transloco.translate('profile.personalInfo.loadError'));
      },
    });
  }

  toggleEdit() {
    this.isEditing.update((v: boolean) => !v);
    if (!this.isEditing() && this.profile()) {
      const data = this.profile()!;
      this.profileForm.patchValue({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
      });
    }
  }

  updateProfile() {
    if (this.profileForm.invalid) return;

    this.authService.updateProfile(this.profileForm.value as Partial<User>).subscribe({
      next: () => {
        toast.success(this.transloco.translate('profile.personalInfo.success'));
        this.isEditing.set(false);
        this.loadProfile();
      },
      error: (err: unknown) => {
        console.error('Update failed', err);
        let message = this.transloco.translate('profile.personalInfo.error');
        if (err && typeof err === 'object' && 'error' in err) {
          const errorBody = (err as { error: unknown }).error;
          if (errorBody && typeof errorBody === 'object' && 'message' in errorBody) {
            message = (errorBody as { message: string }).message;
          }
        }
        toast.error(message);
      },
    });
  }

  changePassword() {
    if (this.passwordForm.invalid) return;

    const { currentPassword, newPassword } = this.passwordForm.value;
    this.authService.changePassword(currentPassword!, newPassword!).subscribe({
      next: () => {
        toast.success(this.transloco.translate('profile.security.success'));
        this.passwordForm.reset();
      },
      error: (err: unknown) => {
        console.error('Password change failed', err);
        let message = this.transloco.translate('profile.security.error');
        if (err && typeof err === 'object' && 'error' in err) {
          const errorBody = (err as { error: unknown }).error;
          if (errorBody && typeof errorBody === 'object' && 'message' in errorBody) {
            message = (errorBody as { message: string }).message;
          }
        }
        toast.error(message);
      },
    });
  }

  passwordMatchValidator(g: AbstractControl): ValidationErrors | null {
    const newPassword = g.get('newPassword')?.value;
    const confirmPassword = g.get('confirmPassword')?.value;
    return newPassword === confirmPassword ? null : { mismatch: true };
  }

  formatDate(timestamp: number): string {
    if (!timestamp) return 'N/A';
    return new Date(timestamp * 1000).toLocaleString();
  }
}
