import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provideIcons } from '@ng-icons/core';
import {
  lucideFolder,
  lucideFile,
  lucideFileText,
  lucideImage,
  lucideFileVideo,
  lucideMoreVertical,
  lucidePlus,
  lucideUploadCloud,
  lucideHardDrive,
  lucideTrash2,
  lucideDownload,
  lucideExternalLink,
  lucideSearch,
  lucideLock,
  lucideUnlock,
} from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { AuthService } from '../../../auth/auth.service';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-filesystem',
  standalone: true,
  imports: [
    CommonModule,
    HlmButton,
    HlmTableImports,
    HlmTabsImports,
    HlmProgressImports,
    HlmBadge,
    HlmIconImports,
    HlmInputImports,
    HlmCardImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideFolder,
      lucideFile,
      lucideFileText,
      lucideImage,
      lucideFileVideo,
      lucideMoreVertical,
      lucidePlus,
      lucideUploadCloud,
      lucideHardDrive,
      lucideTrash2,
      lucideDownload,
      lucideExternalLink,
      lucideSearch,
      lucideLock,
      lucideUnlock,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 sm:p-6 lg:p-8 space-y-8 animate-in fade-in duration-500">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-3xl font-bold tracking-tight">
            {{ 'admin.filesystem.title' | transloco }}
          </h2>
          <div class="flex items-center gap-2 mt-1">
            <p class="text-muted-foreground italic">
              {{ 'admin.filesystem.subtitle' | transloco }}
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
        <div class="flex items-center gap-2">
          <button
            hlmBtn
            variant="outline"
            size="sm"
            class="flex items-center gap-2"
            [disabled]="!isAdmin()"
          >
            <ng-icon name="lucideUploadCloud" class="w-4 h-4"></ng-icon>
            {{ 'admin.filesystem.actions.upload' | transloco }}
          </button>
          <button hlmBtn size="sm" class="flex items-center gap-2" [disabled]="!isAdmin()">
            <ng-icon name="lucidePlus" class="w-4 h-4"></ng-icon>
            {{ 'admin.filesystem.actions.newFolder' | transloco }}
          </button>
        </div>
      </div>

      <div hlmTabs tab="explorer" class="w-full">
        <div hlmTabsList class="grid w-full grid-cols-3 max-w-[450px] mb-8">
          <button hlmTabsTrigger="explorer" class="flex items-center gap-2">
            <ng-icon name="lucideFolder" class="w-4 h-4"></ng-icon>
            {{ 'admin.filesystem.tabs.explorer' | transloco }}
          </button>
          <button hlmTabsTrigger="uploads" class="flex items-center gap-2">
            <ng-icon name="lucideUploadCloud" class="w-4 h-4"></ng-icon>
            {{ 'admin.filesystem.tabs.uploads' | transloco }}
          </button>
          <button hlmTabsTrigger="health" class="flex items-center gap-2">
            <ng-icon name="lucideHardDrive" class="w-4 h-4"></ng-icon>
            {{ 'admin.filesystem.tabs.health' | transloco }}
          </button>
        </div>

        <!-- EXPLORER TAB -->
        <div hlmTabsContent="explorer" class="space-y-6">
          <div class="flex items-center gap-4 mb-4">
            <div class="relative flex-1 max-w-sm">
              <ng-icon
                name="lucideSearch"
                class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4"
              ></ng-icon>
              <input
                hlmInput
                [placeholder]="'admin.filesystem.explorer.filterPlaceholder' | transloco"
                class="pl-10 w-full"
              />
            </div>
            <div class="text-sm text-muted-foreground">
              {{ 'admin.filesystem.explorer.location' | transloco }}:
              <span class="font-mono text-foreground">/var/www/assets/public</span>
            </div>
          </div>

          <section hlmCard class="border-l-4 border-l-blue-500 overflow-hidden shadow-md">
            <div hlmTableContainer class="w-full overflow-x-auto">
              <table hlmTable class="w-full min-w-[600px]">
                <thead hlmTHead>
                  <tr hlmTr>
                    <th hlmTh class="w-[40%]">
                      {{ 'admin.filesystem.explorer.table.name' | transloco }}
                    </th>
                    <th hlmTh>{{ 'admin.filesystem.explorer.table.type' | transloco }}</th>
                    <th hlmTh>{{ 'admin.filesystem.explorer.table.size' | transloco }}</th>
                    <th hlmTh>{{ 'admin.filesystem.explorer.table.modified' | transloco }}</th>
                    <th hlmTh class="text-right">
                      {{ 'admin.filesystem.explorer.table.actions' | transloco }}
                    </th>
                  </tr>
                </thead>
                <tbody hlmTBody>
                  @for (file of files; track file.name) {
                    <tr hlmTr class="group">
                      <td hlmTd class="font-medium">
                        <div class="flex items-center gap-3">
                          <ng-icon
                            [name]="file.icon"
                            [class]="file.iconClass + ' w-5 h-5'"
                          ></ng-icon>
                          <span>{{ file.name }}</span>
                        </div>
                      </td>
                      <td hlmTd>
                        <span hlmBadge variant="outline" class="text-[10px] uppercase">
                          {{ file.type }}
                        </span>
                      </td>
                      <td hlmTd class="text-muted-foreground">{{ file.size }}</td>
                      <td hlmTd class="text-muted-foreground">{{ file.modified }}</td>
                      <td hlmTd class="text-right">
                        <div
                          class="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <button
                            hlmBtn
                            variant="ghost"
                            size="icon-xs"
                            [title]="'admin.filesystem.actions.download' | transloco"
                          >
                            <ng-icon name="lucideDownload" class="w-4 h-4"></ng-icon>
                          </button>
                          <button
                            hlmBtn
                            variant="ghost"
                            size="icon-xs"
                            [title]="'admin.filesystem.actions.details' | transloco"
                          >
                            <ng-icon name="lucideExternalLink" class="w-4 h-4"></ng-icon>
                          </button>
                          <button
                            hlmBtn
                            variant="ghost"
                            size="icon-xs"
                            class="text-destructive hover:text-destructive"
                            [title]="'admin.filesystem.actions.delete' | transloco"
                          >
                            <ng-icon name="lucideTrash2" class="w-4 h-4"></ng-icon>
                          </button>
                        </div>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <!-- UPLOADS TAB -->
        <div hlmTabsContent="uploads" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2">
            <section hlmCard class="border-l-4 border-l-green-500 shadow-sm">
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'admin.filesystem.uploads.active.title' | transloco }}</h3>
                <p hlmCardDescription>{{ 'admin.filesystem.uploads.active.desc' | transloco }}</p>
              </div>
              <div hlmCardContent class="space-y-6">
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span class="font-medium">marketing_campaign_v2.mp4</span>
                    <span class="text-primary">72%</span>
                  </div>
                  <hlm-progress class="h-2" value="72">
                    <hlm-progress-indicator class="bg-primary" />
                  </hlm-progress>
                  <p class="text-[10px] text-muted-foreground italic">
                    {{ 'admin.filesystem.uploads.active.target' | transloco }}: S3-Stable-North-01
                  </p>
                </div>

                <div
                  class="space-y-2 text-muted-foreground/60 italic border rounded-lg p-4 bg-muted/20"
                >
                  <div class="flex items-center gap-3">
                    <ng-icon name="lucideUploadCloud" class="w-5 h-5 animate-pulse"></ng-icon>
                    <p class="text-xs">
                      {{ 'admin.filesystem.uploads.active.waiting' | transloco }}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'admin.filesystem.uploads.history.title' | transloco }}</h3>
                <p hlmCardDescription>{{ 'admin.filesystem.uploads.history.desc' | transloco }}</p>
              </div>
              <div hlmCardContent>
                <div class="space-y-4">
                  <div class="flex items-start gap-3 text-sm pb-3 border-b">
                    <div class="p-2 rounded bg-green-100 dark:bg-green-950/30 text-green-600">
                      <ng-icon name="lucideFile" class="w-4 h-4"></ng-icon>
                    </div>
                    <div>
                      <p class="font-medium">report_q1_final.pdf</p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'admin.filesystem.uploads.history.uploadedBy' | transloco }} Jack 2
                        {{ 'admin.filesystem.uploads.history.hours' | transloco }}
                        {{ 'admin.filesystem.uploads.history.ago' | transloco }}
                      </p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 text-sm pb-3 border-b">
                    <div class="p-2 rounded bg-blue-100 dark:bg-blue-950/30 text-blue-600">
                      <ng-icon name="lucideFolder" class="w-4 h-4"></ng-icon>
                    </div>
                    <div>
                      <p class="font-medium">
                        {{ 'admin.filesystem.uploads.history.createdFolder' | transloco }}
                        /assets/images/winter
                      </p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'admin.filesystem.uploads.history.adminAction' | transloco }} 5
                        {{ 'admin.filesystem.uploads.history.hours' | transloco }}
                        {{ 'admin.filesystem.uploads.history.ago' | transloco }}
                      </p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 text-sm">
                    <div class="p-2 rounded bg-red-100 dark:bg-red-950/30 text-red-600">
                      <ng-icon name="lucideTrash2" class="w-4 h-4"></ng-icon>
                    </div>
                    <div>
                      <p class="font-medium">
                        {{ 'admin.filesystem.uploads.history.deleted' | transloco }}
                        temp_cache_09.tmp
                      </p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'admin.filesystem.uploads.history.systemCleanup' | transloco }} 1
                        {{ 'admin.filesystem.uploads.history.day' | transloco }}
                        {{ 'admin.filesystem.uploads.history.ago' | transloco }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <!-- HEALTH TAB -->
        <div hlmTabsContent="health" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-3">
            <article hlmCard class="bg-muted/20">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {{ 'admin.filesystem.health.capacity' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-3xl font-bold">2.0 TB</div>
                <p class="text-xs text-green-500 mt-1 flex items-center gap-1">
                  <ng-icon name="lucideHardDrive" class="w-3 h-3"></ng-icon>
                  NVMe Enterprise SSD
                </p>
              </div>
            </article>

            <article hlmCard class="bg-muted/20">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {{ 'admin.filesystem.health.used' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-3xl font-bold text-amber-600">1.4 TB</div>
                <p class="text-xs text-muted-foreground mt-1">
                  70% {{ 'admin.filesystem.health.reached' | transloco }}
                </p>
              </div>
            </article>

            <article hlmCard class="bg-muted/20">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {{ 'admin.filesystem.health.remaining' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-3xl font-bold">0.6 TB</div>
                <p class="text-xs text-muted-foreground mt-1">
                  {{ 'admin.filesystem.health.exhaustion' | transloco }}: 4
                  {{ 'admin.filesystem.health.months' | transloco }}
                </p>
              </div>
            </article>
          </div>

          <section hlmCard class="shadow-inner bg-background/50">
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'admin.filesystem.health.distribution.title' | transloco }}</h3>
              <p hlmCardDescription>
                {{ 'admin.filesystem.health.distribution.desc' | transloco }}
              </p>
            </div>
            <div hlmCardContent class="space-y-8">
              <div class="space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="font-mono">/dev/sda1 (OS & System)</span>
                  <span class="font-medium">45%</span>
                </div>
                <hlm-progress class="h-3" value="45">
                  <hlm-progress-indicator class="bg-blue-500" />
                </hlm-progress>
              </div>

              <div class="space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="font-mono">/mnt/data (Media & Assets)</span>
                  <span class="font-medium text-amber-600">88%</span>
                </div>
                <hlm-progress class="h-3" value="88">
                  <hlm-progress-indicator
                    class="bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                  />
                </hlm-progress>
                <p class="text-[10px] text-destructive italic">
                  {{ 'admin.filesystem.health.distribution.warning' | transloco }}
                </p>
              </div>

              <div class="space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="font-mono">/mnt/backup (Safe Storage)</span>
                  <span class="font-medium">12%</span>
                </div>
                <hlm-progress class="h-3" value="12">
                  <hlm-progress-indicator class="bg-green-500" />
                </hlm-progress>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
})
export class FilesystemComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('admin.filesystem.seo.title'),
        description: this.transloco.translate('admin.filesystem.seo.description'),
        index: false,
      });
    });
  }
  private readonly _authService = inject(AuthService);
  protected readonly isAdmin = computed(() =>
    this._authService.currentUser()?.roles?.includes('admin'),
  );

  files = [
    {
      name: 'Documents',
      type: 'Folder',
      size: '--',
      modified: 'Feb 12, 2026',
      icon: 'lucideFolder',
      iconClass: 'text-blue-500 fill-blue-500/20',
    },
    {
      name: 'Images',
      type: 'Folder',
      size: '--',
      modified: 'Feb 14, 2026',
      icon: 'lucideFolder',
      iconClass: 'text-amber-500 fill-amber-500/20',
    },
    {
      name: 'annual_report_2025.pdf',
      type: 'PDF',
      size: '4.2 MB',
      modified: 'Jan 20, 2026',
      icon: 'lucideFileText',
      iconClass: 'text-red-500',
    },
    {
      name: 'hero_background.jpg',
      type: 'Image',
      size: '1.8 MB',
      modified: 'Feb 05, 2026',
      icon: 'lucideImage',
      iconClass: 'text-purple-500',
    },
    {
      name: 'product_demo.mp4',
      type: 'Video',
      size: '124.5 MB',
      modified: 'Feb 15, 2026',
      icon: 'lucideFileVideo',
      iconClass: 'text-sky-500',
    },
    {
      name: 'notes.txt',
      type: 'Text',
      size: '12 KB',
      modified: 'Yesterday',
      icon: 'lucideFile',
      iconClass: 'text-slate-500',
    },
  ];
}
