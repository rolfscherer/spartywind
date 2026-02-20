import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideListChecks,
  lucidePlus,
  lucideSearch,
  lucideFilter,
  lucideMoreVertical,
  lucideBrainCircuit,
  lucideTerminal,
  lucideDatabase,
  lucideFlaskConical,
  lucideCheckCircle2,
  lucideClock,
  lucideAlertCircle,
  lucideTimer,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SeoService } from '../../seo.server';

interface Task {
  id: number;
  title: string;
  projectKey: string;
  priorityKey: string;
  statusKey: string;
  assignee: {
    name: string;
    avatar: string;
  };
  dueDate: string;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    NgIcon,
    HlmCardImports,
    HlmButton,
    HlmBadge,
    HlmTabsImports,
    HlmTableImports,
    HlmInputImports,
    HlmAvatarImports,
    HlmTooltipImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideListChecks,
      lucidePlus,
      lucideSearch,
      lucideFilter,
      lucideMoreVertical,
      lucideBrainCircuit,
      lucideTerminal,
      lucideDatabase,
      lucideFlaskConical,
      lucideCheckCircle2,
      lucideClock,
      lucideAlertCircle,
      lucideTimer,
    }),
  ],
  template: `
    <div class="p-4 sm:p-6 lg:p-10 space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <!-- Header -->
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div class="space-y-1">
          <h2
            class="text-2xl sm:text-3xl font-bold tracking-tight text-primary flex items-center gap-3"
          >
            <ng-icon name="lucideListChecks" class="h-7 w-7 sm:h-8 sm:w-8 text-primary"></ng-icon>
            {{ 'tasks.title' | transloco }}
          </h2>
          <p class="text-sm sm:text-base text-muted-foreground">
            {{ 'tasks.subtitle' | transloco }}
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
              [placeholder]="'tasks.searchPlaceholder' | transloco"
              class="pl-10 w-full"
            />
          </div>
          <button
            hlmBtn
            variant="default"
            size="sm"
            class="flex-1 sm:flex-none flex items-center gap-2 justify-center"
          >
            <ng-icon name="lucidePlus" class="w-4 h-4"></ng-icon>
            {{ 'tasks.newTask' | transloco }}
          </button>
        </div>
      </div>

      <!-- Quick Metrics -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <section
          hlmCard
          class="bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900/30"
        >
          <div hlmCardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {{ 'tasks.totalActive' | transloco }}
                </p>
                <p class="text-2xl font-bold">{{ activeTasksCount() }}</p>
              </div>
              <div class="p-3 bg-blue-500/10 rounded-full">
                <ng-icon name="lucideTimer" class="w-5 h-5 text-blue-600"></ng-icon>
              </div>
            </div>
          </div>
        </section>

        <section
          hlmCard
          class="bg-orange-50/50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-900/30"
        >
          <div hlmCardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-orange-600 dark:text-orange-400">
                  {{ 'tasks.highPriority' | transloco }}
                </p>
                <p class="text-2xl font-bold">{{ highPriorityCount() }}</p>
              </div>
              <div class="p-3 bg-orange-500/10 rounded-full">
                <ng-icon name="lucideAlertCircle" class="w-5 h-5 text-orange-600"></ng-icon>
              </div>
            </div>
          </div>
        </section>

        <section
          hlmCard
          class="bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-900/30"
        >
          <div hlmCardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-green-600 dark:text-green-400">
                  {{ 'tasks.completedToday' | transloco }}
                </p>
                <p class="text-2xl font-bold">12</p>
              </div>
              <div class="p-3 bg-green-500/10 rounded-full">
                <ng-icon name="lucideCheckCircle2" class="w-5 h-5 text-green-600"></ng-icon>
              </div>
            </div>
          </div>
        </section>

        <section
          hlmCard
          class="bg-purple-50/50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-900/30"
        >
          <div hlmCardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-purple-600 dark:text-purple-400">
                  {{ 'tasks.researchFocus' | transloco }}
                </p>
                <p class="text-2xl font-bold">Ollama V4</p>
              </div>
              <div class="p-3 bg-purple-500/10 rounded-full">
                <ng-icon name="lucideBrainCircuit" class="w-5 h-5 text-purple-600"></ng-icon>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Main Content -->
      <div hlmTabs tab="active" class="w-full">
        <div class="overflow-x-auto pb-2 -mx-1 px-1">
          <hlm-tabs-list class="flex w-max sm:w-full sm:grid sm:grid-cols-3 max-w-[600px] mb-8">
            <button hlmTabsTrigger="active">{{ 'tasks.tabs.active' | transloco }}</button>
            <button hlmTabsTrigger="completed">{{ 'tasks.tabs.completed' | transloco }}</button>
            <button hlmTabsTrigger="backlog">{{ 'tasks.tabs.backlog' | transloco }}</button>
          </hlm-tabs-list>
        </div>

        <div hlmTabsContent="active">
          <section hlmCard>
            <div hlmCardContent class="p-0">
              <div hlmTableContainer class="w-full overflow-x-auto -mx-4 sm:mx-0">
                <table hlmTable class="w-full min-w-[700px]">
                  <thead hlmTHead>
                    <tr hlmTr>
                      <th hlmTh class="w-[300px]">{{ 'tasks.table.task' | transloco }}</th>
                      <th hlmTh>{{ 'tasks.table.project' | transloco }}</th>
                      <th hlmTh>{{ 'tasks.table.priority' | transloco }}</th>
                      <th hlmTh>{{ 'tasks.table.status' | transloco }}</th>
                      <th hlmTh>{{ 'tasks.table.assignee' | transloco }}</th>
                      <th hlmTh class="text-right">{{ 'tasks.actions' | transloco }}</th>
                    </tr>
                  </thead>
                  <tbody hlmTBody>
                    @for (task of tasks(); track task.id) {
                      <tr hlmTr class="hover:bg-muted/50 transition-colors">
                        <td hlmTd class="font-medium">
                          <div class="flex flex-col">
                            <span>{{ task.title }}</span>
                            <span class="text-xs text-muted-foreground">{{ task.dueDate }}</span>
                          </div>
                        </td>
                        <td hlmTd>
                          <div class="flex items-center gap-2">
                            <ng-icon
                              [name]="getProjectIcon(task.projectKey)"
                              class="text-muted-foreground w-4 h-4"
                            ></ng-icon>
                            <span class="text-sm">
                              {{ 'tasks.projects.' + task.projectKey | transloco }}
                            </span>
                          </div>
                        </td>
                        <td hlmTd>
                          <span hlmBadge [variant]="getPriorityVariant(task.priorityKey)">
                            {{ 'tasks.priority.' + task.priorityKey | transloco }}
                          </span>
                        </td>
                        <td hlmTd>
                          <div class="flex items-center gap-2">
                            <div [class]="getStatusDotClass(task.statusKey)"></div>
                            <span class="text-sm">
                              {{ 'tasks.status.' + task.statusKey | transloco }}
                            </span>
                          </div>
                        </td>
                        <td hlmTd>
                          <div class="flex items-center gap-2">
                            <hlm-avatar class="h-6 w-6">
                              <img
                                [src]="task.assignee.avatar"
                                hlmAvatarImage
                                [alt]="task.assignee.name"
                              />
                              <span hlmAvatarFallback>{{ task.assignee.name.charAt(0) }}</span>
                            </hlm-avatar>
                            <span class="text-sm">{{ task.assignee.name }}</span>
                          </div>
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

        <div hlmTabsContent="completed">
          <div
            class="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed rounded-xl bg-muted/20"
          >
            <ng-icon
              name="lucideCheckCircle2"
              class="h-12 w-12 text-muted-foreground/50 mb-4"
            ></ng-icon>
            <h3 class="text-lg font-semibold">{{ 'tasks.noTasksToday' | transloco }}</h3>
            <p class="text-muted-foreground max-w-xs mx-auto">
              {{ 'tasks.noTasksDesc' | transloco }}
            </p>
          </div>
        </div>

        <div hlmTabsContent="backlog">
          <!-- Placeholder for Backlog -->
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <section hlmCard class="border-l-4 border-l-slate-400">
              <div hlmCardHeader>
                <h3 hlmCardTitle class="text-sm">Dataset Refinement (Ollama)</h3>
                <p hlmCardDescription>Evaluation of synthetic training data for v4 finetuning.</p>
              </div>
              <div hlmCardFooter class="flex justify-between items-center pt-0">
                <hlm-badge variant="outline">{{ 'tasks.tabs.backlog' | transloco }}</hlm-badge>
                <span class="text-xs text-muted-foreground font-mono"
                  >{{ 'tasks.id' | transloco }}-9421</span
                >
              </div>
            </section>
            <section hlmCard class="border-l-4 border-l-slate-400">
              <div hlmCardHeader>
                <h3 hlmCardTitle class="text-sm">RAG Benchmark Latency</h3>
                <p hlmCardDescription>Measure retrieval speed across distributed vector nodes.</p>
              </div>
              <div hlmCardFooter class="flex justify-between items-center pt-0">
                <hlm-badge variant="outline">{{ 'tasks.tabs.backlog' | transloco }}</hlm-badge>
                <span class="text-xs text-muted-foreground font-mono"
                  >{{ 'tasks.id' | transloco }}-9422</span
                >
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  tasks = signal<Task[]>([
    {
      id: 1,
      title: 'LLM Finetuning (Llama-3-70b)',
      projectKey: 'finetuning',
      priorityKey: 'urgent',
      statusKey: 'inProgress',
      assignee: { name: 'Dr. Sarah Miller', avatar: 'https://i.pravatar.cc/150?u=sarah' },
      dueDate: 'Today, 18:00',
    },
    {
      id: 2,
      title: 'Ollama Integration Tests',
      projectKey: 'ollama',
      priorityKey: 'high',
      statusKey: 'testing',
      assignee: { name: 'Marcus Chen', avatar: 'https://i.pravatar.cc/150?u=marcus' },
      dueDate: 'Tomorrow',
    },
    {
      id: 3,
      title: 'Vector Store Sync Check',
      projectKey: 'rag',
      priorityKey: 'medium',
      statusKey: 'todo',
      assignee: { name: 'Elena Petrova', avatar: 'https://i.pravatar.cc/150?u=elena' },
      dueDate: 'Feb 20, 2026',
    },
    {
      id: 4,
      title: 'Dataset Tokenization Fix',
      projectKey: 'datasets',
      priorityKey: 'high',
      statusKey: 'inProgress',
      assignee: { name: 'Dr. Sarah Miller', avatar: 'https://i.pravatar.cc/150?u=sarah' },
      dueDate: 'Today, 16:30',
    },
    {
      id: 5,
      title: 'Benchmarking Llama-3 (8b)',
      projectKey: 'ollama',
      priorityKey: 'low',
      statusKey: 'todo',
      assignee: { name: 'Marcus Chen', avatar: 'https://i.pravatar.cc/150?u=marcus' },
      dueDate: 'Feb 22, 2026',
    },
  ]);

  activeTasksCount = computed(() => this.tasks().filter((t) => t.statusKey !== 'done').length);
  highPriorityCount = computed(
    () => this.tasks().filter((t) => t.priorityKey === 'high' || t.priorityKey === 'urgent').length,
  );

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.tasks.seo.title'),
        description: this.transloco.translate('common.tasks.seo.description'),
      });
    });
  }

  getProjectIcon(key: string): string {
    switch (key) {
      case 'finetuning':
        return 'lucideBrainCircuit';
      case 'ollama':
        return 'lucideTerminal';
      case 'rag':
        return 'lucideDatabase';
      case 'datasets':
        return 'lucideFlaskConical';
      default:
        return 'lucideListChecks';
    }
  }

  getPriorityVariant(key: string): 'default' | 'secondary' | 'destructive' | 'outline' {
    switch (key) {
      case 'urgent':
        return 'destructive';
      case 'high':
        return 'default';
      case 'medium':
        return 'secondary';
      case 'low':
        return 'outline';
      default:
        return 'outline';
    }
  }

  getStatusDotClass(key: string): string {
    const base = 'h-2 w-2 rounded-full ';
    switch (key) {
      case 'inProgress':
        return base + 'bg-blue-500 animate-pulse';
      case 'testing':
        return base + 'bg-yellow-500';
      case 'todo':
        return base + 'bg-slate-400';
      case 'done':
        return base + 'bg-green-500';
      default:
        return base + 'bg-slate-400';
    }
  }
}
