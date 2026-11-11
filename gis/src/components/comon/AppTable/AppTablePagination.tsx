import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Table } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useState } from "react";

type AppTablePaginationProps<TData> = {
  table: Table<TData>;
  disabled?: boolean;
};

function getPaginationItems(currentPage: number, pageCount: number) {
  const pages = new Set<number>();

  pages.add(0);
  pages.add(pageCount - 1);
  pages.add(currentPage - 1);
  pages.add(currentPage);
  pages.add(currentPage + 1);

  const validPages = Array.from(pages)
    .filter((page) => page >= 0 && page < pageCount)
    .sort((a, b) => a - b);

  return validPages.flatMap((page, index) => {
    const previousPage = validPages[index - 1];

    if (index > 0 && page - previousPage > 1) {
      return ["ellipsis", page] as const;
    }

    return [page] as const;
  });
}

export default function AppTablePagination<TData>({
  table,
  disabled = false,
}: AppTablePaginationProps<TData>) {
  const [pageInput, setPageInput] = useState("");

  const currentPage = table.getState().pagination.pageIndex;
  const pageCount = table.getPageCount();

  const handlePageInputSubmit = () => {
    const input = pageInput.trim();
    const value = Number(input);
    setPageInput("");
    // Không gửi pageIndex âm khi tổng số trang bằng 0 hoặc input không hợp lệ.
    if (disabled || pageCount === 0 || !input || !Number.isInteger(value)) return;
    table.setPageIndex(Math.max(0, Math.min(value - 1, pageCount - 1)));
  };

  return (
    <div className="grid grid-cols-3 items-center border-t border-slate-100 px-6 py-4">
      <div className="flex items-center gap-2 text-[13px] text-slate-500">
        <span>Số dòng/trang</span>

        <Select
          disabled={disabled}
          value={String(table.getState().pagination.pageSize)}
          onValueChange={(value) => {
            table.setPageSize(Number(value));
          }}
        >
          <SelectTrigger
            aria-label="Số dòng mỗi trang"
            className="
      h-8 w-20 rounded-xl border-slate-200
      bg-white text-[13px] shadow-none
    "
          >
            <SelectValue />
          </SelectTrigger>

          <SelectContent
            className="
      rounded-2xl border-0
      shadow-[0_16px_40px_rgba(15,23,42,0.12)]
    "
          >
            {[10, 20, 50, 100].map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-center gap-2">
        <input
          type="text"
          inputMode="numeric"
          aria-label="Đi đến trang"
          disabled={disabled || pageCount === 0}
          value={pageInput}
          onChange={(event) => setPageInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handlePageInputSubmit();
            }
          }}
          placeholder="Page"
          className="h-8 w-14 rounded-lg border border-slate-200 bg-white px-2 text-center text-[12px] outline-none transition focus:border-(--color-primary)"
        />
        <button
          type="button"
          aria-label="Trang đầu"
          onClick={() => table.firstPage()}
          disabled={disabled || pageCount === 0 || !table.getCanPreviousPage()}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronsLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-label="Trang trước"
          onClick={() => table.previousPage()}
          disabled={disabled || pageCount === 0 || !table.getCanPreviousPage()}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {getPaginationItems(currentPage, pageCount).map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="flex h-8 w-8 items-center justify-center text-[13px] text-slate-400"
            >
              ...
            </span>
          ) : (
            <button
              type="button"
              key={item}
              aria-label={`Trang ${item + 1}`}
              aria-current={currentPage === item ? "page" : undefined}
              disabled={disabled}
              onClick={() => table.setPageIndex(item)}
              className={[
                "flex h-8 w-8 items-center justify-center rounded-lg text-[13px] transition",
                currentPage === item
                  ? "bg-(--color-primary) text-white"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50",
              ].join(" ")}
            >
              {item + 1}
            </button>
          )
        )}

        <button
          type="button"
          aria-label="Trang sau"
          onClick={() => table.nextPage()}
          disabled={disabled || pageCount === 0 || !table.getCanNextPage()}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-label="Trang cuối"
          onClick={() => table.lastPage()}
          disabled={disabled || pageCount === 0 || !table.getCanNextPage()}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>

      <div className="text-right text-[13px] text-slate-500">
        Trang {pageCount === 0 ? 0 : currentPage + 1} / {pageCount} 
      </div>
    </div>
  );
}
