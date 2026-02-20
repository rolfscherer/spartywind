import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmPaginationImports } from '@spartan-ng/helm/pagination';

@Component({
  selector: 'app-pagination-example-icon-only',
  imports: [HlmPaginationImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav hlmPagination>
      <ul hlmPaginationContent>
        <li hlmPaginationItem>
          <hlm-pagination-previous
            iconOnly="true"
            link="/ui/menubar"
            class="text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
          />
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" class="rounded-full">1</a>
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" isActive class="rounded-full bg-blue-600 text-white">2</a>
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" class="rounded-full">3</a>
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-ellipsis />
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-next
            iconOnly="true"
            link="/ui/popover"
            class="text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
          />
        </li>
      </ul>
    </nav>
  `,
})
export class PaginationExampleIconOnly {}
