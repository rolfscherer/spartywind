import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  numberAttribute,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { HlmNumberedPaginationQueryParams } from '@spartan-ng/helm/pagination';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pagination-example-advanced-query',
  imports: [HlmNumberedPaginationQueryParams],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 rounded-xl bg-blue-50/10">
      <h4
        class="text-sm font-bold text-blue-600 dark:text-blue-400 mb-4 uppercase tracking-tighter"
      >
        Query Sync Active
      </h4>

      <hlm-numbered-pagination-query-params
        [currentPage]="page()"
        [(itemsPerPage)]="pageSize"
        [totalItems]="totalProducts()"
        class="w-full"
      />

      <div class="mt-4 text-xs text-center text-muted-foreground italic">
        Note: The URL will update with <strong>?page={{ page() }}</strong> as you navigate.
      </div>
    </div>
  `,
})
export class PaginationExampleAdvancedQuery {
  private readonly _route = inject(ActivatedRoute);

  private readonly _pageQuery = toSignal(
    this._route.queryParamMap.pipe(
      map((params) => {
        const pageQuery = params.get('page');
        return pageQuery ? numberAttribute(pageQuery, 1) : undefined;
      }),
    ),
  );

  public readonly page = computed(() => this._pageQuery() ?? 1);
  public readonly pageSize = signal(10);
  public readonly totalProducts = signal(100);
}
