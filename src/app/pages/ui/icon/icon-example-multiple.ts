import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-icon-example-multiple',
  standalone: true,
  imports: [NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideCircleArrowUp:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-arrow-up"><path d="m15 11-3-3-3 3"/><path d="M12 16V8"/><circle cx="12" cy="12" r="10"/></svg>',
      lucideBell:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
      lucideCheckCircle:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',
      remixAngularjsLine:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L21 5V19L12 22L3 19V5L12 2ZM12 4.11L5 6.44V17.89L12 20.22L19 17.89V6.44L12 4.11ZM12 6L17.5 16H15.35L14.22 13.75H9.77L8.65 16H6.5L12 6ZM12 9.3L10.53 11.75H13.47L12 9.3Z"></path></svg>',
      remixGithubFill:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.4183 4.86624 20.1664 8.8351 21.4894C9.3351 21.5819 9.5176 21.2727 9.5176 21.0074C9.5176 20.7711 9.50885 20.1441 9.50385 19.3139C6.7221 19.9181 6.1351 17.9739 6.1351 17.9739C5.6801 16.8189 5.02385 16.5114 5.02385 16.5114C4.11635 15.8914 5.0926 15.9039 5.0926 15.9039C6.09635 15.9739 6.62385 16.9339 6.62385 16.9339C7.51385 18.4589 8.95885 18.0189 9.5276 17.7639C9.61885 17.1189 9.87635 16.6789 10.1614 16.4289C7.94135 16.1764 5.6076 15.3177 5.6076 11.4839C5.6076 10.3914 5.9976 9.4989 6.63885 8.80015C6.53635 8.5464 6.1926 7.5264 6.7376 6.14515C6.7376 6.14515 7.5776 5.8764 9.48885 7.17015C10.2864 6.94765 11.1414 6.83765 11.9914 6.8339C12.8414 6.83765 13.6964 6.94765 14.4951 7.17015C16.4039 5.8764 17.2426 6.14515 17.2426 6.14515C17.7889 7.5264 17.4451 8.5464 17.3439 8.80015C17.9864 9.4989 18.3739 10.3914 18.3739 11.4839C18.3739 15.3277 16.0364 16.1739 13.8089 16.4214C14.1676 16.7301 14.4876 17.3414 14.4876 18.2764C14.4876 19.6139 14.4751 20.6927 14.4751 21.0151C14.4751 21.2827 14.6551 21.5932 15.1639 21.4877C19.1301 20.1614 21.9926 16.4158 21.9926 12C21.9926 6.47715 17.5155 2 12.001 2Z"></path></svg>',
      remixTwitterFill:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M22.2127 5.65614C21.4777 5.98251 20.6877 6.20251 19.8577 6.30126C20.7039 5.79376 21.3539 4.99 21.6602 4.03126C20.8689 4.50126 19.9927 4.84251 19.0589 5.02626C18.3127 4.23126 17.2514 3.73251 16.0764 3.73251C13.8202 3.73251 11.9927 5.55876 11.9927 7.81376C11.9927 8.13376 12.0289 8.44626 12.0989 8.74626C8.70265 8.57626 5.6889 6.94751 3.66765 4.47251C3.3164 5.07626 3.11515 5.77751 3.11515 6.52376C3.11515 7.94126 3.8364 9.19376 4.93265 9.92626C4.2639 9.90501 3.63515 9.72126 3.08765 9.41751V9.46876C3.08765 11.4475 4.50015 13.0963 6.37765 13.4738C6.03515 13.5675 5.6739 13.6188 5.3014 13.6188C5.03765 13.6188 4.7814 13.5925 4.5314 13.545C5.0514 15.1675 6.56015 16.3488 8.3489 16.3813C6.9489 17.4788 5.18515 18.1325 3.2689 18.1325C2.9389 18.1325 2.61265 18.1138 2.29265 18.0763C4.1014 19.2363 6.25015 19.9138 8.55765 19.9138C16.0764 19.9138 20.1864 13.6825 20.1864 8.28376C20.1864 8.10626 20.1827 7.93 20.1752 7.75501C20.9739 7.17876 21.6664 6.46751 22.2127 5.65614Z"></path></svg>',
    }),
  ],
  template: `
    <div class="space-y-8 p-4">
      <div class="space-y-4">
        <h4 class="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Lucide Icons
        </h4>
        <div class="flex items-center gap-8">
          <div class="flex flex-col items-center gap-2">
            <ng-icon hlm size="xl" name="lucideCircleArrowUp" class="text-blue-500" />
            <span class="text-[10px] font-mono text-muted-foreground">CircleArrowUp</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <ng-icon hlm size="xl" name="lucideBell" class="text-orange-500" />
            <span class="text-[10px] font-mono text-muted-foreground">Bell</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <ng-icon hlm size="xl" name="lucideCheckCircle" class="text-green-500" />
            <span class="text-[10px] font-mono text-muted-foreground">CheckCircle</span>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <h4 class="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Remix Icons
        </h4>
        <div class="flex items-center gap-8">
          <div class="flex flex-col items-center gap-2">
            <ng-icon hlm size="xl" name="remixAngularjsLine" class="text-red-600" />
            <span class="text-[10px] font-mono text-muted-foreground">Angular</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <ng-icon
              hlm
              size="xl"
              name="remixGithubFill"
              class="text-slate-900 dark:text-slate-100"
            />
            <span class="text-[10px] font-mono text-muted-foreground">GitHub</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <ng-icon hlm size="xl" name="remixTwitterFill" class="text-sky-500" />
            <span class="text-[10px] font-mono text-muted-foreground">Twitter</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class IconExampleMultiple {}
