# Phân quyền người dùng

Route: /permission-user. User bên trái, Permission bên phải. Cả hai dùng checkbox tree; không có cấu trúc cha/con cho các danh sách này.

- Chọn user rồi chọn quyền và cập nhật trực tiếp, không bắt buộc Kiểm tra.
- Kiểm tra tải hợp các PermissionID của user đang chọn và thay lựa chọn quyền hiện tại.
- Cập nhật thay thế quyền của từng user đang chọn; user khác giữ nguyên.
- permissionIDs rỗng hoặc null ở BE nghĩa là gỡ hết quyền của user được chọn.
- Đổi user xóa lựa chọn quyền hiện tại; khóa thao tác khi đang gửi request.

## API

GET /user và GET /permission dùng API hiện có.

POST /permission-user/check
Body: { "userIDs": [1, 2] }
Response: { "code": 200, "message": "", "data": [3, 4] }

PUT /permission-user
Body: { "userIDs": [1, 2], "permissionIDs": [3, 4] }
Response: { "code": 200, "message": "Cập nhật phân quyền người dùng thành công", "data": null }

BE theo mẫu permission-page: Controller -> Service -> Repository -> UnitOfWork. Dùng bảng/model/config PermissionUser đã có, không migration. Service xóa quan hệ theo UserIDs, thêm danh sách mới (loại trùng ID), SaveChangesAsync một lần. DTO dùng FluentValidation của dự án, yêu cầu ít nhất một UserID và ID dương.
