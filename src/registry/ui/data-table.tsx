"use client";

import * as React from "react";
import { useLayoutMotion } from "@/registry/ui/motion-control";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/registry/ui/table";
import {
  type Column,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";

/* ─── Composite DataTable ─── */

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  pageSize?: number;
  label?: string;
  getRowId?: (row: TData, index: number) => string;
  /** Track row positions while sorting a short page. */
  animateRows?: boolean;
  selectable?: boolean;
  columnPicker?: boolean;
  renderSelection?: (rows: TData[]) => React.ReactNode;
  emptyMessage?: string;
}

function DataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder = "Filter…",
  pageSize = 8,
  label = "Data",
  getRowId,
  animateRows = true,
  selectable = false,
  columnPicker = false,
  renderSelection,
  emptyMessage = "No results.",
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);

  const rows = useLayoutMotion<HTMLTableSectionElement>(sorting, "data-row-id", animateRows);

  const displayColumns = React.useMemo<ColumnDef<TData, TValue>[]>(
    () =>
      selectable
        ? [
            {
              id: "__select",
              enableHiding: false,
              enableSorting: false,
              header: ({ table }) => (
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  aria-label="Select this page"
                  checked={table.getIsAllPageRowsSelected()}
                  disabled={!table.getRowModel().rows.length}
                  ref={(node) => {
                    if (node)
                      node.indeterminate =
                        table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected();
                  }}
                  onChange={table.getToggleAllPageRowsSelectedHandler()}
                />
              ),
              cell: ({ row }) => (
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  aria-label={`Select row ${row.id}`}
                  checked={row.getIsSelected()}
                  onChange={row.getToggleSelectedHandler()}
                />
              ),
            },
            ...columns,
          ]
        : columns,
    [columns, selectable],
  );
  const table = useReactTable({
    data,
    getRowId,
    columns: displayColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: (update) => {
      rows.capture();
      setSorting(update);
    },
    onColumnFiltersChange: setColumnFilters,
    state: { sorting, columnFilters },
    initialState: { pagination: { pageSize: Math.max(1, Math.floor(pageSize) || 1) } },
  });

  const selected = selectable ? table.getSelectedRowModel().rows.map((row) => row.original) : [];
  return (
    <div className="min-w-0 space-y-3">
      {(searchKey || columnPicker) && (
        <div className="flex flex-wrap items-start justify-between gap-2">
          {searchKey && (
            <input
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              value={(table.getColumn(searchKey)?.getFilterValue() as string) ?? ""}
              onChange={(e) => table.getColumn(searchKey)?.setFilterValue(e.target.value)}
              className="h-9 w-full max-w-[260px] rounded-[10px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] px-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[color:var(--ring)] focus:ring-offset-0 motion-safe:transition-shadow"
            />
          )}
          {columnPicker && (
            <details className="rounded-lg border border-hairline bg-surface-1 px-3 text-xs">
              <summary className="cursor-pointer py-2.5">Columns</summary>
              {table
                .getAllLeafColumns()
                .filter((c) => c.getCanHide())
                .map((c) => (
                  <label key={c.id} className="flex items-center gap-2 pb-2">
                    <input
                      type="checkbox"
                      className="accent-primary"
                      checked={c.getIsVisible()}
                      disabled={
                        c.getIsVisible() &&
                        table.getVisibleLeafColumns().filter((col) => col.id !== "__select")
                          .length === 1
                      }
                      onChange={c.getToggleVisibilityHandler()}
                    />
                    {typeof c.columnDef.header === "string" ? c.columnDef.header : c.id}
                  </label>
                ))}
            </details>
          )}
        </div>
      )}
      <Table aria-label={label}>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((header) => (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  aria-sort={
                    header.column.getIsSorted() === "asc"
                      ? "ascending"
                      : header.column.getIsSorted() === "desc"
                        ? "descending"
                        : undefined
                  }
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody ref={rows.ref}>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-row-id={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {selectable && (
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span role="status" className="text-muted-foreground">
            {selected.length} selected
          </span>
          {selected.length > 0 && (
            <>
              <button
                type="button"
                className="text-neon-cyan hover:underline"
                onClick={() => table.resetRowSelection()}
              >
                Clear selection
              </button>
              {renderSelection?.(selected)}
            </>
          )}
        </div>
      )}
      {table.getPageCount() > 1 && (
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-mono text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="h-7 w-7 flex items-center justify-center rounded-[8px] border border-[color:var(--hairline)] text-muted-foreground hover:text-foreground hover:bg-white/5 motion-safe:transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next page"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="h-7 w-7 flex items-center justify-center rounded-[8px] border border-[color:var(--hairline)] text-muted-foreground hover:text-foreground hover:bg-white/5 motion-safe:transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Sortable header helper ─── */
function SortableHeader<TData, TValue>({
  column,
  children,
}: {
  column: Column<TData, TValue>;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="flex items-center gap-1 hover:text-foreground motion-safe:transition-colors"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {children}
      {column.getIsSorted() === "asc" ? (
        <ArrowUp size={12} aria-hidden />
      ) : column.getIsSorted() === "desc" ? (
        <ArrowDown size={12} aria-hidden />
      ) : (
        <ArrowUpDown size={12} aria-hidden />
      )}
    </button>
  );
}

export { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, DataTable, SortableHeader };
export type { DataTableProps };
