using gis.DTOs.GISDongHoKhachHangDTO;
using NetTopologySuite.Geometries;
using System;

namespace gis.Models
{
    public class GISDongHoKhachHang
    {
        public GISDongHoKhachHang() { }

        public GISDongHoKhachHang(GISDongHoKHAdd add)
        {
            MaKH = add.MaKH;
            MaDB = add.MaDB;
            TenKH = add.TenKH;
            DiaChi = add.DiaChi;
            MaLT = add.MaLT;
            TrangThaiDongHo = add.TrangThaiDongHo;
            LocationX = add.LocationX;
            LocationY = add.LocationY;
            ThoiHanSuDung = add.ThoiHanSuDung;
            NSX = add.NSX;
            NguoiCapNhat = add.NguoiCapNhat;
            NgayCapNhat = add.NgayCapNhat;
            LoaiDongHoID = add.LoaiDongHoID;
            HinhThucThuID = add.HinhThucThuID;
            DoiTuongID = add.DoiTuongID;
            trangthai = add.trangthai;
            Location = LocationX.HasValue && LocationY.HasValue ? new Point(LocationX.Value, LocationY.Value){ SRID = 4326 } : null;
        }
        public decimal MaKH { get; set; }
        public string? MaDB { get; set; }
        public string? TenKH { get; set; }
        public string? DiaChi { get; set; }
        public string? MaLT { get; set; }
        public string TrangThaiDongHo { get; set; } = string.Empty;
        public double? LocationY { get; set; }
        public double? LocationX { get; set; }
        public Geometry? Location { get; set; }
        public DateTime? ThoiHanSuDung { get; set; }
        public DateTime? NSX { get; set; }
        public string? NguoiCapNhat { get; set; }
        public DateTime? NgayCapNhat { get; set; }
        public long? LoaiDongHoID { get; set; }
        public long? HinhThucThuID { get; set; }
        public string? DoiTuongID { get; set; }
        public int? trangthai { get; set; }

    }
}
