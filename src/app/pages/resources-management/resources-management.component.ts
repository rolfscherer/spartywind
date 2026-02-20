import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideUsers,
  lucideMonitor,
  lucideCpu,
  lucideDatabase,
  lucideCheckCircle2,
  lucideClock,
  lucideXCircle,
  lucideSearch,
  lucideMoreVertical,
  lucideRefreshCw,
  lucideLaptop,
  lucideTerminal,
  lucideBrainCircuit,
  lucideNetwork,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SeoService } from '../../seo.server';

@Component({
  selector: 'app-resources-management',
  standalone: true,
  imports: [
    CommonModule,
    NgIcon,
    HlmCardImports,
    HlmButton,
    HlmBadge,
    HlmProgressImports,
    HlmTabsImports,
    HlmTableImports,
    HlmInputImports,
    HlmAvatarImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideUsers,
      lucideMonitor,
      lucideCpu,
      lucideDatabase,
      lucideCheckCircle2,
      lucideClock,
      lucideXCircle,
      lucideSearch,
      lucideMoreVertical,
      lucideRefreshCw,
      lucideLaptop,
      lucideTerminal,
      lucideBrainCircuit,
      lucideNetwork,
    }),
  ],
  template: `
    <div class="p-4 sm:p-6 lg:p-10 space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <!-- Header -->
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div class="space-y-1">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-primary leading-tight">
            {{ 'resources.title' | transloco }}
          </h2>
          <p class="text-sm sm:text-base text-muted-foreground">
            {{ 'resources.subtitle' | transloco }}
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
              [placeholder]="'resources.searchPlaceholder' | transloco"
              class="pl-10 w-full"
            />
          </div>
          <button hlmBtn variant="outline" size="sm" class="hidden sm:flex items-center gap-2">
            <ng-icon name="lucideRefreshCw" class="w-4 h-4"></ng-icon>
            {{ 'dashboard.refresh' | transloco }}
          </button>
        </div>
      </div>

      <!-- Overview Stats -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <section hlmCard>
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'resources.stats.totalPeople' | transloco }}
            </h3>
            <ng-icon name="lucideUsers" class="w-4 h-4 text-primary"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">42</div>
            <p class="text-xs text-muted-foreground">
              35 {{ 'resources.availableToday' | transloco }}
            </p>
          </div>
        </section>

        <section hlmCard>
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'resources.stats.deskUsage' | transloco }}
            </h3>
            <ng-icon name="lucideLaptop" class="w-4 h-4 text-blue-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">78%</div>
            <hlm-progress class="h-1.5 mt-2" value="78">
              <hlm-progress-indicator class="bg-blue-500" />
            </hlm-progress>
          </div>
        </section>

        <section hlmCard>
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'resources.stats.aiPower' | transloco }}
            </h3>
            <ng-icon name="lucideBrainCircuit" class="w-4 h-4 text-purple-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">14.2 TFLOPS</div>
            <p class="text-xs text-muted-foreground">
              {{ 'resources.ollamaClusterActive' | transloco }}
            </p>
          </div>
        </section>

        <section hlmCard>
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'resources.stats.ragDocs' | transloco }}
            </h3>
            <ng-icon name="lucideDatabase" class="w-4 h-4 text-green-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">1,240</div>
            <p class="text-xs text-muted-foreground">
              {{ 'resources.vectorStoreSync' | transloco }}
            </p>
          </div>
        </section>
      </div>

      <!-- Tabs -->
      <div hlmTabs tab="people" class="w-full">
        <div class="overflow-x-auto pb-2 -mx-1 px-1">
          <hlm-tabs-list class="flex w-max sm:w-full sm:grid sm:grid-cols-3 max-w-[600px] mb-8">
            <button hlmTabsTrigger="people">{{ 'resources.tabs.people' | transloco }}</button>
            <button hlmTabsTrigger="workspaces">
              {{ 'resources.tabs.workspaces' | transloco }}
            </button>
            <button hlmTabsTrigger="ai">{{ 'resources.tabs.ai' | transloco }}</button>
          </hlm-tabs-list>
        </div>

        <!-- People Content -->
        <div hlmTabsContent="people">
          <section hlmCard>
            <div hlmCardHeader>
              <h3 hlmCardTitle>{{ 'resources.people.title' | transloco }}</h3>
              <p hlmCardDescription>{{ 'resources.people.description' | transloco }}</p>
            </div>
            <div hlmCardContent>
              <div hlmTableContainer class="w-full overflow-x-auto -mx-4 sm:mx-0">
                <table hlmTable class="w-full min-w-[500px]">
                  <thead hlmTHead>
                    <tr hlmTr>
                      <th hlmTh class="w-[200px]">{{ 'resources.people.name' | transloco }}</th>
                      <th hlmTh>{{ 'resources.people.role' | transloco }}</th>
                      <th hlmTh>{{ 'resources.people.status' | transloco }}</th>
                      <th hlmTh class="text-right">{{ 'resources.actions' | transloco }}</th>
                    </tr>
                  </thead>
                  <tbody hlmTBody>
                    @for (person of people(); track person.id) {
                      <tr hlmTr>
                        <td hlmTd class="font-medium">
                          <div class="flex items-center gap-3">
                            <hlm-avatar class="h-8 w-8">
                              <img [src]="person.avatar" hlmAvatarImage [alt]="person.name" />
                              <span hlmAvatarFallback>{{ person.name.charAt(0) }}</span>
                            </hlm-avatar>
                            {{ person.name }}
                          </div>
                        </td>
                        <td hlmTd>{{ person.role }}</td>
                        <td hlmTd>
                          <span hlmBadge [variant]="person.statusVariant">
                            {{ 'resources.people.' + person.statusKey | transloco }}
                          </span>
                        </td>
                        <td hlmTd class="text-right">
                          <button hlmBtn variant="ghost" size="icon">
                            <ng-icon name="lucideMoreVertical" class="h-4 w-4"></ng-icon>
                          </button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>

        <!-- Workspaces Content -->
        <div hlmTabsContent="workspaces">
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            @for (workspace of workspaces(); track workspace.id) {
              <section hlmCard [class.border-primary]="workspace.occupied">
                <div hlmCardHeader>
                  <div class="flex items-center justify-between">
                    <h3 hlmCardTitle class="flex items-center gap-2">
                      <ng-icon name="lucideMonitor" class="text-muted-foreground"></ng-icon>
                      {{ workspace.name }}
                    </h3>
                    <span hlmBadge [variant]="workspace.occupied ? 'default' : 'outline'">
                      {{
                        workspace.occupied
                          ? ('resources.workspaces.occupied' | transloco)
                          : ('resources.workspaces.free' | transloco)
                      }}
                    </span>
                  </div>
                  <p hlmCardDescription>
                    {{ 'resources.workspaces.equipment' | transloco }}:
                    {{ 'resources.workspaces.' + workspace.type | transloco }}
                  </p>
                </div>
                <div hlmCardContent>
                  @if (workspace.occupied) {
                    <div class="flex items-center gap-2">
                      <hlm-avatar class="h-6 w-6">
                        <span hlmAvatarFallback>{{ workspace.occupant.charAt(0) }}</span>
                      </hlm-avatar>
                      <span class="text-sm font-medium">{{ workspace.occupant }}</span>
                    </div>
                  } @else {
                    <p class="text-sm text-muted-foreground">
                      {{ 'resources.workspaces.readyForBooking' | transloco }}
                    </p>
                  }
                </div>
              </section>
            }
          </div>
        </div>

        <!-- AI Content -->
        <div hlmTabsContent="ai">
          <div class="grid gap-6 lg:grid-cols-2">
            <!-- Ollama Status -->
            <section hlmCard>
              <div hlmCardHeader>
                <div class="flex items-center justify-between">
                  <h3 hlmCardTitle class="flex items-center gap-2">
                    <ng-icon name="lucideTerminal" class="text-purple-600"></ng-icon>
                    Ollama Node 01
                  </h3>
                  <span
                    hlmBadge
                    variant="secondary"
                    class="bg-green-100 text-green-700 dark:bg-green-900/30"
                    >{{ 'resources.online' | transloco }}</span
                  >
                </div>
              </div>
              <div hlmCardContent class="space-y-6">
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span>{{ 'resources.ai.load' | transloco }}</span>
                    <span class="font-bold">24%</span>
                  </div>
                  <hlm-progress value="24" class="h-2">
                    <hlm-progress-indicator class="bg-purple-500" />
                  </hlm-progress>
                </div>
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span>{{ 'resources.ai.memory' | transloco }} (VRAM)</span>
                    <span class="font-bold">12.4 GB / 24 GB</span>
                  </div>
                  <hlm-progress value="52" class="h-2">
                    <hlm-progress-indicator class="bg-indigo-500" />
                  </hlm-progress>
                </div>

                <div hlmTableContainer class="mt-4 border rounded-lg overflow-x-auto -mx-3 sm:mx-0">
                  <table hlmTable class="min-w-[400px]">
                    <thead hlmTHead>
                      <tr hlmTr>
                        <th hlmTh>{{ 'resources.ai.model' | transloco }}</th>
                        <th hlmTh>{{ 'resources.ai.version' | transloco }}</th>
                        <th hlmTh class="text-right">
                          {{ 'resources.people.status' | transloco }}
                        </th>
                      </tr>
                    </thead>
                    <tbody hlmTBody>
                      <tr hlmTr>
                        <td hlmTd class="font-medium">llama3:8b</td>
                        <td hlmTd>v1.2</td>
                        <td hlmTd class="text-right">
                          <span hlmBadge variant="outline">{{
                            'resources.ai.active' | transloco
                          }}</span>
                        </td>
                      </tr>
                      <tr hlmTr>
                        <td hlmTd class="font-medium">mistral:7b</td>
                        <td hlmTd>v0.3</td>
                        <td hlmTd class="text-right">
                          <span hlmBadge variant="outline">{{
                            'resources.ai.idle' | transloco
                          }}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <!-- RAG Pipeline -->
            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle class="flex items-center gap-2">
                  <ng-icon name="lucideNetwork" class="text-blue-600"></ng-icon>
                  RAG System
                </h3>
                <p hlmCardDescription>{{ 'resources.ai.ragStatus' | transloco }}</p>
              </div>
              <div hlmCardContent class="space-y-4">
                <div class="flex items-center justify-between p-4 border rounded-xl bg-muted/20">
                  <div class="flex items-center gap-3">
                    <div class="p-2 rounded bg-green-100 dark:bg-green-900/30">
                      <ng-icon name="lucideCheckCircle2" class="text-green-600"></ng-icon>
                    </div>
                    <div>
                      <p class="text-sm font-bold">Vector DB Sync</p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'resources.lastUpdated' | transloco }}: 5 mins ago
                      </p>
                    </div>
                  </div>
                  <span hlmBadge variant="outline" class="text-green-600 border-green-200">{{
                    'resources.healthy' | transloco
                  }}</span>
                </div>

                <div class="flex items-center justify-between p-4 border rounded-xl bg-muted/20">
                  <div class="flex items-center gap-3">
                    <div class="p-2 rounded bg-blue-100 dark:bg-blue-900/30">
                      <ng-icon name="lucideRefreshCw" class="text-blue-600 animate-spin"></ng-icon>
                    </div>
                    <div>
                      <p class="text-sm font-bold">{{ 'resources.ai.indexing' | transloco }}</p>
                      <p class="text-xs text-muted-foreground">
                        {{ 'resources.processingDocs' | transloco: { count: 4 } }}
                      </p>
                    </div>
                  </div>
                  <span hlmBadge variant="outline">{{ 'resources.running' | transloco }}</span>
                </div>

                <div class="p-4 border rounded-xl bg-purple-500/5 space-y-2">
                  <h4 class="text-sm font-bold flex items-center gap-2">
                    <ng-icon name="lucideBrainCircuit" class="text-purple-600"></ng-icon>
                    {{ 'resources.contextUsage' | transloco }}
                  </h4>
                  <div class="flex justify-between text-xs mb-1">
                    <span>{{ 'resources.currentLoad' | transloco }}</span>
                    <span>12 {{ 'resources.queriesPerMin' | transloco }}</span>
                  </div>
                  <hlm-progress value="35" class="h-1.5">
                    <hlm-progress-indicator class="bg-purple-500" />
                  </hlm-progress>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResourcesManagementComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  people = signal([
    {
      id: 1,
      name: 'Alice Schmidt',
      role: 'Lead Developer',
      statusKey: 'available',
      statusVariant: 'default' as const,
      avatar: 'https://i.pravatar.cc/150?u=1',
    },
    {
      id: 2,
      name: 'Bob Müller',
      role: 'Data Scientist',
      statusKey: 'busy',
      statusVariant: 'secondary' as const,
      avatar: 'https://i.pravatar.cc/150?u=2',
    },
    {
      id: 3,
      name: 'Charlie Weber',
      role: 'DevOps Engineer',
      statusKey: 'out',
      statusVariant: 'destructive' as const,
      avatar: 'https://i.pravatar.cc/150?u=3',
    },
    {
      id: 4,
      name: 'Diana Fischer',
      role: 'Product Owner',
      statusKey: 'available',
      statusVariant: 'default' as const,
      avatar: 'https://i.pravatar.cc/150?u=4',
    },
  ]);

  workspaces = signal([
    { id: 1, name: 'Desk A-01', type: 'standard', occupied: true, occupant: 'Alice Schmidt' },
    { id: 2, name: 'Desk A-02', type: 'standard', occupied: false, occupant: '' },
    { id: 3, name: 'Office B-05', type: 'executive', occupied: true, occupant: 'Management' },
    { id: 4, name: 'Studio C-01', type: 'creative', occupied: false, occupant: '' },
  ]);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.resources.seo.title'),
        description: this.transloco.translate('common.resources.seo.description'),
      });
    });
  }
}
