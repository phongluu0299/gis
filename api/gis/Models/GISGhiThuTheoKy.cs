using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using gis.DTOs.GISGhiThuTheoKyDTO;
using NetTopologySuite.Geometries;

namespace gis.Models 
{
    public class GISGhiThuTheoKy
    {
        public GISGhiThuTheoKy() { }
        public GISGhiThuTheoKy(AddGhiThuDTO req) 
        {
            MaDB = req.MaDB;
            HoTenKH = req.HoTenKH;  
            ChiSoCu = req.ChiSoCu;
            ChiSoMoi = req.ChiSoMoi;
            ThanhTien = req.ThanhTien;
            LuongTieuThu = req.LuongTieuThu;
            TrangThaiTT = req.TrangThaiTT;
            MaNV = req.MaNV;
            TenNV = req.TenNV;
            LocationX = req.LocationX;
            LocationY = req.LocationY;
            NgayGhi = req.NgayGhi;
            Location = (req.LocationY >= -180 &&
                req.LocationY <= 180 &&
                req.LocationX >= -90 &&
                req.LocationX <= 90) ? new Point((double)req.LocationY, (double)req.LocationX) { SRID = 4326 } : null;
            GhiChuID = req.GhiChuID;
        }
        [Key]
        public decimal ChiSoNuocID { get; set; }

		public int GhiChuID { get; set; }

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

        public Point? Location { get; set; }

        public DateTime? NgayGhi { get; set; }
    }
}
