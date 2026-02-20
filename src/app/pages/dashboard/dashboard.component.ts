import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideTrendingUp,
  lucideUsers,
  lucideCreditCard,
  lucideActivity,
  lucideArrowUpRight,
  lucideArrowDownRight,
  lucideDollarSign,
  lucideSearch,
  lucideTerminal,
  lucideSettings,
  lucideShield,
  lucideRefreshCw,
  lucideAlertCircle,
  lucideChevronDown,
  lucideServer,
  lucideDatabase,
  lucideZap,
  lucideLock,
  lucideEye,
  lucideShieldAlert,
  lucideCheckCircle2,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmSwitchImports } from '@spartan-ng/helm/switch';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { CommonModule } from '@angular/common';
import { SeoService } from '../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NgIcon,
    HlmCardImports,
    HlmTableImports,
    HlmBadge,
    HlmButton,
    HlmAvatarImports,
    HlmProgressImports,
    HlmTabsImports,
    HlmSwitchImports,
    HlmLabelImports,
    HlmInputImports,
    HlmAlertImports,
    HlmAccordionImports,
    HlmScrollAreaImports,
    HlmSeparator,
    HlmIconImports,
    NgScrollbarModule,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideTrendingUp,
      lucideUsers,
      lucideCreditCard,
      lucideActivity,
      lucideArrowUpRight,
      lucideArrowDownRight,
      lucideDollarSign,
      lucideSearch,
      lucideTerminal,
      lucideSettings,
      lucideShield,
      lucideRefreshCw,
      lucideAlertCircle,
      lucideChevronDown,
      lucideServer,
      lucideDatabase,
      lucideZap,
      lucideLock,
      lucideEye,
      lucideShieldAlert,
      lucideCheckCircle2,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 sm:p-6 lg:p-8 space-y-8 animate-in fade-in duration-500">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">
            {{ 'dashboard.title' | transloco }}
          </h2>
          <p class="text-sm sm:text-base text-muted-foreground">
            {{ 'dashboard.subtitle' | transloco }}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative w-full sm:flex-1 md:max-w-64">
            <ng-icon
              name="lucideSearch"
              class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            ></ng-icon>
            <input
              hlmInput
              [placeholder]="'dashboard.searchPlaceholder' | transloco"
              class="pl-10 w-full"
            />
          </div>
          <button hlmBtn variant="outline" size="sm" class="hidden sm:flex items-center gap-2">
            <ng-icon name="lucideRefreshCw" class="w-4 h-4"></ng-icon>
            {{ 'dashboard.refresh' | transloco }}
          </button>
          <button hlmBtn size="sm">{{ 'dashboard.deployUpdate' | transloco }}</button>
        </div>
      </div>

      <div hlmTabs tab="overview" class="w-full">
        <div class="overflow-x-auto pb-2 -mx-1 px-1">
          <div hlmTabsList class="flex w-max sm:w-full sm:grid sm:grid-cols-5 max-w-[800px] mb-8">
            <button hlmTabsTrigger="overview">{{ 'dashboard.tabs.overview' | transloco }}</button>
            <button hlmTabsTrigger="system">{{ 'dashboard.tabs.system' | transloco }}</button>
            <button hlmTabsTrigger="infrastructure">
              {{ 'dashboard.tabs.infrastructure' | transloco }}
            </button>
            <button hlmTabsTrigger="security">{{ 'dashboard.tabs.security' | transloco }}</button>
            <button hlmTabsTrigger="logs">{{ 'dashboard.tabs.logs' | transloco }}</button>
          </div>
        </div>

        <div hlmTabsContent="overview" class="space-y-8">
          <!-- Critical Alert -->
          <div hlmAlert variant="destructive" class="mb-6">
            <ng-icon hlm name="lucideAlertCircle" />
            <h4 hlmAlertTitle>{{ 'dashboard.alerts.system.title' | transloco }}</h4>
            <p hlmAlertDesc>
              {{ 'dashboard.alerts.system.desc' | transloco }}
            </p>
          </div>

          <!-- Stats Cards -->
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <section hlmCard>
              <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
                <h3 hlmCardTitle class="text-sm font-medium">
                  {{ 'dashboard.stats.monthlyRevenue' | transloco }}
                </h3>
                <ng-icon name="lucideDollarSign" class="w-4 h-4 text-muted-foreground"></ng-icon>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">$45,231.89</div>
                <p class="text-xs text-muted-foreground">
                  <span class="text-green-500 inline-flex items-center">
                    +20.1%
                    <ng-icon name="lucideArrowUpRight" class="ml-0.5 w-3 h-3"></ng-icon>
                  </span>
                  {{ 'dashboard.stats.comparedToLastMonth' | transloco }}
                </p>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
                <h3 hlmCardTitle class="text-sm font-medium">
                  {{ 'dashboard.stats.userBase' | transloco }}
                </h3>
                <ng-icon name="lucideUsers" class="w-4 h-4 text-muted-foreground"></ng-icon>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">+2,350</div>
                <p class="text-xs text-muted-foreground">
                  <span class="text-green-500 inline-flex items-center">
                    +18%
                    <ng-icon name="lucideArrowUpRight" class="ml-0.5 w-3 h-3"></ng-icon>
                  </span>
                  {{ 'dashboard.stats.newSignups' | transloco }}
                </p>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
                <h3 hlmCardTitle class="text-sm font-medium">
                  {{ 'dashboard.stats.processedSales' | transloco }}
                </h3>
                <ng-icon name="lucideCreditCard" class="w-4 h-4 text-muted-foreground"></ng-icon>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">12,234</div>
                <p class="text-xs text-muted-foreground">
                  <span class="text-green-500 inline-flex items-center">
                    +19%
                    <ng-icon name="lucideArrowUpRight" class="ml-0.5 w-3 h-3"></ng-icon>
                  </span>
                  {{ 'dashboard.stats.totalVolume' | transloco }}
                </p>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
                <h3 hlmCardTitle class="text-sm font-medium">
                  {{ 'dashboard.stats.activeRequests' | transloco }}
                </h3>
                <ng-icon name="lucideActivity" class="w-4 h-4 text-muted-foreground"></ng-icon>
              </div>
              <div hlmCardContent>
                <div class="text-2xl font-bold">+573</div>
                <p class="text-xs text-muted-foreground">
                  <span class="text-red-500 inline-flex items-center">
                    -4%
                    <ng-icon name="lucideArrowDownRight" class="ml-0.5 w-3 h-3"></ng-icon>
                  </span>
                  {{ 'dashboard.stats.latencyImprovement' | transloco }}
                </p>
              </div>
            </section>
          </div>

          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <!-- Recent Transactions -->
            <section hlmCard class="col-span-full lg:col-span-4">
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.transactions.title' | transloco }}</h3>
                <p hlmCardDescription>{{ 'dashboard.transactions.description' | transloco }}</p>
              </div>
              <div hlmCardContent>
                <div hlmTableContainer class="w-full overflow-x-auto -mx-4 sm:mx-0">
                  <table hlmTable class="w-full min-w-[450px]">
                    <thead hlmTHead>
                      <tr hlmTr>
                        <th hlmTh class="w-1/2">
                          {{ 'dashboard.transactions.customer' | transloco }}
                        </th>
                        <th hlmTh>{{ 'dashboard.transactions.status' | transloco }}</th>
                        <th hlmTh class="text-right">
                          {{ 'dashboard.transactions.amount' | transloco }}
                        </th>
                      </tr>
                    </thead>
                    <tbody hlmTBody>
                      @for (transaction of recentTransactions; track transaction.email) {
                        <tr hlmTr>
                          <td hlmTd class="font-medium">
                            <div class="flex items-center gap-3">
                              <hlm-avatar class="h-8 w-8">
                                <img
                                  [src]="transaction.avatar"
                                  hlmAvatarImage
                                  [alt]="transaction.name"
                                />
                                <span hlmAvatarFallback>{{ transaction.initials }}</span>
                              </hlm-avatar>
                              <div class="flex flex-col">
                                <span>{{ transaction.name }}</span>
                                <span class="text-xs text-muted-foreground">{{
                                  transaction.email
                                }}</span>
                              </div>
                            </div>
                          </td>
                          <td hlmTd>
                            <span hlmBadge [variant]="transaction.statusVariant">
                              {{ transaction.status }}
                            </span>
                          </td>
                          <td hlmTd class="text-right font-medium">
                            {{ transaction.amount }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <!-- Quick Controls -->
            <section hlmCard class="col-span-full lg:col-span-3">
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.controlCenter.title' | transloco }}</h3>
                <p hlmCardDescription>{{ 'dashboard.controlCenter.description' | transloco }}</p>
              </div>
              <div hlmCardContent class="space-y-6">
                <div class="flex items-center justify-between p-3 border rounded-lg bg-muted/30">
                  <div class="space-y-0.5">
                    <label
                      hlmLabel
                      for="maintenance-mode"
                      class="text-sm font-semibold flex items-center gap-2"
                    >
                      <ng-icon name="lucideShield" class="w-4 h-4 text-primary"></ng-icon>
                      {{ 'dashboard.controlCenter.maintenanceMode' | transloco }}
                    </label>
                    <p class="text-xs text-muted-foreground">
                      {{ 'dashboard.controlCenter.maintenanceModeDesc' | transloco }}
                    </p>
                  </div>
                  <hlm-switch id="maintenance-mode"></hlm-switch>
                </div>

                <div class="flex items-center justify-between p-3 border rounded-lg bg-muted/30">
                  <div class="space-y-0.5">
                    <label
                      hlmLabel
                      for="analytics-toggle"
                      class="text-sm font-semibold flex items-center gap-2"
                    >
                      <ng-icon name="lucideTrendingUp" class="w-4 h-4 text-blue-500"></ng-icon>
                      {{ 'dashboard.controlCenter.liveAnalytics' | transloco }}
                    </label>
                    <p class="text-xs text-muted-foreground">
                      {{ 'dashboard.controlCenter.liveAnalyticsDesc' | transloco }}
                    </p>
                  </div>
                  <hlm-switch id="analytics-toggle" [checked]="true"></hlm-switch>
                </div>

                <div class="pt-4 border-t border-border">
                  <h4 class="text-sm font-semibold mb-4">
                    {{ 'dashboard.controlCenter.quickAccess' | transloco }}
                  </h4>
                  <div class="grid grid-cols-2 gap-2">
                    <button hlmBtn variant="outline" size="sm" class="justify-start gap-2">
                      <ng-icon name="lucideSettings" class="w-4 h-4"></ng-icon>
                      {{ 'dashboard.controlCenter.settings' | transloco }}
                    </button>
                    <button hlmBtn variant="outline" size="sm" class="justify-start gap-2">
                      <ng-icon name="lucideUsers" class="w-4 h-4"></ng-icon>
                      {{ 'dashboard.controlCenter.teams' | transloco }}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div hlmTabsContent="system" class="space-y-8">
          <div class="grid gap-6 lg:grid-cols-2">
            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.resourceAllocation.title' | transloco }}</h3>
                <p hlmCardDescription>
                  {{ 'dashboard.resourceAllocation.description' | transloco }}
                </p>
              </div>
              <div hlmCardContent class="space-y-8">
                <div class="space-y-2">
                  <div class="flex items-center justify-between text-sm font-medium">
                    <span>{{ 'dashboard.resourceAllocation.computeClusters' | transloco }}</span>
                    <span class="text-muted-foreground"
                      >65% {{ 'dashboard.resourceAllocation.capacity' | transloco }}</span
                    >
                  </div>
                  <hlm-progress class="h-3" value="65">
                    <hlm-progress-indicator class="bg-primary" />
                  </hlm-progress>
                  <p class="text-xs text-muted-foreground italic">
                    {{ 'dashboard.resourceAllocation.nodesInfo' | transloco }}
                  </p>
                </div>

                <div class="space-y-2">
                  <div class="flex items-center justify-between text-sm font-medium">
                    <span>{{ 'dashboard.resourceAllocation.ramUtilization' | transloco }}</span>
                    <span class="text-yellow-600"
                      >82% {{ 'dashboard.resourceAllocation.load' | transloco }}</span
                    >
                  </div>
                  <hlm-progress class="h-3" value="82">
                    <hlm-progress-indicator class="bg-yellow-500" />
                  </hlm-progress>
                  <p class="text-xs text-muted-foreground italic">
                    {{ 'dashboard.resourceAllocation.scalingInfo' | transloco }}
                  </p>
                </div>

                <div class="space-y-2">
                  <div class="flex items-center justify-between text-sm font-medium">
                    <span>{{ 'dashboard.resourceAllocation.storagePool' | transloco }}</span>
                    <span class="text-green-600"
                      >42% {{ 'dashboard.resourceAllocation.used' | transloco }}</span
                    >
                  </div>
                  <hlm-progress class="h-3" value="42">
                    <hlm-progress-indicator class="bg-green-500" />
                  </hlm-progress>
                </div>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.clusterNodes.title' | transloco }}</h3>
                <p hlmCardDescription>{{ 'dashboard.clusterNodes.description' | transloco }}</p>
              </div>
              <div hlmCardContent>
                <div class="space-y-4">
                  <div class="flex items-center justify-between py-2 border-b">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
                      ></div>
                      <span class="font-medium"
                        >Worker-01 ({{ 'dashboard.clusterNodes.primary' | transloco }})</span
                      >
                    </div>
                    <hlm-badge variant="secondary">{{
                      'dashboard.clusterNodes.active' | transloco
                    }}</hlm-badge>
                  </div>
                  <div class="flex items-center justify-between py-2 border-b">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
                      ></div>
                      <span class="font-medium"
                        >Worker-02 ({{ 'dashboard.clusterNodes.standby' | transloco }})</span
                      >
                    </div>
                    <hlm-badge variant="secondary">{{
                      'dashboard.clusterNodes.active' | transloco
                    }}</hlm-badge>
                  </div>
                  <div class="flex items-center justify-between py-2 border-b">
                    <div class="flex items-center gap-3">
                      <div class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      <span class="font-medium text-destructive"
                        >Worker-03 ({{ 'dashboard.clusterNodes.offline' | transloco }})</span
                      >
                    </div>
                    <hlm-badge variant="destructive">{{
                      'dashboard.clusterNodes.critical' | transloco
                    }}</hlm-badge>
                  </div>
                  <div class="flex items-center justify-between py-2">
                    <div class="flex items-center gap-3">
                      <div class="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <span class="font-medium">Storage-Node-A</span>
                    </div>
                    <hlm-badge variant="outline">{{
                      'dashboard.clusterNodes.maintenance' | transloco
                    }}</hlm-badge>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div hlmTabsContent="infrastructure" class="space-y-8">
          <div class="grid gap-6 lg:grid-cols-3">
            <section hlmCard class="lg:col-span-2">
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.infrastructure.clusters.title' | transloco }}</h3>
                <p hlmCardDescription>
                  {{ 'dashboard.infrastructure.clusters.description' | transloco }}
                </p>
              </div>
              <div hlmCardContent>
                <hlm-accordion hlm>
                  <hlm-accordion-item value="region-eu">
                    <h3 class="contents">
                      <button hlmAccordionTrigger>
                        <span class="flex items-center gap-2">
                          <ng-icon name="lucideServer" class="w-4 h-4 text-primary"></ng-icon>
                          {{ 'dashboard.infrastructure.clusters.euCentral' | transloco }}
                        </span>
                        <ng-icon hlmAccIcon name="lucideChevronDown" />
                      </button>
                    </h3>
                    <hlm-accordion-content>
                      <div class="grid grid-cols-2 gap-4 pt-2">
                        <div class="p-3 border rounded bg-muted/20">
                          <p class="text-xs font-semibold uppercase text-muted-foreground">
                            {{ 'dashboard.infrastructure.clusters.status' | transloco }}
                          </p>
                          <p class="text-lg font-bold text-green-500">HEALTHY</p>
                        </div>
                        <div class="p-3 border rounded bg-muted/20">
                          <p class="text-xs font-semibold uppercase text-muted-foreground">
                            {{ 'dashboard.infrastructure.clusters.load' | transloco }}
                          </p>
                          <p class="text-lg font-bold">42% Avg</p>
                        </div>
                      </div>
                      <p class="mt-4 text-sm">
                        {{ 'dashboard.infrastructure.clusters.euDesc' | transloco }}
                      </p>
                    </hlm-accordion-content>
                  </hlm-accordion-item>

                  <hlm-accordion-item value="region-us">
                    <h3 class="contents">
                      <button hlmAccordionTrigger>
                        <span class="flex items-center gap-2">
                          <ng-icon name="lucideServer" class="w-4 h-4 text-blue-500"></ng-icon>
                          {{ 'dashboard.infrastructure.clusters.usEast' | transloco }}
                        </span>
                        <ng-icon hlmAccIcon name="lucideChevronDown" />
                      </button>
                    </h3>
                    <hlm-accordion-content>
                      <p class="text-sm">
                        {{ 'dashboard.infrastructure.clusters.usDesc' | transloco }}
                      </p>
                    </hlm-accordion-content>
                  </hlm-accordion-item>
                </hlm-accordion>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.infrastructure.services.title' | transloco }}</h3>
              </div>
              <div hlmCardContent class="space-y-4">
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded bg-primary/10">
                    <ng-icon name="lucideDatabase" class="w-5 h-5 text-primary"></ng-icon>
                  </div>
                  <div>
                    <h4 class="text-sm font-semibold">
                      {{ 'dashboard.infrastructure.services.database' | transloco }}
                    </h4>
                    <p class="text-xs text-muted-foreground">
                      {{ 'dashboard.infrastructure.services.databaseDesc' | transloco }}
                    </p>
                  </div>
                </div>
                <div hlmSeparator></div>
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded bg-yellow-500/10">
                    <ng-icon name="lucideZap" class="w-5 h-5 text-yellow-600"></ng-icon>
                  </div>
                  <div>
                    <h4 class="text-sm font-semibold">
                      {{ 'dashboard.infrastructure.services.cache' | transloco }}
                    </h4>
                    <p class="text-xs text-muted-foreground">
                      {{ 'dashboard.infrastructure.services.cacheDesc' | transloco }}
                    </p>
                  </div>
                </div>
                <div hlmSeparator></div>
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded bg-blue-500/10">
                    <ng-icon name="lucideActivity" class="w-5 h-5 text-blue-600"></ng-icon>
                  </div>
                  <div>
                    <h4 class="text-sm font-semibold">
                      {{ 'dashboard.infrastructure.services.api' | transloco }}
                    </h4>
                    <p class="text-xs text-muted-foreground">
                      {{ 'dashboard.infrastructure.services.apiDesc' | transloco }}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div hlmTabsContent="security" class="space-y-8">
          <div class="grid gap-6 lg:grid-cols-2">
            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.security.threats.title' | transloco }}</h3>
              </div>
              <div hlmCardContent>
                <div
                  hlmAlert
                  class="bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400"
                >
                  <ng-icon hlm name="lucideCheckCircle2" />
                  <h4 hlmAlertTitle>{{ 'dashboard.security.posture.verified' | transloco }}</h4>
                  <p hlmAlertDesc>{{ 'dashboard.security.threats.none' | transloco }}</p>
                </div>

                <div class="mt-6 space-y-4">
                  <h4 class="text-sm font-semibold">
                    {{ 'dashboard.security.posture.title' | transloco }}
                  </h4>
                  <div class="flex items-center gap-4 p-3 border rounded-lg">
                    <div class="p-2 rounded-full bg-blue-500/10">
                      <ng-icon name="lucideLock" class="w-4 h-4 text-blue-600"></ng-icon>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-medium">
                        {{ 'dashboard.security.posture.ssl.title' | transloco }}
                      </p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'dashboard.security.posture.ssl.desc' | transloco }}
                      </p>
                    </div>
                    <hlm-badge>{{ 'dashboard.security.posture.active' | transloco }}</hlm-badge>
                  </div>
                  <div class="flex items-center gap-4 p-3 border rounded-lg">
                    <div class="p-2 rounded-full bg-primary/10">
                      <ng-icon name="lucideShield" class="w-4 h-4 text-primary"></ng-icon>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-medium">
                        {{ 'dashboard.security.posture.mfa.title' | transloco }}
                      </p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'dashboard.security.posture.mfa.desc' | transloco }}
                      </p>
                    </div>
                    <hlm-badge>{{ 'dashboard.security.posture.verified' | transloco }}</hlm-badge>
                  </div>
                </div>
              </div>
            </section>

            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'dashboard.security.actions.title' | transloco }}</h3>
              </div>
              <div hlmCardContent class="space-y-6">
                <div class="grid grid-cols-2 gap-4">
                  <button hlmBtn variant="outline" class="flex items-center gap-2">
                    <ng-icon name="lucideEye" class="w-4 h-4"></ng-icon>
                    {{ 'dashboard.security.actions.scan' | transloco }}
                  </button>
                  <button hlmBtn variant="outline" class="flex items-center gap-2">
                    <ng-icon name="lucideTerminal" class="w-4 h-4"></ng-icon>
                    {{ 'dashboard.security.actions.audit' | transloco }}
                  </button>
                </div>

                <div hlmSeparator></div>

                <div class="flex items-center justify-between">
                  <div class="space-y-0.5">
                    <label
                      hlmLabel
                      for="strict-firewall"
                      class="font-semibold flex items-center gap-2"
                    >
                      <ng-icon name="lucideShieldAlert" class="w-4 h-4 text-primary"></ng-icon>
                      {{ 'dashboard.security.actions.firewall' | transloco }}
                    </label>
                    <p class="text-xs text-muted-foreground">
                      {{ 'dashboard.security.actions.firewallDesc' | transloco }}
                    </p>
                  </div>
                  <hlm-switch id="strict-firewall"></hlm-switch>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div hlmTabsContent="logs" class="space-y-4">
          <section hlmCard>
            <div hlmCardHeader class="flex items-center justify-between">
              <div>
                <h3 hlmCardTitle>{{ 'dashboard.activityFeed.title' | transloco }}</h3>
                <p hlmCardDescription>{{ 'dashboard.activityFeed.description' | transloco }}</p>
              </div>
              <button hlmBtn variant="ghost" size="sm" class="text-xs">
                {{ 'dashboard.activityFeed.exportJson' | transloco }}
              </button>
            </div>
            <div hlmCardContent>
              <ng-scrollbar hlm class="h-[400px] w-full rounded-md border p-4" appearance="compact">
                <div class="font-mono text-sm space-y-3">
                  <div class="p-3 rounded bg-muted/50 border-l-4 border-blue-500">
                    <span class="text-blue-500 mr-2">[INFO]</span>
                    <span class="text-muted-foreground mr-2">11:24:02</span>
                    <span>{{ 'dashboard.activityFeed.logs.deployment' | transloco }}</span>
                  </div>
                  <div class="p-3 rounded bg-muted/50 border-l-4 border-yellow-500">
                    <span class="text-yellow-500 mr-2">[WARN]</span>
                    <span class="text-muted-foreground mr-2">11:15:45</span>
                    <span>{{ 'dashboard.activityFeed.logs.memory' | transloco }}</span>
                  </div>
                  <div class="p-3 rounded bg-muted/50 border-l-4 border-primary">
                    <span class="text-primary mr-2">[AUDIT]</span>
                    <span class="text-muted-foreground mr-2">11:02:11</span>
                    <span>{{ 'dashboard.activityFeed.logs.security' | transloco }}</span>
                  </div>
                  <div class="p-3 rounded bg-muted/50 border-l-4 border-green-500">
                    <span class="text-green-500 mr-2">[OK]</span>
                    <span class="text-muted-foreground mr-2">10:55:00</span>
                    <span>{{ 'dashboard.activityFeed.logs.backup' | transloco }}</span>
                  </div>
                  <div class="p-3 rounded bg-muted/50 border-l-4 border-blue-500">
                    <span class="text-blue-500 mr-2">[INFO]</span>
                    <span class="text-muted-foreground mr-2">10:42:15</span>
                    <span>{{ 'dashboard.activityFeed.logs.health' | transloco }}</span>
                  </div>
                  <div class="p-3 rounded bg-muted/50 border-l-4 border-primary">
                    <span class="text-primary mr-2">[AUDIT]</span>
                    <span class="text-muted-foreground mr-2">10:30:00</span>
                    <span>{{ 'dashboard.activityFeed.logs.ssh' | transloco }}</span>
                  </div>
                </div>
              </ng-scrollbar>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
})
export class DashboardComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);
  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.dashboard.seo.title'),
        description: this.transloco.translate('common.dashboard.seo.description'),
      });
    });
  }

  recentTransactions = [
    {
      name: 'Olivia Martin',
      email: 'olivia.martin@email.com',
      amount: '+$1,999.00',
      initials: 'OM',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia',
      status: 'Completed',
      statusVariant: 'secondary' as const,
    },
    {
      name: 'Jackson Lee',
      email: 'jackson.lee@email.com',
      amount: '+$39.00',
      initials: 'JL',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jackson',
      status: 'Pending',
      statusVariant: 'outline' as const,
    },
    {
      name: 'Isabella Nguyen',
      email: 'isabella.nguyen@email.com',
      amount: '+$299.00',
      initials: 'IN',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella',
      status: 'Completed',
      statusVariant: 'secondary' as const,
    },
    {
      name: 'William Kim',
      email: 'will@email.com',
      amount: '+$99.00',
      initials: 'WK',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=William',
      status: 'Rejected',
      statusVariant: 'destructive' as const,
    },
    {
      name: 'Sofia Davis',
      email: 'sofia.davis@email.com',
      amount: '+$39.00',
      initials: 'SD',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
      status: 'Completed',
      statusVariant: 'secondary' as const,
    },
  ];
}
