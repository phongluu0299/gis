using FluentValidation;
using gis.DTOs.GISDongHoKhachHangDTO;


namespace gis.DTOs.GISDongHoKhachHangDTO
{
    public class GISDongHoKHAdd
    {
        public decimal MaKH { get; set; }
        public string? MaDB { get; set; }
        public string? TenKH { get; set; }
        public string? DiaChi { get; set; }
        public string? MaLT { get; set; }
        public string TrangThaiDongHo { get; set; } = string.Empty;
        public double? LocationY { get; set; }
        public double? LocationX { get; set; }
        public DateTime? ThoiHanSuDung { get; set; }
        public DateTime? NSX { get; set; }
        public string? NguoiCapNhat { get; set; }
        public DateTime? NgayCapNhat { get; set; }
        public long? LoaiDongHoID { get; set; }
        public long? HinhThucThuID { get; set; }
        public string? DoiTuongID { get; set; }
        public int? trangthai { get; set; }
    }

    public class GISDongHoKHUpdate
    {
        public string? MaDB { get; set; }
        public string? TenKH { get; set; }
        public string? DiaChi { get; set; }
        public string? MaLT { get; set; }
        public string TrangThaiDongHo { get; set; } = string.Empty;
        public double? LocationY { get; set; }
        public double? LocationX { get; set; }
        public DateTime? ThoiHanSuDung { get; set; }
        public DateTime? NSX { get; set; }
        public string? NguoiCapNhat { get; set; }
        public DateTime? NgayCapNhat { get; set; }
        public long? LoaiDongHoID { get; set; }
        public long? HinhThucThuID { get; set; }
        public string? DoiTuongID { get; set; }
        public int? trangthai { get; set; }
    }

    public class GISDongHoKHAddValidator : AbstractValidator<GISDongHoKHAdd>
    {
        public GISDongHoKHAddValidator()
        {
            RuleFor(x => x.MaDB)
                .MaximumLength(50)
                .WithMessage("MaDB vượt quá độ dài ký tự (50)");

            RuleFor(x => x.TenKH)
                .MaximumLength(500)
                .WithMessage("TenKH vượt quá độ dài ký tự (500)");

            RuleFor(x => x.DiaChi)
                .MaximumLength(500)
                .WithMessage("DiaChi vượt quá độ dài ký tự (500)");

            RuleFor(x => x.MaLT)
                .MaximumLength(10)
                .WithMessage("MaLT vượt quá độ dài ký tự (10)");

            RuleFor(x => x.TrangThaiDongHo)
                .MaximumLength(50)
                .WithMessage("TrangThaiDongHo vượt quá độ dài ký tự (50)");

            RuleFor(x => x.LocationX) //Long
                .InclusiveBetween(-180.0, 180.0)
                .WithMessage("Giá trị Tọa độ X (Kinh độ) không hợp lệ, giá trị hợp lệ nằm trong khoản (-180 -> 180)");

            RuleFor(x => x.LocationY) //Lat
                .InclusiveBetween(-90.0, 90.0)
                .WithMessage("Giá trị Tọa độ Y (Vĩ độ) không hợp lệ,giá trị hợp lệ nằm trong khoản (-90 -> 90)");


            RuleFor(x => x.NguoiCapNhat)
                .MaximumLength(100)
                .WithMessage("NguoiCapNhat vượt quá độ dài ký tự (100)");

            RuleFor(x => x.DoiTuongID)
                .MaximumLength(10)
                .WithMessage("DoiTuongID vượt quá độ dài ký tự (10)");
        }
    }

    public class GISDongHoKHAddCollectionValidator : AbstractValidator<List<GISDongHoKHAdd>>
    {
        public GISDongHoKHAddCollectionValidator(GISDongHoKHAddValidator validations)
        {
            RuleForEach(x => x).SetValidator(validations);
        }
    }
 
    
    public class GISDongHoKHUpdateValidator : AbstractValidator<GISDongHoKHUpdate>
    {
        public GISDongHoKHUpdateValidator()
        {
            RuleFor(x => x.MaDB)
                .MaximumLength(50)
                .WithMessage("MaDB vượt quá độ dài ký tự (50)");

            RuleFor(x => x.TenKH)
                .MaximumLength(500)
                .WithMessage("TenKH vượt quá độ dài ký tự (500)");

            RuleFor(x => x.DiaChi)
                .MaximumLength(500)
                .WithMessage("DiaChi vượt quá độ dài ký tự (500)");

            RuleFor(x => x.MaLT)
                .MaximumLength(10)
                .WithMessage("MaLT vượt quá độ dài ký tự (10)");

            RuleFor(x => x.TrangThaiDongHo)
                .MaximumLength(50)
                .WithMessage("TrangThaiDongHo vượt quá độ dài ký tự (50)");

            RuleFor(x => x.LocationX) //Long
                .InclusiveBetween(-180.0, 180.0)
                .WithMessage("Giá trị Tọa độ X (Kinh độ) không hợp lệ, giá trị hợp lệ nằm trong khoản (-180 -> 180)");

            RuleFor(x => x.LocationY) //Lat
                .InclusiveBetween(-90.0, 90.0)
                .WithMessage("Giá trị Tọa độ Y (Vĩ độ) không hợp lệ,giá trị hợp lệ nằm trong khoản (-90 -> 90)");


            RuleFor(x => x.NguoiCapNhat)
                .MaximumLength(100)
                .WithMessage("NguoiCapNhat vượt quá độ dài ký tự (100)");

            RuleFor(x => x.DoiTuongID)
                .MaximumLength(10)
                .WithMessage("DoiTuongID vượt quá độ dài ký tự (10)");
        }
    }

    public class GISDongHoKHUpdateCollectionValidator : AbstractValidator<List<GISDongHoKHUpdate>>
    {
        public GISDongHoKHUpdateCollectionValidator(GISDongHoKHUpdateValidator validations)
        {
            RuleForEach(x => x).SetValidator(validations);

        }
    }
}
