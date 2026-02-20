import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideHome,
  lucideLamp,
  lucideThermometer,
  lucideLock,
  lucideUnlock,
  lucideWind,
  lucideDroplets,
  lucideShieldCheck,
  lucideAlertTriangle,
  lucidePower,
  lucideRefreshCw,
  lucidePalette,
  lucideDoorOpen,
  lucideDoorClosed,
  lucideSun,
  lucideMoon,
  lucideChevronDown,
  lucideInfo,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmSwitchImports } from '@spartan-ng/helm/switch';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SeoService } from '../../seo.server';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home-automation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgIcon,
    HlmCardImports,
    HlmButton,
    HlmBadge,
    HlmProgressImports,
    HlmSwitchImports,
    HlmLabelImports,
    HlmInputImports,
    HlmAlertImports,
    HlmTabsImports,
    HlmSeparator,
    HlmIconImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideHome,
      lucideLamp,
      lucideThermometer,
      lucideLock,
      lucideUnlock,
      lucideWind,
      lucideDroplets,
      lucideShieldCheck,
      lucideAlertTriangle,
      lucidePower,
      lucideRefreshCw,
      lucidePalette,
      lucideDoorOpen,
      lucideDoorClosed,
      lucideSun,
      lucideMoon,
      lucideChevronDown,
      lucideInfo,
    }),
  ],
  template: `
    <div class="p-4 sm:p-6 lg:p-8 space-y-8 animate-in fade-in duration-500">
      <!-- Header -->
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-3xl font-bold tracking-tight text-primary flex items-center gap-3">
            <ng-icon name="lucideHome" class="h-8 w-8"></ng-icon>
            {{ 'homeAutomation.title' | transloco }}
          </h2>
          <p class="text-muted-foreground">
            {{ 'homeAutomation.subtitle' | transloco }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <div hlmBadge variant="outline" class="px-3 py-1 flex items-center gap-2">
            <div class="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            {{ 'homeAutomation.systemStatus.connected' | transloco }}
          </div>
          <button hlmBtn variant="outline" size="sm" (click)="refreshState()">
            <ng-icon
              name="lucideRefreshCw"
              class="mr-2 h-4 w-4"
              [class.animate-spin]="isRefreshing()"
            ></ng-icon>
            {{ 'homeAutomation.refresh' | transloco }}
          </button>
        </div>
      </div>

      <!-- Quick Actions & Stats -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <section
          hlmCard
          class="bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background"
        >
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'homeAutomation.stats.temperature' | transloco }}
            </h3>
            <ng-icon name="lucideThermometer" class="w-4 h-4 text-orange-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">22.8°C</div>
            <p class="text-xs text-muted-foreground">
              {{ 'homeAutomation.stats.target' | transloco }}: 21.0°C
            </p>
          </div>
        </section>

        <section
          hlmCard
          class="bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background"
        >
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'homeAutomation.stats.humidity' | transloco }}
            </h3>
            <ng-icon name="lucideDroplets" class="w-4 h-4 text-blue-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">45%</div>
            <p class="text-xs text-muted-foreground">
              {{ 'homeAutomation.stats.optimalRange' | transloco }}
            </p>
          </div>
        </section>

        <section
          hlmCard
          class="bg-gradient-to-br from-yellow-50 to-white dark:from-yellow-950/20 dark:to-background"
        >
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'homeAutomation.stats.activeLights' | transloco }}
            </h3>
            <ng-icon name="lucideLamp" class="w-4 h-4 text-yellow-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">{{ activeLightsCount() }}</div>
            <p class="text-xs text-muted-foreground">
              {{ 'homeAutomation.stats.energy' | transloco }}: 140W
            </p>
          </div>
        </section>

        <section hlmCard [class]="securityStatusClass()">
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'homeAutomation.stats.security' | transloco }}
            </h3>
            <ng-icon [name]="securityStatusIcon()" class="w-4 h-4"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">{{ securityStatusText() | transloco }}</div>
            <p class="text-xs text-muted-foreground">{{ securityStatusDetail() | transloco }}</p>
          </div>
        </section>
      </div>

      <div hlmTabs tab="lighting" class="w-full">
        <hlm-tabs-list class="grid w-full grid-cols-3 max-w-[600px] mb-6">
          <button hlmTabsTrigger="lighting">
            <ng-icon name="lucideLamp" class="mr-2 h-4 w-4"></ng-icon>
            {{ 'homeAutomation.tabs.lighting' | transloco }}
          </button>
          <button hlmTabsTrigger="access">
            <ng-icon name="lucideLock" class="mr-2 h-4 w-4"></ng-icon>
            {{ 'homeAutomation.tabs.access' | transloco }}
          </button>
          <button hlmTabsTrigger="climate">
            <ng-icon name="lucideWind" class="mr-2 h-4 w-4"></ng-icon>
            {{ 'homeAutomation.tabs.climate' | transloco }}
          </button>
        </hlm-tabs-list>

        <!-- Lighting Tab -->
        <div hlmTabsContent="lighting" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            @for (light of lights(); track light.id) {
              <section hlmCard>
                <div hlmCardHeader class="flex flex-row items-center justify-between">
                  <div class="space-y-1">
                    <h3 hlmCardTitle class="text-lg">
                      {{ 'homeAutomation.lighting.lights.' + light.nameKey | transloco }}
                    </h3>
                    <p hlmCardDescription>
                      {{ 'homeAutomation.lighting.rooms.' + light.roomKey | transloco }}
                    </p>
                  </div>
                  <hlm-switch
                    [checked]="light.on"
                    (checkedChange)="toggleLight(light.id)"
                  ></hlm-switch>
                </div>
                <div hlmCardContent class="space-y-4">
                  <div class="flex items-center gap-4">
                    <div
                      class="h-10 w-10 rounded-full border shadow-inner"
                      [style.backgroundColor]="light.color"
                    ></div>
                    <div class="flex-1 space-y-1">
                      <div class="flex justify-between text-xs font-medium">
                        <span>{{ 'homeAutomation.lighting.brightness' | transloco }}</span>
                        <span>{{ light.brightness }}%</span>
                      </div>
                      <hlm-progress [value]="light.brightness" class="h-1.5">
                        <hlm-progress-indicator class="bg-yellow-400" />
                      </hlm-progress>
                    </div>
                  </div>
                  <div hlmSeparator></div>
                  <div class="space-y-2">
                    <p class="text-xs font-semibold uppercase text-muted-foreground">
                      {{ 'homeAutomation.lighting.colorPicker' | transloco }}
                    </p>
                    <div class="flex flex-wrap gap-2 mt-2">
                      @for (color of presetColors; track color; let idx = $index) {
                        <button
                          [id]="'color-btn-' + light.id + '-' + idx"
                          class="h-6 w-6 rounded-md border border-white/20 hover:scale-110 transition-transform shadow-sm"
                          [style.backgroundColor]="color"
                          [class.ring-2]="light.color === color"
                          [class.ring-primary]="light.color === color"
                          (click)="setColor(light.id, color)"
                        >
                          <span class="sr-only">Set color to {{ color }}</span>
                        </button>
                      }
                      <div class="relative ml-2">
                        <label [for]="'custom-color-' + light.id" class="sr-only"
                          >Custom color</label
                        >
                        <input
                          [id]="'custom-color-' + light.id"
                          type="color"
                          [value]="light.color"
                          (input)="updateCustomColor(light.id, $event)"
                          class="h-6 w-6 rounded-md cursor-pointer border-none p-0 bg-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            }
          </div>
        </div>

        <!-- Access Tab -->
        <div hlmTabsContent="access" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2">
            <!-- Entrances -->
            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'homeAutomation.access.entrances' | transloco }}</h3>
                <p hlmCardDescription>{{ 'homeAutomation.access.entrancesDesc' | transloco }}</p>
              </div>
              <div hlmCardContent class="space-y-4">
                @for (entry of entrances(); track entry.nameKey) {
                  <div class="flex items-center justify-between p-3 border rounded-lg bg-muted/20">
                    <div class="flex items-center gap-3">
                      <div class="p-2 rounded bg-background shadow-sm">
                        <ng-icon
                          [name]="entry.open ? 'lucideDoorOpen' : 'lucideDoorClosed'"
                          [class]="entry.open ? 'text-orange-500' : 'text-muted-foreground'"
                        ></ng-icon>
                      </div>
                      <div>
                        <p class="text-sm font-semibold">
                          {{ 'homeAutomation.access.names.' + entry.nameKey | transloco }}
                        </p>
                        <p class="text-xs text-muted-foreground">
                          {{
                            entry.open
                              ? ('homeAutomation.access.open' | transloco)
                              : ('homeAutomation.access.closed' | transloco)
                          }}
                        </p>
                      </div>
                    </div>
                    @if (entry.canLock) {
                      <button
                        hlmBtn
                        [variant]="entry.locked ? 'secondary' : 'default'"
                        size="sm"
                        (click)="toggleLock(entry.nameKey)"
                      >
                        <ng-icon
                          [name]="entry.locked ? 'lucideLock' : 'lucideUnlock'"
                          class="mr-2 h-4 w-4"
                        ></ng-icon>
                        {{
                          entry.locked
                            ? ('homeAutomation.access.unlock' | transloco)
                            : ('homeAutomation.access.lock' | transloco)
                        }}
                      </button>
                    } @else {
                      <span hlmBadge variant="outline">{{
                        'homeAutomation.access.unlocked' | transloco
                      }}</span>
                    }
                  </div>
                }
              </div>
            </section>

            <!-- Security Camera & Log -->
            <section hlmCard>
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'homeAutomation.access.activityLog' | transloco }}</h3>
                <p hlmCardDescription>{{ 'homeAutomation.access.activityLogDesc' | transloco }}</p>
              </div>
              <div hlmCardContent>
                <div hlmAlert class="mb-6">
                  <ng-icon hlm name="lucideShieldCheck" class="text-green-600" />
                  <h4 hlmAlertTitle>{{ 'homeAutomation.access.perimeterSecure' | transloco }}</h4>
                  <p hlmAlertDesc>{{ 'homeAutomation.access.perimeterSecureDesc' | transloco }}</p>
                </div>
                <div class="space-y-4">
                  @for (log of activityLogs(); track log.time) {
                    <div
                      class="flex items-start gap-3 text-sm pb-3 border-b border-muted last:border-0 last:pb-0"
                    >
                      <span
                        class="font-mono text-xs text-muted-foreground mt-0.5 whitespace-nowrap"
                        >{{ log.time }}</span
                      >
                      <p>{{ log.message | transloco }}</p>
                    </div>
                  }
                </div>
              </div>
            </section>
          </div>
        </div>

        <!-- Climate Tab -->
        <div hlmTabsContent="climate" class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <!-- HVAC Controls -->
            <section hlmCard class="lg:col-span-2">
              <div hlmCardHeader>
                <h3 hlmCardTitle>{{ 'homeAutomation.climate.hvacTitle' | transloco }}</h3>
                <p hlmCardDescription>{{ 'homeAutomation.climate.hvacDesc' | transloco }}</p>
              </div>
              <div hlmCardContent class="grid gap-8 md:grid-cols-2">
                <div class="space-y-6">
                  <div
                    class="space-y-4 text-center p-6 border rounded-2xl bg-muted/20 relative overflow-hidden"
                  >
                    <div class="absolute top-2 right-2">
                      <ng-icon
                        [name]="isHeating() ? 'lucideSun' : 'lucideMoon'"
                        class="h-5 w-5"
                        [class.text-orange-500]="isHeating()"
                        [class.text-blue-500]="!isHeating()"
                      ></ng-icon>
                    </div>
                    <p class="text-sm font-medium uppercase text-muted-foreground">
                      {{ 'homeAutomation.climate.currentTemp' | transloco }}
                    </p>
                    <p class="text-6xl font-bold">
                      22.8<span class="text-2xl font-light text-muted-foreground">°C</span>
                    </p>
                    <div class="flex justify-center gap-4 pt-2">
                      <button
                        hlmBtn
                        variant="outline"
                        size="icon"
                        (click)="adjustTemp()"
                        class="h-10 w-10 rounded-full border-2"
                      >
                        -
                      </button>
                      <div class="flex flex-col justify-center">
                        <span class="text-xs font-bold">{{
                          'homeAutomation.climate.target' | transloco
                        }}</span>
                        <span class="text-xl font-bold">21.0°C</span>
                      </div>
                      <button
                        hlmBtn
                        variant="outline"
                        size="icon"
                        (click)="adjustTemp()"
                        class="h-10 w-10 rounded-full border-2"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div class="space-y-6">
                  <div class="space-y-2">
                    <div class="flex justify-between items-center">
                      <label hlmLabel for="fan-speed" class="font-bold">{{
                        'homeAutomation.climate.fanSpeed' | transloco
                      }}</label>
                      <span hlmBadge variant="secondary">{{
                        'homeAutomation.climate.auto' | transloco
                      }}</span>
                    </div>
                    <hlm-progress id="fan-speed" value="33" class="h-3">
                      <hlm-progress-indicator class="bg-blue-400" />
                    </hlm-progress>
                  </div>

                  <div hlmSeparator></div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <ng-icon name="lucideDroplets" class="text-blue-500"></ng-icon>
                        <span class="font-medium">{{
                          'homeAutomation.climate.dehumidifier' | transloco
                        }}</span>
                      </div>
                      <hlm-switch></hlm-switch>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <ng-icon name="lucideWind" class="text-green-500"></ng-icon>
                        <span class="font-medium">{{
                          'homeAutomation.climate.airPurifier' | transloco
                        }}</span>
                      </div>
                      <hlm-switch [checked]="true"></hlm-switch>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- Weather Info -->
            <section hlmCard class="bg-primary text-primary-foreground">
              <div hlmCardHeader>
                <h3 hlmCardTitle class="text-primary-foreground">
                  {{ 'homeAutomation.climate.outdoor' | transloco }}
                </h3>
              </div>
              <div hlmCardContent class="space-y-6">
                <div class="flex items-center gap-4">
                  <ng-icon name="lucideSun" class="h-12 w-12 text-yellow-300"></ng-icon>
                  <div>
                    <p class="text-3xl font-bold">14.0°C</p>
                    <p class="text-sm opacity-80">
                      {{ 'homeAutomation.climate.sunny' | transloco }}
                    </p>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4 pt-4 border-t border-primary-foreground/20">
                  <div>
                    <p class="text-xs uppercase opacity-70">
                      {{ 'homeAutomation.climate.wind' | transloco }}
                    </p>
                    <p class="font-bold">12 km/h</p>
                  </div>
                  <div>
                    <p class="text-xs uppercase opacity-70">
                      {{ 'homeAutomation.climate.uvIndex' | transloco }}
                    </p>
                    <p class="font-bold">3 (Low)</p>
                  </div>
                </div>
                <div
                  hlmAlert
                  class="bg-primary-foreground/10 border-none text-primary-foreground mt-4"
                >
                  <ng-icon hlm name="lucideInfo" class="text-primary-foreground" />
                  <h4 hlmAlertTitle class="text-primary-foreground font-bold">
                    {{ 'settings.styleVerification' | transloco }}
                  </h4>
                  <p hlmAlertDesc class="text-primary-foreground/90">
                    {{ 'homeAutomation.climate.outdoorTip' | transloco }}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <!-- Footer Emergency Area -->
      <section
        hlmCard
        class="border-red-200 dark:border-red-900/50 bg-red-50/30 dark:bg-red-950/10"
      >
        <div
          hlmCardContent
          class="flex flex-col md:flex-row items-center justify-between gap-6 py-4"
        >
          <div class="flex items-center gap-4">
            <div
              class="p-3 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
            >
              <ng-icon name="lucidePower" class="h-6 w-6"></ng-icon>
            </div>
            <div>
              <h4 class="font-bold">{{ 'homeAutomation.emergency.allOff' | transloco }}</h4>
              <p class="text-sm text-muted-foreground">
                {{ 'homeAutomation.emergency.allOffDesc' | transloco }}
              </p>
            </div>
          </div>
          <button
            hlmBtn
            variant="destructive"
            class="px-8 shadow-lg shadow-red-500/20"
            (click)="allOff()"
          >
            {{ 'homeAutomation.emergency.execute' | transloco }}
          </button>
        </div>
      </section>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeAutomationComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  isRefreshing = signal(false);

  lights = signal([
    {
      id: 1,
      nameKey: 'livingCeiling',
      roomKey: 'livingRoom',
      on: true,
      brightness: 80,
      color: '#ffffff',
    },
    {
      id: 2,
      nameKey: 'diningTable',
      roomKey: 'diningRoom',
      on: false,
      brightness: 50,
      color: '#fef3c7',
    },
    {
      id: 3,
      nameKey: 'kitchenStrip',
      roomKey: 'kitchen',
      on: true,
      brightness: 100,
      color: '#dcfce7',
    },
    {
      id: 4,
      nameKey: 'bedroomNightstand',
      roomKey: 'bedroom',
      on: false,
      brightness: 30,
      color: '#f5f3ff',
    },
  ]);

  entrances = signal([
    { nameKey: 'frontDoor', open: false, locked: true, canLock: true },
    { nameKey: 'garageDoor', open: false, locked: true, canLock: true },
    { nameKey: 'backYardDoor', open: true, locked: false, canLock: true },
    { nameKey: 'kitchenWindow', open: false, locked: false, canLock: false },
    { nameKey: 'livingRoomWindow', open: true, locked: false, canLock: false },
  ]);

  activityLogs = signal([
    { time: '08:45', message: 'homeAutomation.logs.frontDoorUnlocked' },
    { time: '08:30', message: 'homeAutomation.logs.backYardDoorOpened' },
    { time: '07:15', message: 'homeAutomation.logs.kitchenLightsOn' },
    { time: '06:00', message: 'homeAutomation.logs.hvacEcoMode' },
  ]);

  presetColors = ['#ffffff', '#fef3c7', '#fee2e2', '#dcfce7', '#d1fae5', '#dbeafe', '#f5f3ff'];

  activeLightsCount = computed(() => this.lights().filter((l) => l.on).length);

  isHeating = signal(false);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.homeAutomation.seo.title'),
        description: this.transloco.translate('common.homeAutomation.seo.description'),
      });
    });
  }

  refreshState() {
    this.isRefreshing.set(true);
    setTimeout(() => this.isRefreshing.set(false), 1000);
  }

  toggleLight(id: number) {
    this.lights.update((lights) => lights.map((l) => (l.id === id ? { ...l, on: !l.on } : l)));
  }

  setColor(id: number, color: string) {
    this.lights.update((lights) => lights.map((l) => (l.id === id ? { ...l, color } : l)));
  }

  updateCustomColor(id: number, event: Event) {
    const color = (event.target as HTMLInputElement).value;
    this.setColor(id, color);
  }

  toggleLock(nameKey: string) {
    this.entrances.update((entries) =>
      entries.map((e) => (e.nameKey === nameKey ? { ...e, locked: !e.locked } : e)),
    );
    // Note: Logging with dynamic strings is tricky for translations,
    // ideally we'd use a logKey and params. For now we keep it simple or just log the key.
    this.addLog(`homeAutomation.access.names.${nameKey}`);
  }

  addLog(message: string) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    this.activityLogs.update((logs) => [{ time, message }, ...logs.slice(0, 9)]);
  }

  adjustTemp() {
    // Logic for temp adjustment
  }

  allOff() {
    this.lights.update((lights) => lights.map((l) => ({ ...l, on: false })));
  }

  securityStatusClass() {
    const anyOpen = this.entrances().some((e) => e.open);
    return anyOpen
      ? 'bg-gradient-to-br from-yellow-50 to-white dark:from-yellow-950/20 dark:to-background border-l-4 border-l-yellow-500'
      : 'bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-background border-l-4 border-l-green-500';
  }

  securityStatusIcon() {
    return this.entrances().some((e) => e.open) ? 'lucideAlertTriangle' : 'lucideShieldCheck';
  }

  securityStatusText() {
    return this.entrances().some((e) => e.open)
      ? 'homeAutomation.security.warning'
      : 'homeAutomation.security.secure';
  }

  securityStatusDetail() {
    const openCount = this.entrances().filter((e) => e.open).length;
    return openCount > 0
      ? 'homeAutomation.security.openWarning'
      : 'homeAutomation.security.allClosed';
  }
}
