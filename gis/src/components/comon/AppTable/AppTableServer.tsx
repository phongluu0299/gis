import {
  flexRender,
  functionalUpdate,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type OnChangeFn,
  type PaginationState,
  type SortingState,
  type TableOptions,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import AppTableEmpty from "./AppTableEmpty";
import AppTablePagination from "./AppTablePagination";
import { cn } from "@/lib/utils";

export type AppTableServerProps<TData> = {
  /** Chỉ các dòng của trang hiện tại, đã được BE sắp xếp. */
  data: TData[];
  columns: ColumnDef<TData>[];
  /** Tổng số bản ghi sau khi lọc, không phải data.length của một trang. */
  rowCount: number;
  /** pageIndex bắt đầu từ 0; pageSize phải lớn hơn 0. */
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  isloading?: boolean;
  bordered?: boolean;
  striped?: boolean;
  className?: string;
  getRowId?: TableOptions<TData>["getRowId"];
  /** Chỉ bật nếu API hỗ trợ nhiều cột sort. */
  enableMultiSort?: boolean;
};

export default function AppTableServer<TData>({
  data,
  columns,
  rowCount,
  pagination,
  onPaginationChange,
  sorting,
  onSortingChange,
  isloading = false,
  bordered = false,
  striped = false,
  className,
  getRowId,
  enableMultiSort = false,
}: AppTableServerProps<TData>) {
  const handlePaginationChange: OnChangeFn<PaginationState> = (updater) => {
    onPaginationChange((previous) => {
      const next = functionalUpdate(updater, previous);
      // Đổi pageSize luôn về trang đầu, thay vì giữ vị trí dòng như chế độ FE.
      return next.pageSize !== previous.pageSize ? { ...next, pageIndex: 0 } : next;
    });
  };

  const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
    onSortingChange(updater);
    onPaginationChange((previous) => ({ ...previous, pageIndex: 0 }));
  };

  const table = useReactTable({
    data,
    columns,
    rowCount,
    state: { pagination, sorting },
    onPaginationChange: handlePaginationChange,
    onSortingChange: handleSortingChange,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    // BE đã sort và phân trang: không thêm getSortedRowModel/getPaginationRowModel.
    manualSorting: true,
    manualPagination: true,
    autoResetPageIndex: false,
    enableMultiSort,
    sortDescFirst: false,
  });
  const colSpan = Math.max(1, table.getVisibleLeafColumns().length);

  return (
    <>
      <div className="overflow-x-auto" aria-busy={isloading}>
        <table className={cn(
          "w-full table-fixed",
          bordered && "border-collapse [&_th]:border [&_td]:border [&_th]:border-slate-200 [&_td]:border-slate-200",
          className,
        )}>
          <thead className="bg-slate-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const direction = header.column.getIsSorted();
                  const canSort = !header.isPlaceholder && header.column.getCanSort();
                  return (
                    <th
                      key={header.id}
                      colSpan={header.colSpan}
                      scope="col"
                      aria-sort={direction === "asc" ? "ascending" : direction === "desc" ? "descending" : undefined}
                      className="select-none px-6 py-4 text-left text-sm font-semibold text-slate-700"
                      style={{ width: header.column.columnDef.meta?.width }}
                    >
                      {header.isPlaceholder ? null : canSort ? (
                        <button
                          type="button"
                          disabled={isloading}
                          onClick={header.column.getToggleSortingHandler()}
                          className="flex w-full cursor-pointer items-center gap-1 text-left disabled:cursor-wait"
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          <span aria-hidden="true">{direction === "asc" ? "↑" : direction === "desc" ? "↓" : null}</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {isloading ? (
              <tr>
                <td colSpan={colSpan} className="px-6 py-4 text-center">
                  <Button type="button" variant="outline" disabled>
                    <Spinner className="mr-2" />
                    Loading...
                  </Button>
                </td>
              </tr>
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className={cn(
                  "border-t border-slate-100 transition hover:bg-slate-50",
                  striped && "even:bg-slate-50/70 hover:bg-indigo-50/50",
                )}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 text-sm text-slate-700"
                      style={{ width: cell.column.columnDef.meta?.width }}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr><td colSpan={colSpan}><AppTableEmpty /></td></tr>
            )}
          </tbody>
        </table>
      </div>
      <AppTablePagination table={table} disabled={isloading} />
    </>
  );
}
