# Sinh feature BE

Chạy trong thư mục api/gis, cần .NET SDK 8 trở lên:

```powershell
dotnet run --project Scripts/Scaffold.csproj -- Product
```

Xem trước, không ghi file:

```powershell
dotnet run --project Scripts/Scaffold.csproj -- Product --dry-run
```

Chạy từ thư mục khác thì truyền đường dẫn project và thêm --root đường-dẫn-api-gis.

## Kết quả

- Controllers/ProductController.cs: API GET, GET by ID, POST, PUT, DELETE.
- Services/ProductService.cs: UnitOfWork, một SaveChanges cho mỗi thao tác ghi.
- Repositories/ProductRepository.cs: kế thừa Repository có sẵn.
- Data/ProductConfig.cs: IEntityTypeConfiguration.
- Models/Product.cs: ProductID và ProductName làm khung ban đầu.
- DTOs/ProductDTOs/AddOrUpdProductDTO.cs: DTO và FluentValidation.
- Bổ sung ServiceRegistration, RepositoryRegistration, UnitOfWork (property, constructor, assignment).
- Bổ sung DbSet và ApplyConfiguration trong AppDbContext.

## Custom

Chỉnh từng file Scripts/Templates/*.txt. files.json ánh xạ template với đường dẫn đầu ra; có thể thêm template/file mới vào danh sách.

Placeholder: {{Entity}} = Product, {{entity}} = product. Namespace hiện tại là gis. Tên bảng mặc định là tên đối tượng + s; chỉnh Config template khi cần quy tắc khác.

CreateFeature.cs chứa logic chèn đăng ký. Nếu đổi cấu trúc các file đăng ký của dự án thì chỉnh các mốc trong hàm Edit/ReplaceOne tương ứng.

Không ghi đè file đã tồn tại, không có --force. Tên như User đã tồn tại sẽ bị từ chối trước khi ghi bất kỳ file nào. Chạy lặp không tạo đăng ký trùng. Thiếu hoặc có nhiều mốc chèn cũng dừng trước khi ghi. --dry-run chỉ kiểm tra và in danh sách file. Template chỉ áp dụng cho feature tạo mới, không cập nhật feature cũ.

Scaffold.csproj là console riêng, không thêm package. API csproj loại Scripts/**/*.cs khỏi compile để tránh mã console và file obj của generator bị đưa vào API. Chưa tự tạo migration, cập nhật database hay cấu hình quyền truy cập; các trường và nghiệp vụ cần chỉnh sau khi sinh.
