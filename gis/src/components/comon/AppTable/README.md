# AppTableServer

Bảng cùng giao diện với AppTable nhưng sort và phân trang do BE thực hiện.
AppTable FE tiếp tục dùng như cũ. Cả hai dùng chung AppTablePagination.

## Viền và dòng xen kẽ (cả AppTable và AppTableServer)

- `bordered`: kẻ viền từng ô tiêu đề và dữ liệu, mặc định false.
- `striped`: tô nền xen kẽ các dòng dữ liệu, mặc định false.
- `className`: tùy chỉnh class của thẻ table.

```tsx
<AppTable data={rows} columns={columns} bordered striped />

<AppTableServer
  data={rows}
  columns={columns}
  rowCount={totalCount}
  pagination={pagination}
  onPaginationChange={setPagination}
  sorting={sorting}
  onSortingChange={setSorting}
  bordered
  striped
/>
```

## Props

| Prop | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| data | Có | Các dòng của đúng trang BE vừa trả về, đã sort |
| columns | Có | ColumnDef<TData>[] giống AppTable |
| rowCount | Có | Tổng số bản ghi thỏa bộ lọc, lấy từ BE |
| pagination | Có | { pageIndex, pageSize }; pageIndex bắt đầu từ 0 |
| onPaginationChange | Có | Callback nhận giá trị hoặc updater; truyền setPagination |
| sorting | Có | SortingState: [] hoặc [{ id: "name", desc: false }] |
| onSortingChange | Có | Callback nhận giá trị hoặc updater; truyền setSorting |
| isloading | Không | Mặc định false; true hiện Loading và khóa sort/phân trang |
| getRowId | Không | (row) => String(row.id), nên truyền ID ổn định từ BE |
| enableMultiSort | Không | Mặc định false; chỉ bật khi BE hỗ trợ nhiều cột |

Bảng không tự gọi API. Thay đổi state ở trang cha sẽ làm query gọi service.
Không dùng getSortedRowModel/getPaginationRowModel ở component này.

- Đổi sort hoặc pageSize tự về pageIndex 0.
- Click sort: tăng dần → giảm dần → bỏ sort; có thể cấu hình từng cột qua ColumnDef.
- Cột thao tác/STT không cần sort: enableSorting: false.
- Nếu enableMultiSort=true, nhấn Shift khi chọn cột và gửi toàn bộ sorting cho BE.
- pageIndex >= 0, pageSize > 0, rowCount >= 0.
- rowCount không phải data.length; ví dụ một trang có 10 dòng nhưng tổng có 125 bản ghi.
- Bảng rỗng hiển thị Page 0 of 0 và khóa nút chuyển trang.
- isloading nên lấy từ query.isFetching để khóa thao tác cả khi tải trang/sort mới.
- Khi đổi bộ lọc hoặc xóa dữ liệu làm trang hiện tại không còn tồn tại, trang cha cần reset/clamp pageIndex rồi tải lại.
- Lỗi API được service throw; trang cha hiển thị thông báo lỗi/nút thử lại.

## Ví dụ trang cha dùng TanStack Query

Ví dụ giả định BE trả Result<{ items: Product[]; totalCount: number }>.
Đổi tên endpoint, tham số và response theo API thực tế.

```tsx
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ColumnDef, PaginationState, SortingState } from "@tanstack/react-table";
import { AppTableServer } from "@/components/comon/AppTable";
import { productService } from "../services/product.service";

type Product = { id: number; name: string; price: number };
const EMPTY_ROWS: Product[] = [];
const columns: ColumnDef<Product>[] = [
  { accessorKey: "name", header: "Tên", meta: { width: "65%" } },
  { accessorKey: "price", header: "Giá", meta: { width: "35%" } },
];

export default function ProductList() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [sorting, setSorting] = useState<SortingState>([]);

  const sort = sorting[0];
  const params = {
    pageNumber: pagination.pageIndex + 1, // Ví dụ BE đếm trang từ 1.
    pageSize: pagination.pageSize,
    sortBy: sort?.id,
    sortDirection: sort ? (sort.desc ? "desc" : "asc") : undefined,
  };

  const query = useQuery({
    queryKey: ["products", "list", params],
    queryFn: ({ signal }) => productService.getPage(params, signal),
    // Giữ tổng số bản ghi cũ khi chờ request mới, tránh thanh phân trang nhảy về 0.
    placeholderData: keepPreviousData,
  });

  if (query.isError) {
    return (
      <div role="alert">
        <p>{query.error.message}</p>
        <button type="button" onClick={() => query.refetch()}>Thử lại</button>
      </div>
    );
  }

  return (
    <AppTableServer
      data={query.data?.data.items ?? EMPTY_ROWS}
      columns={columns}
      rowCount={query.data?.data.totalCount ?? 0}
      pagination={pagination}
      onPaginationChange={setPagination}
      sorting={sorting}
      onSortingChange={setSorting}
      isloading={query.isFetching}
      getRowId={row => String(row.id)}
    />
  );
}
```

## Ví dụ service

```ts
import { axiosClient } from "@/lib/axios";
import type { Result } from "@/types/basetype";

type Product = { id: number; name: string; price: number };
type ProductPage = { items: Product[]; totalCount: number };
type ProductParams = {
  pageNumber: number;
  pageSize: number;
  sortBy?: string;
  sortDirection?: string;
};

export const productService = {
  getPage: async (params: ProductParams, signal?: AbortSignal): Promise<Result<ProductPage>> => {
    const { data: result } = await axiosClient.get<Result<ProductPage>>("/products", {
      params,
      signal,
    });
    if (result.code >= 400) {
      throw new Error(result.message || "Không thể tải danh sách");
    }
    return result;
  },
};
```

## Quy ước gửi BE

Ví dụ khi chọn trang 3, 20 dòng/trang, sort tên giảm dần:

```text
FE pagination = { pageIndex: 2, pageSize: 20 }
FE sorting    = [{ id: "name", desc: true }]

GET /products?pageNumber=3&pageSize=20&sortBy=name&sortDirection=desc
```

- Nếu BE nhận offset/limit: offset = pageIndex * pageSize, limit = pageSize.
- Nếu BE đếm trang từ 0: gửi pageIndex trực tiếp, không cộng 1.
- Nếu ID cột FE khác tên trường sort BE, map trước khi gọi service.
- BE cần áp dụng bộ lọc → sort → phân trang; totalCount là tổng sau lọc, trước phân trang.
- BE nên có thứ tự phụ ổn định (ví dụ ID) khi nhiều dòng cùng giá trị sort.
- STT liên tục giữa các trang: pagination.pageIndex * pagination.pageSize + row.index + 1.
  Dùng columns được tạo trong trang cha nếu cell STT cần đọc pagination.
- Filter cũng phải có trong queryKey; khi đổi filter nhớ setPagination(p => ({ ...p, pageIndex: 0 })).

Tham khảo [TanStack v8 pagination](https://tanstack.com/table/v8/docs/guide/pagination)
và [manual sorting](https://tanstack.com/table/v8/docs/guide/sorting).
