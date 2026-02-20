import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmTableImports } from '@spartan-ng/helm/table';
import {
  type ColumnDef,
  type ColumnFiltersState,
  createAngularTable,
  flexRenderComponent,
  FlexRenderDirective,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from '@tanstack/angular-table';
import { TableHeadSelection, TableRowSelection } from './selection-column';
import { TableHeadSortButton } from './sort-header-button';
import { ActionDropdown } from './action-dropdown';
import { Payment, PAYMENT_DATA } from './payment-data';
import { hlmMuted } from '@spartan-ng/helm/typography';

@Component({
  selector: 'app-data-table-example-advanced',
  standalone: true,
  imports: [
    FlexRenderDirective,
    FormsModule,
    HlmDropdownMenuImports,
    HlmButtonImports,
    NgIcon,
    HlmIconImports,
    HlmInputImports,
    BrnSelectImports,
    HlmTableImports,
  ],
  providers: [provideIcons({ lucideChevronDown })],
  template: `
    <div class="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
      <input
        hlmInput
        class="w-full md:w-80"
        placeholder="Search all columns..."
        (input)="_filterChanged($event)"
      />

      <div class="flex items-center gap-2">
        <button hlmBtn variant="outline" align="end" [hlmDropdownMenuTrigger]="menu">
          Columns
          <ng-icon hlm name="lucideChevronDown" class="ml-2" size="sm" />
        </button>
      </div>

      <ng-template #menu>
        <hlm-dropdown-menu class="w-32">
          @for (column of _hidableColumns; track column.id) {
            <button
              hlmDropdownMenuCheckbox
              class="capitalize"
              [checked]="column.getIsVisible()"
              (triggered)="column.toggleVisibility()"
            >
              <hlm-dropdown-menu-checkbox-indicator />
              {{ column.columnDef.id }}
            </button>
          }
        </hlm-dropdown-menu>
      </ng-template>
    </div>
    <div class="overflow-hidden rounded-md border border-border shadow-sm">
      @defer {
        <div hlmTableContainer>
          <table hlmTable class="w-full text-sm">
            <thead hlmTHead class="bg-muted/50">
              @for (headerGroup of _table.getHeaderGroups(); track headerGroup.id) {
                <tr hlmTr>
                  @for (header of headerGroup.headers; track header.id) {
                    <th hlmTh [attr.colSpan]="header.colSpan" class="font-bold py-3">
                      @if (!header.isPlaceholder) {
                        <ng-container
                          *flexRender="
                            header.column.columnDef.header;
                            props: header.getContext();
                            let headerText
                          "
                        >
                          <div [innerHTML]="headerText"></div>
                        </ng-container>
                      }
                    </th>
                  }
                </tr>
              }
            </thead>
            <tbody hlmTBody>
              @for (row of _table.getRowModel().rows; track row.id) {
                <tr
                  hlmTr
                  class="hover:bg-muted/30 transition-colors"
                  [attr.data-state]="row.getIsSelected() && 'selected'"
                >
                  @for (cell of row.getVisibleCells(); track $index) {
                    <td hlmTd class="py-3">
                      <ng-container
                        *flexRender="cell.column.columnDef.cell; props: cell.getContext(); let cell"
                      >
                        <div [innerHTML]="cell"></div>
                      </ng-container>
                    </td>
                  }
                </tr>
              } @empty {
                <tr hlmTr>
                  <td hlmTd class="h-24 text-center" [attr.colspan]="_columns.length">
                    No results found for your search.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>

    <div class="flex flex-col justify-between py-4 sm:flex-row sm:items-center">
      <div class="flex items-center gap-4">
        @if (_table.getRowCount() > 0) {
          <div class="${hlmMuted} text-xs font-medium">
            {{ _table.getSelectedRowModel().rows.length }} of {{ _table.getRowCount() }} row(s)
            selected
          </div>
        }
      </div>

      <div class="mt-2 flex items-center space-x-2 sm:mt-0">
        <span class="text-xs font-medium text-muted-foreground mr-2">
          Page {{ _table.getState().pagination.pageIndex + 1 }} of {{ _table.getPageCount() }}
        </span>
        <button
          size="sm"
          variant="outline"
          hlmBtn
          [disabled]="!_table.getCanPreviousPage()"
          (click)="_table.previousPage()"
        >
          Previous
        </button>
        <button
          size="sm"
          variant="outline"
          hlmBtn
          [disabled]="!_table.getCanNextPage()"
          (click)="_table.nextPage()"
        >
          Next
        </button>
      </div>
    </div>
  `,
})
export class DataTableExampleAdvanced {
  protected _filterChanged(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this._table.setGlobalFilter(value);
  }

  protected readonly _columns: ColumnDef<Payment>[] = [
    {
      id: 'select',
      header: () => flexRenderComponent(TableHeadSelection),
      cell: () => flexRenderComponent(TableRowSelection),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'status',
      id: 'status',
      header: 'Status',
      enableSorting: true,
      cell: (info) => {
        const status = info.getValue<string>();
        let colorClass = '';

        switch (status) {
          case 'success':
            colorClass =
              'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200';
            break;
          case 'processing':
            colorClass =
              'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200';
            break;
          case 'pending':
            colorClass =
              'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200';
            break;
          case 'failed':
            colorClass =
              'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200';
            break;
        }

        return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${colorClass} capitalize">${status}</span>`;
      },
    },
    {
      accessorKey: 'email',
      id: 'email',
      header: () => flexRenderComponent(TableHeadSortButton, { inputs: { header: 'Email' } }),
      cell: (info) => `<div class="font-medium text-foreground">${info.getValue<string>()}</div>`,
    },
    {
      accessorKey: 'amount',
      id: 'amount',
      header: () => {
        return `<div class="text-right font-bold">Amount</div>`;
      },
      enableSorting: true,
      cell: (info) => {
        const amount = parseFloat(info.getValue<string>());
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(amount);

        const color = amount > 500 ? 'text-orange-600 dark:text-orange-400' : 'text-foreground';
        return `<div class="text-right font-mono ${color}">${formatted}</div>`;
      },
    },
    {
      id: 'actions',
      enableHiding: false,
      cell: () => flexRenderComponent(ActionDropdown),
    },
  ];

  private readonly _columnFilters = signal<ColumnFiltersState>([]);
  private readonly _sorting = signal<SortingState>([]);
  private readonly _rowSelection = signal<RowSelectionState>({});
  private readonly _columnVisibility = signal<VisibilityState>({});
  private readonly _globalFilter = signal<string>('');

  protected readonly _table = createAngularTable<Payment>(() => ({
    data: PAYMENT_DATA,
    columns: this._columns,
    onSortingChange: (updater) => {
      if (updater instanceof Function) {
        this._sorting.update(updater);
      } else {
        this._sorting.set(updater);
      }
    },
    onColumnFiltersChange: (updater) => {
      if (updater instanceof Function) {
        this._columnFilters.update(updater);
      } else {
        this._columnFilters.set(updater);
      }
    },
    onGlobalFilterChange: (updater) => {
      if (updater instanceof Function) {
        this._globalFilter.update(updater);
      } else {
        this._globalFilter.set(updater);
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: (updater) => {
      if (updater instanceof Function) {
        this._columnVisibility.update(updater);
      } else {
        this._columnVisibility.set(updater);
      }
    },
    onRowSelectionChange: (updater) => {
      if (updater instanceof Function) {
        this._rowSelection.update(updater);
      } else {
        this._rowSelection.set(updater);
      }
    },
    state: {
      sorting: this._sorting(),
      columnFilters: this._columnFilters(),
      columnVisibility: this._columnVisibility(),
      rowSelection: this._rowSelection(),
      globalFilter: this._globalFilter(),
    },
  }));
  protected readonly _hidableColumns = this._table
    .getAllColumns()
    .filter((column) => column.getCanHide());
}
