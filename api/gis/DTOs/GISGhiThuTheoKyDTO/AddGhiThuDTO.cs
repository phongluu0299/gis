using FluentValidation;
namespace gis.DTOs.GISGhiThuTheoKyDTO
{
    public class AddGhiThuDTO
    {
        public decimal ChiSoNuocID { get; set; }
        public string? MaDB { get; set; }

        public string? HoTenKH { get; set; }

        public decimal? ChiSoCu { get; set; }

        public decimal? ChiSoMoi { get; set; }

        public decimal? ThanhTien { get; set; }

        public int? LuongTieuThu { get; set; }

        public bool? TrangThaiTT { get; set; }

        public string? MaNV { get; set; }

        public string? TenNV { get; set; }

        public double? LocationX { get; set; }

        public double? LocationY { get; set; }

        public DateTime? NgayGhi { get; set; }
        public int GhiChuID { get; set; }
    }
    public class UpdateGhiThuDTO
    {
        public string? MaDB { get; set; }

        public string? HoTenKH { get; set; }

        public decimal? ChiSoCu { get; set; }

        public decimal? ChiSoMoi { get; set; }

        public decimal? ThanhTien { get; set; }

        public int? LuongTieuThu { get; set; }

        public bool? TrangThaiTT { get; set; }

        public string? MaNV { get; set; }

        public string? TenNV { get; set; }

        public double? LocationX { get; set; }

        public double? LocationY { get; set; }

        public DateTime? NgayGhi { get; set; }
        public int GhiChuID { get; set; }
    }

    public class AddGhiThuValidator : AbstractValidator<AddGhiThuDTO>
    {
        public AddGhiThuValidator()
        {
            RuleFor(x => x.LocationY)
                .InclusiveBetween(-90.0, 90.0)
                .WithMessage("Giá trị Tọa độ Y (Vĩ độ) không hợp lệ,giá trị hợp lệ nằm trong khoản (-90 -> 90)");

            RuleFor(x => x.LocationX)
                .InclusiveBetween(-180.0, 180.0)
                .WithMessage("Giá trị Tọa độ X (Kinh độ) không hợp lệ, giá trị hợp lệ nằm trong khoản (-180 -> 180)");

            RuleFor(x => x.ChiSoCu)
                .PrecisionScale(18, 0, true)
               .WithMessage("ChiSoCu không hợp lệ");

            RuleFor(x => x.ChiSoMoi)
               .PrecisionScale(18, 0, true)
               .WithMessage("ChiSoMoi không hợp lệ");

            RuleFor(x => x.ThanhTien)
                .PrecisionScale(18, 4, true)
                .When(x => x.ThanhTien.HasValue)
                .WithMessage("ThanhTien không hợp lệ");

            RuleFor(x => x.MaNV)
                .MaximumLength(50)
                .WithMessage("MaNV vượt quá độ dài ký tự (50)");

            RuleFor(x => x.TenNV)
                .MaximumLength(100)
                .WithMessage("TenNV vượt quá độ dài ký tự (100)");

        }
    }

    public class UpdateGhiThuValidator : AbstractValidator<UpdateGhiThuDTO>
    {
        public UpdateGhiThuValidator()
        {
            RuleFor(x => x.LocationY)
                .InclusiveBetween(-90.0, 90.0)
                .WithMessage("Giá trị Tọa độ Y (Vĩ độ) không hợp lệ,giá trị hợp lệ nằm trong khoản (-90 -> 90)");

            RuleFor(x => x.LocationX)
                .InclusiveBetween(-180.0, 180.0)
                .WithMessage("Giá trị Tọa độ X (Kinh độ) không hợp lệ, giá trị hợp lệ nằm trong khoản (-180 -> 180)");

            RuleFor(x => x.ChiSoCu)
                .PrecisionScale(18, 0, true)
               .WithMessage("ChiSoCu không hợp lệ");

            RuleFor(x => x.ChiSoMoi)
               .PrecisionScale(18, 0, true)
               .WithMessage("ChiSoMoi không hợp lệ");

            RuleFor(x => x.ThanhTien)
                .PrecisionScale(18, 4, true)
                .When(x => x.ThanhTien.HasValue)
                .WithMessage("ThanhTien không hợp lệ");

            RuleFor(x => x.MaNV)
                .MaximumLength(50)
                .WithMessage("MaNV vượt quá độ dài ký tự (50)");

            RuleFor(x => x.TenNV)
                .MaximumLength(100)
                .WithMessage("TenNV vượt quá độ dài ký tự (100)");

        }
    }
    public class AddGhiThuCollectionValidator : AbstractValidator<List<AddGhiThuDTO>>
    {
        public AddGhiThuCollectionValidator(AddGhiThuValidator validations)
        {
            RuleForEach(x => x).SetValidator(validations);
        }
    }
}