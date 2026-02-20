import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCpu,
  lucideWifi,
  lucideBattery,
  lucideZap,
  lucideThermometer,
  lucideDroplets,
  lucideWind,
  lucideActivity,
  lucideAlertTriangle,
  lucidePower,
  lucideMoreVertical,
  lucideRefreshCw,
  lucideSearch,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmSwitchImports } from '@spartan-ng/helm/switch';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SeoService } from '../../seo.server';

@Component({
  selector: 'app-iot-cockpit',
  standalone: true,
  imports: [
    CommonModule,
    NgIcon,
    HlmCardImports,
    HlmButton,
    HlmBadge,
    HlmProgressImports,
    HlmSwitchImports,
    HlmLabelImports,
    HlmInputImports,
    HlmAlertImports,
    HlmTableImports,
    HlmScrollAreaImports,
    HlmSeparator,
    HlmIconImports,
    NgScrollbarModule,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideCpu,
      lucideWifi,
      lucideBattery,
      lucideZap,
      lucideThermometer,
      lucideDroplets,
      lucideWind,
      lucideActivity,
      lucideAlertTriangle,
      lucidePower,
      lucideMoreVertical,
      lucideRefreshCw,
      lucideSearch,
    }),
  ],
  template: `
    <div class="p-4 sm:p-6 lg:p-8 space-y-8 animate-in fade-in duration-500">
      <!-- Header -->
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-3xl font-bold tracking-tight text-primary">
            {{ 'iot.title' | transloco }}
          </h2>
          <p class="text-muted-foreground">
            {{ 'iot.subtitle' | transloco }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <div class="relative w-full sm:w-64">
            <ng-icon
              name="lucideSearch"
              class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            ></ng-icon>
            <input
              hlmInput
              [placeholder]="'iot.searchPlaceholder' | transloco"
              class="pl-10 w-full"
            />
          </div>
          <button hlmBtn variant="outline" size="sm">
            <ng-icon name="lucideRefreshCw" class="mr-2 h-4 w-4"></ng-icon>
            {{ 'iot.refresh' | transloco }}
          </button>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <section hlmCard class="border-l-4 border-l-green-500">
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'iot.stats.activeDevices' | transloco }}
            </h3>
            <ng-icon name="lucideWifi" class="w-4 h-4 text-green-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">1,284</div>
            <p class="text-xs text-muted-foreground">
              98.2% {{ 'iot.stats.connected' | transloco }}
            </p>
          </div>
        </section>

        <section hlmCard class="border-l-4 border-l-blue-500">
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'iot.stats.dataRate' | transloco }}
            </h3>
            <ng-icon name="lucideActivity" class="w-4 h-4 text-blue-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">45.8 {{ 'iot.stats.kbps' | transloco }}</div>
            <p class="text-xs text-muted-foreground">+5.2% {{ 'iot.lastHour' | transloco }}</p>
          </div>
        </section>

        <section hlmCard class="border-l-4 border-l-yellow-500">
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'iot.stats.powerUsage' | transloco }}
            </h3>
            <ng-icon name="lucideZap" class="w-4 h-4 text-yellow-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">3.2 {{ 'iot.stats.kwh' | transloco }}</div>
            <p class="text-xs text-muted-foreground">{{ 'iot.normalRange' | transloco }}</p>
          </div>
        </section>

        <section hlmCard class="border-l-4 border-l-red-500">
          <div hlmCardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
            <h3 hlmCardTitle class="text-sm font-medium">
              {{ 'iot.stats.alerts' | transloco }}
            </h3>
            <ng-icon name="lucideAlertTriangle" class="w-4 h-4 text-red-500"></ng-icon>
          </div>
          <div hlmCardContent>
            <div class="text-2xl font-bold">2 {{ 'iot.stats.critical' | transloco }}</div>
            <p class="text-xs text-muted-foreground">{{ 'iot.actionRequired' | transloco }}</p>
          </div>
        </section>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <!-- Device Fleet Table -->
        <section hlmCard class="lg:col-span-2">
          <div hlmCardHeader>
            <h3 hlmCardTitle>{{ 'iot.devices.title' | transloco }}</h3>
            <p hlmCardDescription>{{ 'iot.devices.description' | transloco }}</p>
          </div>
          <div hlmCardContent>
            <div hlmTableContainer class="w-full">
              <table hlmTable class="w-full">
                <thead hlmTHead>
                  <tr hlmTr>
                    <th hlmTh>{{ 'iot.devices.name' | transloco }}</th>
                    <th hlmTh>{{ 'iot.devices.status' | transloco }}</th>
                    <th hlmTh>{{ 'iot.devices.battery' | transloco }}</th>
                    <th hlmTh class="text-right">{{ 'iot.action' | transloco }}</th>
                  </tr>
                </thead>
                <tbody hlmTBody>
                  @for (device of devices(); track device.id) {
                    <tr hlmTr>
                      <td hlmTd class="font-medium">
                        <div class="flex items-center gap-2">
                          <ng-icon name="lucideCpu" class="text-muted-foreground"></ng-icon>
                          {{ device.name }}
                        </div>
                      </td>
                      <td hlmTd>
                        <span
                          hlmBadge
                          [variant]="device.status === 'Online' ? 'default' : 'destructive'"
                        >
                          {{ device.status }}
                        </span>
                      </td>
                      <td hlmTd>
                        <div class="flex items-center gap-2">
                          <hlm-progress class="h-2 w-16" [value]="device.battery">
                            <hlm-progress-indicator
                              [class]="device.battery < 20 ? 'bg-red-500' : 'bg-green-500'"
                            />
                          </hlm-progress>
                          <span class="text-xs">{{ device.battery }}%</span>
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

        <!-- Environment Controls -->
        <section hlmCard>
          <div hlmCardHeader>
            <h3 hlmCardTitle>{{ 'iot.environment.title' | transloco }}</h3>
            <p hlmCardDescription>{{ 'iot.environment.description' | transloco }}</p>
          </div>
          <div hlmCardContent class="space-y-6">
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="flex items-center gap-2">
                  <ng-icon name="lucideThermometer" class="text-orange-500"></ng-icon>
                  {{ 'iot.environment.temperature' | transloco }}
                </span>
                <span class="font-bold">24.5°C</span>
              </div>
              <hlm-progress value="65" class="h-2">
                <hlm-progress-indicator class="bg-orange-500" />
              </hlm-progress>
            </div>

            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="flex items-center gap-2">
                  <ng-icon name="lucideDroplets" class="text-blue-500"></ng-icon>
                  {{ 'iot.environment.humidity' | transloco }}
                </span>
                <span class="font-bold">48%</span>
              </div>
              <hlm-progress value="48" class="h-2">
                <hlm-progress-indicator class="bg-blue-500" />
              </hlm-progress>
            </div>

            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="flex items-center gap-2">
                  <ng-icon name="lucideWind" class="text-green-500"></ng-icon>
                  {{ 'iot.environment.airQuality' | transloco }}
                </span>
                <span hlmBadge variant="outline" class="text-green-600 border-green-200">
                  {{ 'iot.environment.optimal' | transloco }}
                </span>
              </div>
              <hlm-progress value="92" class="h-2">
                <hlm-progress-indicator class="bg-green-500" />
              </hlm-progress>
            </div>

            <div hlmSeparator></div>

            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <label hlmLabel for="cooling" class="font-medium">
                  {{ 'iot.environment.cooling' | transloco }}
                </label>
                <hlm-switch id="cooling" [checked]="true"></hlm-switch>
              </div>
              <div class="flex items-center justify-between">
                <label hlmLabel for="ventilation" class="font-medium">
                  {{ 'iot.environment.ventilation' | transloco }}
                </label>
                <hlm-switch id="ventilation"></hlm-switch>
              </div>
            </div>
          </div>
        </section>

        <!-- Automation & Alerts -->
        <section hlmCard class="lg:col-span-3">
          <div hlmCardHeader>
            <h3 hlmCardTitle>{{ 'iot.automation.title' | transloco }}</h3>
          </div>
          <div hlmCardContent>
            <div class="grid gap-6 md:grid-cols-2">
              <div class="space-y-4">
                <div class="p-4 border rounded-xl bg-muted/30 space-y-2">
                  <div class="flex items-center justify-between">
                    <h4 class="font-bold flex items-center gap-2">
                      <ng-icon name="lucideZap" class="text-yellow-500"></ng-icon>
                      {{ 'iot.automation.energySaving' | transloco }}
                    </h4>
                    <hlm-switch [checked]="true"></hlm-switch>
                  </div>
                  <p class="text-sm text-muted-foreground">
                    {{ 'iot.automation.energySavingDesc' | transloco }}
                  </p>
                </div>

                <div class="p-4 border rounded-xl bg-muted/30 space-y-2">
                  <div class="flex items-center justify-between">
                    <h4 class="font-bold flex items-center gap-2">
                      <ng-icon name="lucideActivity" class="text-indigo-500"></ng-icon>
                      {{ 'iot.automation.nightShift' | transloco }}
                    </h4>
                    <hlm-switch></hlm-switch>
                  </div>
                  <p class="text-sm text-muted-foreground">
                    {{ 'iot.automation.nightShiftDesc' | transloco }}
                  </p>
                </div>
              </div>

              <div
                hlmAlert
                variant="destructive"
                class="h-full flex flex-col justify-center items-center text-center p-8 border-2 border-dashed"
              >
                <ng-icon name="lucidePower" class="h-12 w-12 mb-4"></ng-icon>
                <h4 hlmAlertTitle class="text-xl mb-2">
                  {{ 'iot.automation.emergencyStop' | transloco }}
                </h4>
                <p hlmAlertDesc class="mb-6">
                  {{ 'iot.automation.emergencyStopDesc' | transloco }}
                </p>
                <button
                  hlmBtn
                  variant="destructive"
                  class="w-full max-w-xs font-bold uppercase tracking-widest"
                >
                  {{ 'iot.executeHalt' | transloco }}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IotCockpitComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  devices = signal([
    { id: 1, name: 'Sensor-Node-01', status: 'Online', battery: 85 },
    { id: 2, name: 'Actuator-Alpha', status: 'Online', battery: 12 },
    { id: 3, name: 'Gateway-Main', status: 'Online', battery: 100 },
    { id: 4, name: 'Thermal-Scanner-B', status: 'Offline', battery: 0 },
    { id: 5, name: 'Smart-Light-C3', status: 'Online', battery: 45 },
  ]);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.iot.seo.title'),
        description: this.transloco.translate('common.iot.seo.description'),
      });
    });
  }
}
