# Phân quyền trang

Route FE: `/permission-page`. Không có CRUD Page, không sửa backend.

## API contract đề xuất (JSON camelCase)

Sử dụng axiosClient với base URL, xác thực và cấu trúc Result hiện có.

- `GET /permission`: API có sẵn, lấy `permissionID`, `permissionName`.
- `GET /page`: `{ code: 200, message: "", data: [{ pageID: 1, parent: null, display: "Quản trị" }] }`. FE chỉ dùng ba trường này. Parent trỏ đến PageID; parent null/không có trong danh sách được hiển thị ở gốc. PageID phải duy nhất, cây không được có vòng lặp.
- `POST /permission-page/check`: body `{ permissionIDs: [1, 2] }`; response `{ code: 200, message: "", data: [10, 11, 12] }`. Data là hợp PageID đã gán cho các permission, bao gồm cả page cha nếu có quan hệ trực tiếp.
- `PUT /permission-page`: body `{ permissionIDs: [1, 2], pageIDs: [10, 12] }`; response `{ code: 200, message: "", data: 1 }`. Thay thế các quan hệ của mỗi permission được chọn bằng chính xác pageIDs; không sửa các permission khác. pageIDs rỗng nghĩa là gỡ toàn bộ quan hệ của các permission này. BE nên cập nhật nguyên tử trong transaction và kiểm tra quyền truy cập/ID.

Endpoint tập trung trong `services/permission-page.service.ts`. API page và permission-page là contract chờ BE triển khai, không có dữ liệu mock hoặc thông báo lưu thành công giả.

Hai cây dùng react-checkbox-tree, checkModel all. Cây page xử lý chọn theo nhánh: tích cha chọn mọi con; tích con bổ sung toàn bộ tổ tiên; bỏ cha bỏ cả nhánh con; bỏ con giữ cha và các nhánh khác. noCascade được giữ ở thư viện để hiển thị cha đã chọn kể cả khi chỉ một số con được chọn; quy tắc cascade được xử lý trong page-tree.ts. Dữ liệu Kiểm tra cũng bổ sung các cha còn thiếu nhưng không tự chọn các nhánh anh em.

Không bắt buộc Kiểm tra: chọn permission là có thể chọn page và cập nhật. Kiểm tra thay lựa chọn hiện tại bằng dữ liệu đã lưu. Đổi permission xóa lựa chọn page hiện tại. Vô hiệu hóa thao tác khi request chạy.
