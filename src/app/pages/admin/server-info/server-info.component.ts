import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provideIcons } from '@ng-icons/core';
import {
  lucideCpu,
  lucideNetwork,
  lucideBox,
  lucideInfo,
  lucideServer,
  lucideZap,
  lucideDatabase,
  lucideThermometer,
  lucideActivity,
  lucideGlobe,
  lucideWifi,
  lucideCode2,
  lucideTerminal,
  lucideLock,
  lucideUnlock,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { AuthService } from '../../../auth/auth.service';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-server-info',
  standalone: true,
  imports: [
    CommonModule,
    HlmCardImports,
    HlmTabsImports,
    HlmProgressImports,
    HlmTableImports,
    HlmBadge,
    HlmIconImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideCpu,
      lucideNetwork,
      lucideBox,
      lucideInfo,
      lucideServer,
      lucideZap,
      lucideDatabase,
      lucideThermometer,
      lucideActivity,
      lucideGlobe,
      lucideWifi,
      lucideCode2,
      lucideTerminal,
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
            {{ 'admin.serverInfo.title' | transloco }}
          </h2>
          <div class="flex items-center gap-2 mt-1">
            <p class="text-muted-foreground italic">
              {{ 'admin.serverInfo.subtitle' | transloco }}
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
        <div class="flex items-center gap-3">
          <div
            class="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-xs font-bold border border-green-200 dark:border-green-900/30"
          >
            <div class="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
            {{ 'admin.serverInfo.systemOnline' | transloco }}
          </div>
        </div>
      </div>

      <div hlmTabs tab="hardware" class="w-full">
        <div hlmTabsList class="grid w-full grid-cols-3 max-w-[500px] mb-8">
          <button hlmTabsTrigger="hardware" class="flex items-center gap-2">
            <ng-icon name="lucideCpu" class="w-4 h-4"></ng-icon>
            {{ 'admin.serverInfo.tabs.hardware' | transloco }}
          </button>
          <button hlmTabsTrigger="network" class="flex items-center gap-2">
            <ng-icon name="lucideNetwork" class="w-4 h-4"></ng-icon>
            {{ 'admin.serverInfo.tabs.network' | transloco }}
          </button>
          <button hlmTabsTrigger="runtime" class="flex items-center gap-2">
            <ng-icon name="lucideBox" class="w-4 h-4"></ng-icon>
            {{ 'admin.serverInfo.tabs.runtime' | transloco }}
          </button>
        </div>

        <!-- HARDWARE TAB -->
        <div hlmTabsContent="hardware" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <article hlmCard class="border-t-4 border-t-primary">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase text-muted-foreground">
                  {{ 'admin.serverInfo.hardware.cpuLoad' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">12.4%</div>
                <hlm-progress class="h-1.5 mt-2" value="12">
                  <hlm-progress-indicator class="bg-primary" />
                </hlm-progress>
              </div>
            </article>

            <article hlmCard class="border-t-4 border-t-blue-500">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase text-muted-foreground">
                  {{ 'admin.serverInfo.hardware.memoryBuffer' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">4.2 GB</div>
                <hlm-progress class="h-1.5 mt-2" value="26">
                  <hlm-progress-indicator class="bg-blue-500" />
                </hlm-progress>
              </div>
            </article>

            <article hlmCard class="border-t-4 border-t-amber-500">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase text-muted-foreground">
                  {{ 'admin.serverInfo.hardware.systemTemp' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">42°C</div>
                <p class="text-[10px] text-muted-foreground mt-1 italic">
                  {{ 'admin.serverInfo.hardware.optimalRange' | transloco }}
                </p>
              </div>
            </article>

            <article hlmCard class="border-t-4 border-t-green-500">
              <div hlmCardHeader class="pb-2">
                <h3 class="text-xs font-semibold uppercase text-muted-foreground">
                  {{ 'admin.serverInfo.hardware.ioOps' | transloco }}
                </h3>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">1.2k/s</div>
                <p class="text-[10px] text-muted-foreground mt-1 italic">
                  {{ 'admin.serverInfo.hardware.driveHealth' | transloco }}: 99.8%
                </p>
              </div>
            </article>
          </div>

          <section hlmCard>
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'admin.serverInfo.hardware.resourceDist.title' | transloco }}</h3>
              <p hlmCardDescription>
                {{ 'admin.serverInfo.hardware.resourceDist.desc' | transloco }}
              </p>
            </div>
            <div hlmCardContent class="grid gap-8 md:grid-cols-2">
              <div class="space-y-4">
                <div class="space-y-2">
                  <div class="flex justify-between text-sm font-medium">
                    <span class="flex items-center gap-2"
                      ><ng-icon name="lucideZap" class="w-4 h-4 text-amber-500"></ng-icon>
                      {{ 'admin.serverInfo.hardware.resourceDist.powerUsage' | transloco }}</span
                    >
                    <span>145W</span>
                  </div>
                  <hlm-progress class="h-2" value="30">
                    <hlm-progress-indicator class="bg-amber-500" />
                  </hlm-progress>
                </div>
                <div class="space-y-2">
                  <div class="flex justify-between text-sm font-medium">
                    <span class="flex items-center gap-2"
                      ><ng-icon name="lucideDatabase" class="w-4 h-4 text-primary"></ng-icon>
                      {{ 'admin.serverInfo.hardware.resourceDist.dbCache' | transloco }}</span
                    >
                    <span
                      >89% {{ 'admin.serverInfo.hardware.resourceDist.hitRate' | transloco }}</span
                    >
                  </div>
                  <hlm-progress class="h-2" value="89">
                    <hlm-progress-indicator class="bg-primary" />
                  </hlm-progress>
                </div>
              </div>
              <div class="p-4 rounded-lg bg-muted/30 border space-y-3">
                <h4 class="text-sm font-bold flex items-center gap-2">
                  <ng-icon name="lucideInfo" class="w-4 h-4 text-blue-500"></ng-icon>
                  {{ 'admin.serverInfo.hardware.specs.title' | transloco }}
                </h4>
                <ul class="text-xs space-y-2 text-muted-foreground font-mono">
                  <li class="flex justify-between">
                    <span>{{ 'admin.serverInfo.hardware.specs.model' | transloco }}:</span>
                    <span class="text-foreground">Hetzner CAX41 (ARM64)</span>
                  </li>
                  <li class="flex justify-between">
                    <span>{{ 'admin.serverInfo.hardware.specs.cores' | transloco }}:</span>
                    <span class="text-foreground">16 vCPUs</span>
                  </li>
                  <li class="flex justify-between">
                    <span>{{ 'admin.serverInfo.hardware.specs.architecture' | transloco }}:</span>
                    <span class="text-foreground">Ampere Altra</span>
                  </li>
                  <li class="flex justify-between">
                    <span>{{ 'admin.serverInfo.hardware.specs.uptime' | transloco }}:</span>
                    <span class="text-foreground">42 days, 14:22:01</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <!-- NETWORK TAB -->
        <div hlmTabsContent="network" class="space-y-6">
          <section hlmCard class="border-l-4 border-l-cyan-500 shadow-sm overflow-hidden">
            <div hlmTableContainer class="w-full overflow-x-auto">
              <table hlmTable class="w-full min-w-[600px]">
                <thead hlmTHead>
                  <tr hlmTr>
                    <th hlmTh>{{ 'admin.serverInfo.network.table.interface' | transloco }}</th>
                    <th hlmTh>{{ 'admin.serverInfo.network.table.ipv4' | transloco }}</th>
                    <th hlmTh>{{ 'admin.serverInfo.network.table.status' | transloco }}</th>
                    <th hlmTh>{{ 'admin.serverInfo.network.table.bandwidth' | transloco }}</th>
                    <th hlmTh class="text-right">
                      {{ 'admin.serverInfo.network.table.usage' | transloco }}
                    </th>
                  </tr>
                </thead>
                <tbody hlmTBody>
                  <tr hlmTr>
                    <td hlmTd class="font-mono">eth0</td>
                    <td hlmTd class="font-mono">157.90.142.23</td>
                    <td hlmTd>
                      <hlm-badge>{{ 'admin.serverInfo.network.active' | transloco }}</hlm-badge>
                    </td>
                    <td hlmTd>10 Gbps</td>
                    <td hlmTd class="text-right font-medium text-blue-600">4.2 GB/h</td>
                  </tr>
                  <tr hlmTr>
                    <td hlmTd class="font-mono">lo</td>
                    <td hlmTd class="font-mono">127.0.0.1</td>
                    <td hlmTd>
                      <hlm-badge variant="secondary">{{
                        'admin.serverInfo.network.local' | transloco
                      }}</hlm-badge>
                    </td>
                    <td hlmTd>--</td>
                    <td hlmTd class="text-right text-muted-foreground">--</td>
                  </tr>
                  <tr hlmTr>
                    <td hlmTd class="font-mono">docker0</td>
                    <td hlmTd class="font-mono">172.17.0.1</td>
                    <td hlmTd>
                      <hlm-badge variant="outline">{{
                        'admin.serverInfo.network.bridge' | transloco
                      }}</hlm-badge>
                    </td>
                    <td hlmTd>1 Gbps</td>
                    <td hlmTd class="text-right font-medium text-green-600">124 MB/h</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div class="grid gap-6 md:grid-cols-2">
            <article hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle class="flex items-center gap-2">
                  <ng-icon name="lucideGlobe" class="w-5 h-5 text-cyan-500"></ng-icon>
                  {{ 'admin.serverInfo.network.geo.title' | transloco }}
                </h3>
              </div>
              <div hlmCardContent class="text-sm space-y-2 italic text-muted-foreground">
                <p>{{ 'admin.serverInfo.network.geo.datacenter' | transloco }}: FSN1-DC14</p>
                <p>
                  {{ 'admin.serverInfo.network.geo.location' | transloco }}: Falkenstein, Germany
                </p>
                <p>{{ 'admin.serverInfo.network.geo.isp' | transloco }}: Hetzner Online GmbH</p>
              </div>
            </article>
            <article hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle class="flex items-center gap-2">
                  <ng-icon name="lucideWifi" class="w-5 h-5 text-primary"></ng-icon>
                  {{ 'admin.serverInfo.network.latency.title' | transloco }}
                </h3>
              </div>
              <div hlmCardContent class="text-sm space-y-2 font-mono">
                <p class="flex justify-between">
                  <span>API Gateway:</span> <span class="text-green-500">12ms</span>
                </p>
                <p class="flex justify-between">
                  <span>Main DB:</span> <span class="text-green-500">0.8ms</span>
                </p>
                <p class="flex justify-between">
                  <span>S3 Storage:</span> <span class="text-blue-500">24ms</span>
                </p>
              </div>
            </article>
          </div>
        </div>

        <!-- RUNTIME TAB -->
        <div hlmTabsContent="runtime" class="space-y-6">
          <section hlmCard class="bg-gradient-to-br from-green-500/5 to-blue-500/5">
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'admin.serverInfo.runtime.software.title' | transloco }}</h3>
              <p hlmCardDescription>
                {{ 'admin.serverInfo.runtime.software.desc' | transloco }}
              </p>
            </div>
            <div hlmCardContent class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div class="p-4 rounded border bg-background flex items-center gap-4">
                <div class="p-2 bg-red-100 dark:bg-red-950/30 rounded text-red-600">
                  <ng-icon name="lucideCode2" class="w-6 h-6"></ng-icon>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">
                    {{ 'admin.serverInfo.runtime.software.angular' | transloco }}
                  </p>
                  <p class="font-bold">v20.1.4 (LTS)</p>
                </div>
              </div>
              <div class="p-4 rounded border bg-background flex items-center gap-4">
                <div class="p-2 bg-blue-100 dark:bg-blue-950/30 rounded text-blue-600">
                  <ng-icon name="lucideTerminal" class="w-6 h-6"></ng-icon>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">
                    {{ 'admin.serverInfo.runtime.software.node' | transloco }}
                  </p>
                  <p class="font-bold">v22.12.0</p>
                </div>
              </div>
              <div class="p-4 rounded border bg-background flex items-center gap-4">
                <div class="p-2 bg-sky-100 dark:bg-sky-950/30 rounded text-sky-600">
                  <ng-icon name="lucideDatabase" class="w-6 h-6"></ng-icon>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">
                    {{ 'admin.serverInfo.runtime.software.os' | transloco }}
                  </p>
                  <p class="font-bold">Ubuntu 24.04.1 LTS</p>
                </div>
              </div>
            </div>
          </section>

          <section hlmCard>
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'admin.serverInfo.runtime.microservices.title' | transloco }}</h3>
            </div>
            <div hlmCardContent>
              <div class="flex flex-wrap gap-2">
                <hlm-badge variant="secondary">AUTH-GATEWAY</hlm-badge>
                <hlm-badge variant="secondary">ANALYTICS-ENGINE</hlm-badge>
                <hlm-badge variant="secondary">FILE-PROCESSOR</hlm-badge>
                <hlm-badge variant="secondary">EMAIL-QUEUE</hlm-badge>
                <hlm-badge variant="outline" class="border-green-500 text-green-600 font-bold"
                  >+ {{ 'admin.serverInfo.runtime.microservices.active' | transloco }}</hlm-badge
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
})
export class ServerInfoComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('admin.serverInfo.seo.title'),
        description: this.transloco.translate('admin.serverInfo.seo.description'),
        index: false,
      });
    });
  }
  private readonly _authService = inject(AuthService);
  protected readonly isAdmin = computed(() =>
    this._authService.currentUser()?.roles?.includes('admin'),
  );
}
