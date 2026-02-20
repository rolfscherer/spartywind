import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-scrollable',
  imports: [BrnSelectImports, HlmSelectImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-select scrollable="true" placeholder="Select a city">
      <hlm-select-trigger class="w-64 border-purple-200 focus:ring-purple-500">
        <hlm-select-value />
      </hlm-select-trigger>
      <hlm-select-content class="max-h-80 min-w-[280px]">
        <hlm-select-scroll-up />
        <hlm-select-group>
          <hlm-select-label class="text-purple-600">Germany</hlm-select-label>
          <hlm-option value="berlin">Berlin</hlm-option>
          <hlm-option value="munich">Munich</hlm-option>
          <hlm-option value="hamburg">Hamburg</hlm-option>
          <hlm-option value="frankfurt">Frankfurt</hlm-option>
          <hlm-option value="cologne">Cologne</hlm-option>
        </hlm-select-group>
        <hlm-select-group>
          <hlm-select-label class="text-blue-600">United Kingdom</hlm-select-label>
          <hlm-option value="london">London</hlm-option>
          <hlm-option value="manchester">Manchester</hlm-option>
          <hlm-option value="birmingham">Birmingham</hlm-option>
          <hlm-option value="edinburgh">Edinburgh</hlm-option>
        </hlm-select-group>
        <hlm-select-group>
          <hlm-select-label class="text-green-600">France</hlm-select-label>
          <hlm-option value="paris">Paris</hlm-option>
          <hlm-option value="lyon">Lyon</hlm-option>
          <hlm-option value="marseille">Marseille</hlm-option>
          <hlm-option value="nice">Nice</hlm-option>
        </hlm-select-group>
        <hlm-select-group>
          <hlm-select-label class="text-amber-600">USA</hlm-select-label>
          <hlm-option value="nyc">New York</hlm-option>
          <hlm-option value="la">Los Angeles</hlm-option>
          <hlm-option value="chicago">Chicago</hlm-option>
          <hlm-option value="sf">San Francisco</hlm-option>
          <hlm-option value="miami">Miami</hlm-option>
          <hlm-option value="seattle">Seattle</hlm-option>
        </hlm-select-group>
        <hlm-select-scroll-down />
      </hlm-select-content>
    </hlm-select>
  `,
})
export class SelectExampleScrollable {}
