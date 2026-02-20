import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmNumberedPagination } from '@spartan-ng/helm/pagination';

@Component({
  selector: 'app-pagination-example-advanced',
  imports: [HlmNumberedPagination],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between px-2 text-sm text-muted-foreground">
        <span
          >Showing results {{ (page() - 1) * pageSize() + 1 }} - {{ page() * pageSize() }} of
          {{ totalRecords() }}</span
        >
        <span class="font-medium text-blue-600 dark:text-blue-400 italic">Page {{ page() }}</span>
      </div>

      <hlm-numbered-pagination
        [(currentPage)]="page"
        [(itemsPerPage)]="pageSize"
        [totalItems]="totalRecords()"
        class="w-full"
      />
    </div>
  `,
})
export class PaginationExampleAdvanced {
  public readonly page = signal(1);
  public readonly pageSize = signal(10);
  public readonly totalRecords = signal(120);
}
