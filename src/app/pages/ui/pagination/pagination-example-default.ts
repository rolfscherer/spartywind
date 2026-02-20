import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmPaginationImports } from '@spartan-ng/helm/pagination';

@Component({
  selector: 'app-pagination-example-default',
  imports: [HlmPaginationImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav hlmPagination>
      <ul hlmPaginationContent>
        <li hlmPaginationItem>
          <hlm-pagination-previous link="/ui/menubar" />
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#">1</a>
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#" isActive>2</a>
        </li>
        <li hlmPaginationItem>
          <a hlmPaginationLink link="#">3</a>
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-ellipsis />
        </li>
        <li hlmPaginationItem>
          <hlm-pagination-next link="/ui/popover" />
        </li>
      </ul>
    </nav>
  `,
})
export class PaginationExampleDefault {}
