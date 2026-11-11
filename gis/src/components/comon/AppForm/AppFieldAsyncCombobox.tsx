import { useEffect, useMemo, useState } from "react";
import { useInfiniteQuery, type QueryKey } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { AppFieldCombobox, type AppFieldComboboxProps } from "./AppFieldCombobox";
import type { AppFieldOption } from "./app-field.types";

export type AppFieldCursor = string | number | null;
export type AppFieldOptionPage = {
  options: AppFieldOption[];
  nextCursor?: AppFieldCursor;
};
export type AppFieldLoadOptions = (params: {
  search: string;
  cursor: AppFieldCursor;
  signal: AbortSignal;
}) => Promise<AppFieldOptionPage>;

export type AppFieldAsyncComboboxProps<IsMulti extends boolean = false> =
  Omit<AppFieldComboboxProps<IsMulti>, "options" | "inputValue" | "onInputChange" | "isLoading" | "filterOption" | "onMenuScrollToBottom" | "menuIsOpen" | "defaultMenuIsOpen"> & {
    queryKey: QueryKey;
    loadOptions: AppFieldLoadOptions;
    debounceMs?: number;
  };

// Cần QueryClientProvider. queryKey phải chứa các phụ thuộc như đơn vị cha hoặc bộ lọc.
export function AppFieldAsyncCombobox<IsMulti extends boolean = false>({
  queryKey, loadOptions, debounceMs = 300, description,
  onMenuOpen, onMenuClose, noOptionsMessage, ...props
}: AppFieldAsyncComboboxProps<IsMulti>) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), debounceMs);
    return () => clearTimeout(timer);
  }, [search, debounceMs]);

  const query = useInfiniteQuery({
    queryKey: ["app-form-options", ...queryKey, debouncedSearch],
    initialPageParam: null as AppFieldCursor,
    queryFn: ({ pageParam, signal }) => loadOptions({ search: debouncedSearch, cursor: pageParam, signal }),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: menuOpen && search === debouncedSearch,
    staleTime: 60_000,
  });

  // API có thể trả trùng bản ghi giữa các trang; mỗi value chỉ hiển thị một lần.
  const options = useMemo(() => Array.from(new Map(
    query.data?.pages.flatMap((page) => page.options).map((option) => [option.value, option]),
  ).values()), [query.data]);
  const waitingForSearch = search !== debouncedSearch;

  return (
    <div className="space-y-2">
      <AppFieldCombobox<IsMulti>
        {...props}
        description={description}
        options={waitingForSearch ? [] : options}
        inputValue={search}
        onInputChange={(value, meta) => {
          if (meta.action === "input-change" || meta.action === "set-value" || meta.action === "menu-close") {
            setSearch(value);
          }
        }}
        menuIsOpen={menuOpen}
        onMenuOpen={() => { setMenuOpen(true); onMenuOpen?.(); }}
        onMenuClose={() => { setMenuOpen(false); onMenuClose?.(); }}
        isLoading={query.isFetching || waitingForSearch}
        loadingMessage={() => "Đang tải lựa chọn..."}
        noOptionsMessage={noOptionsMessage ?? (() => query.isError ? "Không thể tải lựa chọn." : "Không tìm thấy kết quả.")}
        // Server đã lọc và phân trang; không lọc lại theo nhãn ở trình duyệt.
        filterOption={null}
        onMenuScrollToBottom={() => {
          if (query.hasNextPage && !query.isFetching && !waitingForSearch) {
            void query.fetchNextPage();
          }
        }}
      />
      {query.isError && !waitingForSearch && (
        <div role="alert" className="flex items-center gap-2 text-sm text-red-600">
          <span>Không thể tải lựa chọn. {query.error.message}</span>
          <Button type="button" variant="outline" size="sm" disabled={query.isFetching || waitingForSearch}
            onClick={() => {
              // Nếu tải trang sau lỗi, thử lại trang đó, giữ nguyên các lựa chọn đã tải.
              if (query.isFetchNextPageError) void query.fetchNextPage();
              else void query.refetch();
            }}>
            Thử lại
          </Button>
        </div>
      )}
      {query.isFetchingNextPage && <p role="status" className="text-sm text-slate-500">Đang tải thêm...</p>}
    </div>
  );
}
