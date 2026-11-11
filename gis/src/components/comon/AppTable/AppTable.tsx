import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import AppTablePagination from "./AppTablePagination";
import AppTableEmpty from "./AppTableEmpty";
import { cn } from "@/lib/utils";

type AppTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData>[];
  isloading?: boolean;
  bordered?: boolean;
  striped?: boolean;
  className?: string;
};

export default function AppTable<TData>({
  data,
  columns,
  isloading = false,
  bordered = false,
  striped = false,
  className,
}: AppTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
  });

  return (
    <>
      <div className="overflow-x-auto">
        <table className={cn(
          "w-full table-fixed",
          bordered && "border-collapse [&_th]:border [&_td]:border [&_th]:border-slate-300 [&_td]:border-slate-200",
          className,
        )}>
          <thead className="bg-(--color-primary-light)">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="select-none px-3 py-2 text-left text-sm font-semibold text-slate-700"
                           style={{ width: header.column.columnDef.meta?.width }}
                  >
                    <div className={`flex justify-${header.column.columnDef.meta?.align ?? 'start'} cursor-pointer items-center gap-1`}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}

                      {{
                        asc: "↑",
                        desc: "↓",
                      }[header.column.getIsSorted() as string] ?? null}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {isloading ? (
                   <tr>
                    <td colSpan={columns.length} className="px-3 py-2 text-center">
                      <Button variant="outline" disabled>
                        <Spinner className="mr-2" />
                        Loading...
                      </Button>
                    </td>
                   </tr>
          
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={cn(
                    "border-t border-slate-100 transition hover:bg-slate-50",
                    striped && "even:bg-slate-50/70 hover:bg-indigo-50/50",
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={`px-3 py-2 text-sm text-slate-700 overflow-auto text-${cell.column.columnDef.meta?.alignTd ?? 'start'}`}
                             style={{ width: cell.column.columnDef.meta?.width }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) :  (
              <tr>
                <td colSpan={columns.length}>
                  <AppTableEmpty />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AppTablePagination table={table} />
    </>
  );
}
