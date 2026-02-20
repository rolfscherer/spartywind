import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCopy } from '@ng-icons/lucide';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

interface ColorItem {
  name: string;
  class: string;
  hex?: string;
}

interface ColorGroup {
  name: string;
  shades: ColorItem[];
}

@Component({
  selector: 'app-color',
  standalone: true,
  imports: [CommonModule, NgIcon, TranslocoPipe],
  providers: [provideIcons({ lucideCopy })],
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">
          {{ 'themes.color.title' | transloco }}
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          {{ 'themes.color.description' | transloco }}
        </p>

        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          @for (color of themeColors; track color.name) {
            <div
              class="flex flex-col space-y-2 group cursor-pointer"
              (click)="copyToClipboard(color.class)"
              (keydown.enter)="copyToClipboard(color.class)"
              tabindex="0"
            >
              <div
                class="h-24 rounded-lg shadow-sm border border-border relative overflow-hidden transition-all group-hover:ring-2 group-hover:ring-ring group-hover:ring-offset-2"
                [class]="color.class"
              >
                <div
                  class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 dark:bg-white/10 transition-opacity"
                >
                  <ng-icon name="lucideCopy" class="text-foreground h-6 w-6"></ng-icon>
                </div>
              </div>
              <div class="px-1">
                <div class="text-sm font-medium text-foreground">
                  {{ 'themes.color.themeColors.' + color.name | transloco }}
                </div>
                <div class="text-xs text-muted-foreground font-mono">{{ color.class }}</div>
              </div>
            </div>
          }
        </div>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">
          {{ 'themes.color.tailwindTitle' | transloco }}
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          {{ 'themes.color.tailwindDesc' | transloco }}
        </p>

        <div class="space-y-8">
          @for (group of colorGroups; track group.name) {
            <div>
              <h3 class="text-lg font-semibold mb-3 capitalize text-foreground">
                {{ group.name }}
              </h3>
              <div class="grid grid-cols-5 md:grid-cols-11 gap-3">
                @for (shade of group.shades; track shade.class) {
                  <div
                    class="flex flex-col space-y-1.5 group cursor-pointer"
                    (click)="copyToClipboard(shade.class)"
                    (keydown.enter)="copyToClipboard(shade.class)"
                    tabindex="0"
                  >
                    <div
                      class="h-12 w-full rounded-md shadow-sm border border-border relative overflow-hidden"
                      [class]="shade.class"
                    >
                      <div
                        class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 dark:bg-white/10 transition-opacity"
                      >
                        <ng-icon
                          name="lucideCopy"
                          class="text-white h-4 w-4 drop-shadow-md"
                        ></ng-icon>
                      </div>
                    </div>
                    <div class="px-0.5">
                      <div
                        class="text-[10px] font-mono text-muted-foreground truncate"
                        title="{{ shade.class }}"
                      >
                        {{ shade.class.replace('bg-', '') }}
                      </div>
                      @if (shade.hex) {
                        <div class="text-[10px] text-muted-foreground/70">{{ shade.hex }}</div>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ColorComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.themes.color.seo.title'),
        description: this.transloco.translate('common.themes.color.seo.description'),
      });
    });
  }
  private readonly clipboard = inject(Clipboard);

  copyToClipboard(text: string) {
    this.clipboard.copy(text);
    // Optional: Add toast notification here
  }

  themeColors: ColorItem[] = [
    { name: 'Background', class: 'bg-background' },
    { name: 'Foreground', class: 'bg-foreground' },
    { name: 'Card', class: 'bg-card' },
    { name: 'Popover', class: 'bg-popover' },
    { name: 'Primary', class: 'bg-primary' },
    { name: 'Secondary', class: 'bg-secondary' },
    { name: 'Muted', class: 'bg-muted' },
    { name: 'Accent', class: 'bg-accent' },
    { name: 'Destructive', class: 'bg-destructive' },
    { name: 'Border', class: 'bg-border' },
    { name: 'Input', class: 'bg-input' },
    { name: 'Ring', class: 'bg-ring' },
  ];

  colorGroups: ColorGroup[] = [
    {
      name: 'Slate',
      shades: [
        { name: '50', class: 'bg-slate-50', hex: '#f8fafc' },
        { name: '100', class: 'bg-slate-100', hex: '#f1f5f9' },
        { name: '200', class: 'bg-slate-200', hex: '#e2e8f0' },
        { name: '300', class: 'bg-slate-300', hex: '#cbd5e1' },
        { name: '400', class: 'bg-slate-400', hex: '#94a3b8' },
        { name: '500', class: 'bg-slate-500', hex: '#64748b' },
        { name: '600', class: 'bg-slate-600', hex: '#475569' },
        { name: '700', class: 'bg-slate-700', hex: '#334155' },
        { name: '800', class: 'bg-slate-800', hex: '#1e293b' },
        { name: '900', class: 'bg-slate-900', hex: '#0f172a' },
        { name: '950', class: 'bg-slate-950', hex: '#020617' },
      ],
    },
    {
      name: 'Gray',
      shades: [
        { name: '50', class: 'bg-gray-50', hex: '#f9fafb' },
        { name: '100', class: 'bg-gray-100', hex: '#f3f4f6' },
        { name: '200', class: 'bg-gray-200', hex: '#e5e7eb' },
        { name: '300', class: 'bg-gray-300', hex: '#d1d5db' },
        { name: '400', class: 'bg-gray-400', hex: '#9ca3af' },
        { name: '500', class: 'bg-gray-500', hex: '#6b7280' },
        { name: '600', class: 'bg-gray-600', hex: '#4b5563' },
        { name: '700', class: 'bg-gray-700', hex: '#374151' },
        { name: '800', class: 'bg-gray-800', hex: '#1f2937' },
        { name: '900', class: 'bg-gray-900', hex: '#111827' },
        { name: '950', class: 'bg-gray-950', hex: '#030712' },
      ],
    },
    {
      name: 'Zinc',
      shades: [
        { name: '50', class: 'bg-zinc-50', hex: '#fafafa' },
        { name: '100', class: 'bg-zinc-100', hex: '#f4f4f5' },
        { name: '200', class: 'bg-zinc-200', hex: '#e4e4e7' },
        { name: '300', class: 'bg-zinc-300', hex: '#d4d4d8' },
        { name: '400', class: 'bg-zinc-400', hex: '#a1a1aa' },
        { name: '500', class: 'bg-zinc-500', hex: '#71717a' },
        { name: '600', class: 'bg-zinc-600', hex: '#52525b' },
        { name: '700', class: 'bg-zinc-700', hex: '#3f3f46' },
        { name: '800', class: 'bg-zinc-800', hex: '#27272a' },
        { name: '900', class: 'bg-zinc-900', hex: '#18181b' },
        { name: '950', class: 'bg-zinc-950', hex: '#09090b' },
      ],
    },
    {
      name: 'Red',
      shades: [
        { name: '50', class: 'bg-red-50', hex: '#fef2f2' },
        { name: '100', class: 'bg-red-100', hex: '#fee2e2' },
        { name: '200', class: 'bg-red-200', hex: '#fecaca' },
        { name: '300', class: 'bg-red-300', hex: '#fca5a5' },
        { name: '400', class: 'bg-red-400', hex: '#f87171' },
        { name: '500', class: 'bg-red-500', hex: '#ef4444' },
        { name: '600', class: 'bg-red-600', hex: '#dc2626' },
        { name: '700', class: 'bg-red-700', hex: '#b91c1c' },
        { name: '800', class: 'bg-red-800', hex: '#991b1b' },
        { name: '900', class: 'bg-red-900', hex: '#7f1d1d' },
        { name: '950', class: 'bg-red-950', hex: '#450a0a' },
      ],
    },
    {
      name: 'Orange',
      shades: [
        { name: '50', class: 'bg-orange-50', hex: '#fff7ed' },
        { name: '100', class: 'bg-orange-100', hex: '#ffedd5' },
        { name: '200', class: 'bg-orange-200', hex: '#fed7aa' },
        { name: '300', class: 'bg-orange-300', hex: '#fdba74' },
        { name: '400', class: 'bg-orange-400', hex: '#fb923c' },
        { name: '500', class: 'bg-orange-500', hex: '#f97316' },
        { name: '600', class: 'bg-orange-600', hex: '#ea580c' },
        { name: '700', class: 'bg-orange-700', hex: '#c2410c' },
        { name: '800', class: 'bg-orange-800', hex: '#9a3412' },
        { name: '900', class: 'bg-orange-900', hex: '#7c2d12' },
        { name: '950', class: 'bg-orange-950', hex: '#431407' },
      ],
    },
    {
      name: 'Amber',
      shades: [
        { name: '50', class: 'bg-amber-50', hex: '#fffbeb' },
        { name: '100', class: 'bg-amber-100', hex: '#fef3c7' },
        { name: '200', class: 'bg-amber-200', hex: '#fde68a' },
        { name: '300', class: 'bg-amber-300', hex: '#fcd34d' },
        { name: '400', class: 'bg-amber-400', hex: '#fbbf24' },
        { name: '500', class: 'bg-amber-500', hex: '#f59e0b' },
        { name: '600', class: 'bg-amber-600', hex: '#d97706' },
        { name: '700', class: 'bg-amber-700', hex: '#b45309' },
        { name: '800', class: 'bg-amber-800', hex: '#92400e' },
        { name: '900', class: 'bg-amber-900', hex: '#78350f' },
        { name: '950', class: 'bg-amber-950', hex: '#451a03' },
      ],
    },
    {
      name: 'Yellow',
      shades: [
        { name: '50', class: 'bg-yellow-50', hex: '#fefce8' },
        { name: '100', class: 'bg-yellow-100', hex: '#fef9c3' },
        { name: '200', class: 'bg-yellow-200', hex: '#fef08a' },
        { name: '300', class: 'bg-yellow-300', hex: '#fde047' },
        { name: '400', class: 'bg-yellow-400', hex: '#facc15' },
        { name: '500', class: 'bg-yellow-500', hex: '#eab308' },
        { name: '600', class: 'bg-yellow-600', hex: '#ca8a04' },
        { name: '700', class: 'bg-yellow-700', hex: '#a16207' },
        { name: '800', class: 'bg-yellow-800', hex: '#854d0e' },
        { name: '900', class: 'bg-yellow-900', hex: '#713f12' },
        { name: '950', class: 'bg-yellow-950', hex: '#422006' },
      ],
    },
    {
      name: 'Lime',
      shades: [
        { name: '50', class: 'bg-lime-50', hex: '#f7fee7' },
        { name: '100', class: 'bg-lime-100', hex: '#ecfccb' },
        { name: '200', class: 'bg-lime-200', hex: '#d9f99d' },
        { name: '300', class: 'bg-lime-300', hex: '#bef264' },
        { name: '400', class: 'bg-lime-400', hex: '#a3e635' },
        { name: '500', class: 'bg-lime-500', hex: '#84cc16' },
        { name: '600', class: 'bg-lime-600', hex: '#65a30d' },
        { name: '700', class: 'bg-lime-700', hex: '#4d7c0f' },
        { name: '800', class: 'bg-lime-800', hex: '#3f6212' },
        { name: '900', class: 'bg-lime-900', hex: '#365314' },
        { name: '950', class: 'bg-lime-950', hex: '#1a2e05' },
      ],
    },
    {
      name: 'Green',
      shades: [
        { name: '50', class: 'bg-green-50', hex: '#f0fdf4' },
        { name: '100', class: 'bg-green-100', hex: '#dcfce7' },
        { name: '200', class: 'bg-green-200', hex: '#bbf7d0' },
        { name: '300', class: 'bg-green-300', hex: '#86efac' },
        { name: '400', class: 'bg-green-400', hex: '#4ade80' },
        { name: '500', class: 'bg-green-500', hex: '#22c55e' },
        { name: '600', class: 'bg-green-600', hex: '#16a34a' },
        { name: '700', class: 'bg-green-700', hex: '#15803d' },
        { name: '800', class: 'bg-green-800', hex: '#166534' },
        { name: '900', class: 'bg-green-900', hex: '#14532d' },
        { name: '950', class: 'bg-green-950', hex: '#052e16' },
      ],
    },
    {
      name: 'Emerald',
      shades: [
        { name: '50', class: 'bg-emerald-50', hex: '#ecfdf5' },
        { name: '100', class: 'bg-emerald-100', hex: '#d1fae5' },
        { name: '200', class: 'bg-emerald-200', hex: '#a7f3d0' },
        { name: '300', class: 'bg-emerald-300', hex: '#6ee7b7' },
        { name: '400', class: 'bg-emerald-400', hex: '#34d399' },
        { name: '500', class: 'bg-emerald-500', hex: '#10b981' },
        { name: '600', class: 'bg-emerald-600', hex: '#059669' },
        { name: '700', class: 'bg-emerald-700', hex: '#047857' },
        { name: '800', class: 'bg-emerald-800', hex: '#065f46' },
        { name: '900', class: 'bg-emerald-900', hex: '#064e3b' },
        { name: '950', class: 'bg-emerald-950', hex: '#022c22' },
      ],
    },
    {
      name: 'Teal',
      shades: [
        { name: '50', class: 'bg-teal-50', hex: '#f0fdfa' },
        { name: '100', class: 'bg-teal-100', hex: '#ccfbf1' },
        { name: '200', class: 'bg-teal-200', hex: '#99f6e4' },
        { name: '300', class: 'bg-teal-300', hex: '#5eead4' },
        { name: '400', class: 'bg-teal-400', hex: '#2dd4bf' },
        { name: '500', class: 'bg-teal-500', hex: '#14b8a6' },
        { name: '600', class: 'bg-teal-600', hex: '#0d9488' },
        { name: '700', class: 'bg-teal-700', hex: '#0f766e' },
        { name: '800', class: 'bg-teal-800', hex: '#115e59' },
        { name: '900', class: 'bg-teal-900', hex: '#134e4a' },
        { name: '950', class: 'bg-teal-950', hex: '#042f2e' },
      ],
    },
    {
      name: 'Cyan',
      shades: [
        { name: '50', class: 'bg-cyan-50', hex: '#ecfeff' },
        { name: '100', class: 'bg-cyan-100', hex: '#cffafe' },
        { name: '200', class: 'bg-cyan-200', hex: '#a5f3fc' },
        { name: '300', class: 'bg-cyan-300', hex: '#67e8f9' },
        { name: '400', class: 'bg-cyan-400', hex: '#22d3ee' },
        { name: '500', class: 'bg-cyan-500', hex: '#06b6d4' },
        { name: '600', class: 'bg-cyan-600', hex: '#0891b2' },
        { name: '700', class: 'bg-cyan-700', hex: '#0e7490' },
        { name: '800', class: 'bg-cyan-800', hex: '#155e75' },
        { name: '900', class: 'bg-cyan-900', hex: '#164e63' },
        { name: '950', class: 'bg-cyan-950', hex: '#083344' },
      ],
    },
    {
      name: 'Sky',
      shades: [
        { name: '50', class: 'bg-sky-50', hex: '#f0f9ff' },
        { name: '100', class: 'bg-sky-100', hex: '#e0f2fe' },
        { name: '200', class: 'bg-sky-200', hex: '#bae6fd' },
        { name: '300', class: 'bg-sky-300', hex: '#7dd3fc' },
        { name: '400', class: 'bg-sky-400', hex: '#38bdf8' },
        { name: '500', class: 'bg-sky-500', hex: '#0ea5e9' },
        { name: '600', class: 'bg-sky-600', hex: '#0284c7' },
        { name: '700', class: 'bg-sky-700', hex: '#0369a1' },
        { name: '800', class: 'bg-sky-800', hex: '#075985' },
        { name: '900', class: 'bg-sky-900', hex: '#0c4a6e' },
        { name: '950', class: 'bg-sky-950', hex: '#082f49' },
      ],
    },
    {
      name: 'Blue',
      shades: [
        { name: '50', class: 'bg-blue-50', hex: '#eff6ff' },
        { name: '100', class: 'bg-blue-100', hex: '#dbeafe' },
        { name: '200', class: 'bg-blue-200', hex: '#bfdbfe' },
        { name: '300', class: 'bg-blue-300', hex: '#93c5fd' },
        { name: '400', class: 'bg-blue-400', hex: '#60a5fa' },
        { name: '500', class: 'bg-blue-500', hex: '#3b82f6' },
        { name: '600', class: 'bg-blue-600', hex: '#2563eb' },
        { name: '700', class: 'bg-blue-700', hex: '#1d4ed8' },
        { name: '800', class: 'bg-blue-800', hex: '#1e40af' },
        { name: '900', class: 'bg-blue-900', hex: '#1e3a8a' },
        { name: '950', class: 'bg-blue-950', hex: '#172554' },
      ],
    },
    {
      name: 'Indigo',
      shades: [
        { name: '50', class: 'bg-indigo-50', hex: '#eef2ff' },
        { name: '100', class: 'bg-indigo-100', hex: '#e0e7ff' },
        { name: '200', class: 'bg-indigo-200', hex: '#c7d2fe' },
        { name: '300', class: 'bg-indigo-300', hex: '#a5b4fc' },
        { name: '400', class: 'bg-indigo-400', hex: '#818cf8' },
        { name: '500', class: 'bg-indigo-500', hex: '#6366f1' },
        { name: '600', class: 'bg-indigo-600', hex: '#4f46e5' },
        { name: '700', class: 'bg-indigo-700', hex: '#4338ca' },
        { name: '800', class: 'bg-indigo-800', hex: '#3730a3' },
        { name: '900', class: 'bg-indigo-900', hex: '#312e81' },
        { name: '950', class: 'bg-indigo-950', hex: '#1e1b4b' },
      ],
    },
    {
      name: 'Violet',
      shades: [
        { name: '50', class: 'bg-violet-50', hex: '#f5f3ff' },
        { name: '100', class: 'bg-violet-100', hex: '#ede9fe' },
        { name: '200', class: 'bg-violet-200', hex: '#ddd6fe' },
        { name: '300', class: 'bg-violet-300', hex: '#c4b5fd' },
        { name: '400', class: 'bg-violet-400', hex: '#a78bfa' },
        { name: '500', class: 'bg-violet-500', hex: '#8b5cf6' },
        { name: '600', class: 'bg-violet-600', hex: '#7c3aed' },
        { name: '700', class: 'bg-violet-700', hex: '#6d28d9' },
        { name: '800', class: 'bg-violet-800', hex: '#5b21b6' },
        { name: '900', class: 'bg-violet-900', hex: '#4c1d95' },
        { name: '950', class: 'bg-violet-950', hex: '#2e1065' },
      ],
    },
    {
      name: 'Purple',
      shades: [
        { name: '50', class: 'bg-purple-50', hex: '#faf5ff' },
        { name: '100', class: 'bg-purple-100', hex: '#f3e8ff' },
        { name: '200', class: 'bg-purple-200', hex: '#e9d5ff' },
        { name: '300', class: 'bg-purple-300', hex: '#d8b4fe' },
        { name: '400', class: 'bg-purple-400', hex: '#c084fc' },
        { name: '500', class: 'bg-purple-500', hex: '#a855f7' },
        { name: '600', class: 'bg-purple-600', hex: '#9333ea' },
        { name: '700', class: 'bg-purple-700', hex: '#7e22ce' },
        { name: '800', class: 'bg-purple-800', hex: '#6b21a8' },
        { name: '900', class: 'bg-purple-900', hex: '#581c87' },
        { name: '950', class: 'bg-purple-950', hex: '#3b0764' },
      ],
    },
    {
      name: 'Fuchsia',
      shades: [
        { name: '50', class: 'bg-fuchsia-50', hex: '#fdf4ff' },
        { name: '100', class: 'bg-fuchsia-100', hex: '#fae8ff' },
        { name: '200', class: 'bg-fuchsia-200', hex: '#f5d0fe' },
        { name: '300', class: 'bg-fuchsia-300', hex: '#f0abfc' },
        { name: '400', class: 'bg-fuchsia-400', hex: '#e879f9' },
        { name: '500', class: 'bg-fuchsia-500', hex: '#d946ef' },
        { name: '600', class: 'bg-fuchsia-600', hex: '#c026d3' },
        { name: '700', class: 'bg-fuchsia-700', hex: '#a21caf' },
        { name: '800', class: 'bg-fuchsia-800', hex: '#86198f' },
        { name: '900', class: 'bg-fuchsia-900', hex: '#701a75' },
        { name: '950', class: 'bg-fuchsia-950', hex: '#4a044e' },
      ],
    },
    {
      name: 'Pink',
      shades: [
        { name: '50', class: 'bg-pink-50', hex: '#fdf2f8' },
        { name: '100', class: 'bg-pink-100', hex: '#fce7f3' },
        { name: '200', class: 'bg-pink-200', hex: '#fbcfe8' },
        { name: '300', class: 'bg-pink-300', hex: '#f9a8d4' },
        { name: '400', class: 'bg-pink-400', hex: '#f472b6' },
        { name: '500', class: 'bg-pink-500', hex: '#ec4899' },
        { name: '600', class: 'bg-pink-600', hex: '#db2777' },
        { name: '700', class: 'bg-pink-700', hex: '#be185d' },
        { name: '800', class: 'bg-pink-800', hex: '#9d174d' },
        { name: '900', class: 'bg-pink-900', hex: '#831843' },
        { name: '950', class: 'bg-pink-950', hex: '#500724' },
      ],
    },
    {
      name: 'Rose',
      shades: [
        { name: '50', class: 'bg-rose-50', hex: '#fff1f2' },
        { name: '100', class: 'bg-rose-100', hex: '#ffe4e6' },
        { name: '200', class: 'bg-rose-200', hex: '#fecdd3' },
        { name: '300', class: 'bg-rose-300', hex: '#fda4af' },
        { name: '400', class: 'bg-rose-400', hex: '#fb7185' },
        { name: '500', class: 'bg-rose-500', hex: '#f43f5e' },
        { name: '600', class: 'bg-rose-600', hex: '#e11d48' },
        { name: '700', class: 'bg-rose-700', hex: '#be123c' },
        { name: '800', class: 'bg-rose-800', hex: '#9f1239' },
        { name: '900', class: 'bg-rose-900', hex: '#881337' },
        { name: '950', class: 'bg-rose-950', hex: '#4c0519' },
      ],
    },
  ];
}
