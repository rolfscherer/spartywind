import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provideIcons } from '@ng-icons/core';
import {
  lucideUsers,
  lucideShieldCheck,
  lucideHistory,
  lucideSearch,
  lucideUserPlus,
  lucideMail,
  lucideMoreHorizontal,
  lucideCheckCircle2,
  lucideAlertCircle,
  lucideClock,
  lucideShield,
  lucideLock,
  lucideUnlock,
} from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { AuthService } from '../../../auth/auth.service';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [
    CommonModule,
    HlmButton,
    HlmTableImports,
    HlmTabsImports,
    HlmBadge,
    HlmAvatarImports,
    HlmInputImports,
    HlmCardImports,
    HlmIconImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideUsers,
      lucideShieldCheck,
      lucideHistory,
      lucideSearch,
      lucideUserPlus,
      lucideMail,
      lucideMoreHorizontal,
      lucideCheckCircle2,
      lucideAlertCircle,
      lucideClock,
      lucideShield,
      lucideLock,
      lucideUnlock,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 sm:p-6 lg:p-8 space-y-8 animate-in fade-in duration-500">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-3xl font-bold tracking-tight text-foreground">
            {{ 'admin.userManagement.title' | transloco }}
          </h2>
          <div class="flex items-center gap-2 mt-1">
            <p class="text-muted-foreground italic">
              {{ 'admin.userManagement.subtitle' | transloco }}
            </p>
            @if (isAdmin()) {
              <div
                class="flex items-center gap-1.5 px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-md text-[10px] font-bold border border-green-200 dark:border-green-900/30 uppercase tracking-wider"
              >
                <ng-icon name="lucideUnlock" class="w-3 h-3"></ng-icon>
                {{ 'admin.userManagement.accessUnlocked' | transloco }}
              </div>
            } @else {
              <div
                class="flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-md text-[10px] font-bold border border-amber-200 dark:border-amber-900/30 uppercase tracking-wider"
              >
                <ng-icon name="lucideLock" class="w-3 h-3"></ng-icon>
                {{ 'admin.userManagement.readOnlyAccess' | transloco }}
              </div>
            }
          </div>
        </div>
        <button hlmBtn size="sm" class="flex items-center gap-2" [disabled]="!isAdmin()">
          <ng-icon name="lucideUserPlus" class="w-4 h-4"></ng-icon>
          {{ 'admin.userManagement.addUser' | transloco }}
        </button>
      </div>

      <div hlmTabs tab="directory" class="w-full">
        <div hlmTabsList class="grid w-full grid-cols-3 max-w-[500px] mb-8">
          <button hlmTabsTrigger="directory" class="flex items-center gap-2">
            <ng-icon name="lucideUsers" class="w-4 h-4"></ng-icon>
            {{ 'admin.userManagement.tabs.directory' | transloco }}
          </button>
          <button hlmTabsTrigger="roles" class="flex items-center gap-2">
            <ng-icon name="lucideShieldCheck" class="w-4 h-4"></ng-icon>
            {{ 'admin.userManagement.tabs.roles' | transloco }}
          </button>
          <button hlmTabsTrigger="audit" class="flex items-center gap-2">
            <ng-icon name="lucideHistory" class="w-4 h-4"></ng-icon>
            {{ 'admin.userManagement.tabs.audit' | transloco }}
          </button>
        </div>

        <!-- DIRECTORY TAB -->
        <div hlmTabsContent="directory" class="space-y-6">
          <div class="flex items-center gap-4">
            <div class="relative flex-1 max-w-sm">
              <ng-icon
                name="lucideSearch"
                class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4"
              ></ng-icon>
              <input
                hlmInput
                [placeholder]="'admin.userManagement.directory.searchPlaceholder' | transloco"
                class="pl-10 w-full"
              />
            </div>
            <span class="text-xs text-muted-foreground hidden sm:block">
              {{ 'admin.userManagement.directory.totalUsers' | transloco }}:
              <span class="font-bold text-foreground">1,248</span>
            </span>
          </div>

          <section hlmCard class="border-l-4 border-l-primary shadow-md overflow-hidden">
            <div hlmTableContainer class="w-full overflow-x-auto">
              <table hlmTable class="w-full min-w-[700px]">
                <thead hlmTHead>
                  <tr hlmTr>
                    <th hlmTh class="w-[35%]">
                      {{ 'admin.userManagement.directory.table.user' | transloco }}
                    </th>
                    <th hlmTh>{{ 'admin.userManagement.directory.table.role' | transloco }}</th>
                    <th hlmTh>{{ 'admin.userManagement.directory.table.status' | transloco }}</th>
                    <th hlmTh>
                      {{ 'admin.userManagement.directory.table.lastLogin' | transloco }}
                    </th>
                    <th hlmTh class="text-right">
                      {{ 'admin.userManagement.directory.table.actions' | transloco }}
                    </th>
                  </tr>
                </thead>
                <tbody hlmTBody>
                  @for (user of users; track user.email) {
                    <tr hlmTr class="group">
                      <td hlmTd>
                        <div class="flex items-center gap-3">
                          <hlm-avatar size="sm">
                            <img [src]="user.avatar" hlmAvatarImage [alt]="user.name" />
                            <span hlmAvatarFallback>{{ user.initials }}</span>
                          </hlm-avatar>
                          <div class="flex flex-col">
                            <span class="font-medium">{{ user.name }}</span>
                            <span class="text-xs text-muted-foreground">{{ user.email }}</span>
                          </div>
                        </div>
                      </td>
                      <td hlmTd>
                        <span hlmBadge [variant]="user.roleVariant" class="text-[10px] px-2 py-0">
                          {{ user.role }}
                        </span>
                      </td>
                      <td hlmTd>
                        <div class="flex items-center gap-2">
                          <div
                            class="w-2 h-2 rounded-full"
                            [class]="
                              user.status === 'Active'
                                ? 'bg-green-500 shadow-[0_0_5px_green]'
                                : 'bg-slate-400'
                            "
                          ></div>
                          <span class="text-sm">{{ user.status }}</span>
                        </div>
                      </td>
                      <td hlmTd class="text-muted-foreground text-sm">
                        {{ user.lastLogin }}
                      </td>
                      <td hlmTd class="text-right">
                        <button hlmBtn variant="ghost" size="icon-xs">
                          <ng-icon name="lucideMoreHorizontal" class="w-4 h-4"></ng-icon>
                        </button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <!-- ROLES TAB -->
        <div hlmTabsContent="roles" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2">
            <section hlmCard class="border-l-4 border-l-blue-500 shadow-sm">
              <div hlmCardHeader>
                <div class="flex items-center gap-3">
                  <div class="p-2 bg-blue-100 dark:bg-blue-900/30 rounded text-blue-600">
                    <ng-icon name="lucideShield" class="w-5 h-5"></ng-icon>
                  </div>
                  <div>
                    <h3 hlmCardTitle>{{ 'admin.userManagement.roles.admin.title' | transloco }}</h3>
                    <p hlmCardDescription>
                      {{ 'admin.userManagement.roles.admin.desc' | transloco }}
                    </p>
                  </div>
                </div>
              </div>
              <div hlmCardContent class="text-sm space-y-2">
                <p class="flex items-center gap-2">
                  <span class="text-green-500">✔</span>
                  {{ 'admin.userManagement.roles.admin.userManagement' | transloco }}
                </p>
                <p class="flex items-center gap-2">
                  <span class="text-green-500">✔</span>
                  {{ 'admin.userManagement.roles.admin.serverConfig' | transloco }}
                </p>
                <p class="flex items-center gap-2">
                  <span class="text-green-500">✔</span>
                  {{ 'admin.userManagement.roles.admin.billingAccess' | transloco }}
                </p>
                <p class="flex items-center gap-2 font-bold mt-4 text-blue-600">
                  {{ 'admin.userManagement.roles.usersCount' | transloco }}: 4
                </p>
              </div>
            </section>

            <section hlmCard class="border-l-4 border-l-amber-500 shadow-sm">
              <div hlmCardHeader>
                <div class="flex items-center gap-3">
                  <div class="p-2 bg-amber-100 dark:bg-amber-900/30 rounded text-amber-600">
                    <ng-icon name="lucideUsers" class="w-5 h-5"></ng-icon>
                  </div>
                  <div>
                    <h3 hlmCardTitle>
                      {{ 'admin.userManagement.roles.editor.title' | transloco }}
                    </h3>
                    <p hlmCardDescription>
                      {{ 'admin.userManagement.roles.editor.desc' | transloco }}
                    </p>
                  </div>
                </div>
              </div>
              <div hlmCardContent class="text-sm space-y-2">
                <p class="flex items-center gap-2">
                  <span class="text-green-500">✔</span>
                  {{ 'admin.userManagement.roles.editor.contentEditing' | transloco }}
                </p>
                <p class="flex items-center gap-2">
                  <span class="text-green-500">✔</span>
                  {{ 'admin.userManagement.roles.editor.fileUploads' | transloco }}
                </p>
                <p class="flex items-center gap-2 text-muted-foreground">
                  ✖ {{ 'admin.userManagement.roles.editor.securityManagement' | transloco }}
                </p>
                <p class="flex items-center gap-2 font-bold mt-4 text-amber-600">
                  {{ 'admin.userManagement.roles.usersCount' | transloco }}: 18
                </p>
              </div>
            </section>
          </div>
        </div>

        <!-- AUDIT TAB -->
        <div hlmTabsContent="audit" class="space-y-4">
          <section hlmCard class="bg-muted/20 border-dashed shadow-inner">
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'admin.userManagement.audit.title' | transloco }}</h3>
              <p hlmCardDescription>{{ 'admin.userManagement.audit.desc' | transloco }}</p>
            </div>
            <div hlmCardContent class="space-y-4">
              <div class="flex gap-4 p-3 bg-background rounded-lg border">
                <div class="text-blue-500 pt-1">
                  <ng-icon name="lucideCheckCircle2" class="w-5 h-5"></ng-icon>
                </div>
                <div class="space-y-1">
                  <p class="text-sm font-medium">
                    {{ 'admin.userManagement.audit.events.loginSuccess' | transloco }}:
                    <span class="text-primary">jackson.lee&#64;email.com</span>
                  </p>
                  <div class="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span class="flex items-center gap-1"
                      ><ng-icon name="lucideClock" class="w-3 h-3"></ng-icon> 2
                      {{ 'admin.userManagement.audit.time.minutesAgo' | transloco }}</span
                    >
                    <span class="flex items-center gap-1">IP: 192.168.1.45</span>
                  </div>
                </div>
              </div>

              <div
                class="flex gap-4 p-3 bg-background rounded-lg border border-red-200 dark:border-red-900/30"
              >
                <div class="text-red-500 pt-1">
                  <ng-icon name="lucideAlertCircle" class="w-5 h-5"></ng-icon>
                </div>
                <div class="space-y-1">
                  <p class="text-sm font-medium">
                    {{ 'admin.userManagement.audit.events.passwordResetFailed' | transloco }}:
                    <span class="text-destructive">unauthorized_bot</span>
                  </p>
                  <div class="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span class="flex items-center gap-1"
                      ><ng-icon name="lucideClock" class="w-3 h-3"></ng-icon> 15
                      {{ 'admin.userManagement.audit.time.minutesAgo' | transloco }}</span
                    >
                    <span class="flex items-center gap-1 text-destructive"
                      >{{ 'admin.userManagement.audit.meta.location' | transloco }}: Russia ({{
                        'admin.userManagement.audit.meta.blocked' | transloco
                      }})</span
                    >
                  </div>
                </div>
              </div>

              <div class="flex gap-4 p-3 bg-background rounded-lg border">
                <div class="text-amber-500 pt-1">
                  <ng-icon name="lucideShield" class="w-5 h-5"></ng-icon>
                </div>
                <div class="space-y-1">
                  <p class="text-sm font-medium">
                    {{ 'admin.userManagement.audit.events.roleChanged' | transloco }}:
                    <span class="font-bold">Sarah Smith</span>
                    {{ 'admin.userManagement.audit.events.movedTo' | transloco }}
                    <span class="text-blue-600">Admin</span>
                  </p>
                  <div class="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span class="flex items-center gap-1"
                      ><ng-icon name="lucideClock" class="w-3 h-3"></ng-icon> 1
                      {{ 'admin.userManagement.audit.time.hourAgo' | transloco }}</span
                    >
                    <span class="flex items-center gap-1"
                      >{{ 'admin.userManagement.audit.meta.by' | transloco }}: system_root</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
})
export class UserManagementComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('admin.userManagement.seo.title'),
        description: this.transloco.translate('admin.userManagement.seo.description'),
        index: false,
      });
    });
  }
  private readonly _authService = inject(AuthService);
  protected readonly isAdmin = computed(() =>
    this._authService.currentUser()?.roles?.includes('admin'),
  );

  users = [
    {
      name: 'Olivia Martin',
      email: 'olivia.martin&#64;email.com',
      role: 'Admin',
      roleVariant: 'default' as const,
      status: 'Active',
      lastLogin: '2 mins ago',
      initials: 'OM',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia',
    },
    {
      name: 'Jackson Lee',
      email: 'jackson.lee&#64;email.com',
      role: 'Editor',
      roleVariant: 'secondary' as const,
      status: 'Active',
      lastLogin: '1 hour ago',
      initials: 'JL',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jackson',
    },
    {
      name: 'Sarah Smith',
      email: 'sarah.s&#64;email.com',
      role: 'Editor',
      roleVariant: 'secondary' as const,
      status: 'Inactive',
      lastLogin: '3 days ago',
      initials: 'SS',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    {
      name: 'William Kim',
      email: 'will&#64;email.com',
      role: 'Viewer',
      roleVariant: 'outline' as const,
      status: 'Active',
      lastLogin: 'Yesterday',
      initials: 'WK',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=William',
    },
  ];
}
