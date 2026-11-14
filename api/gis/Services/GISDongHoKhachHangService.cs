using gis.DTOs;
using gis.DTOs.GISDongHoKhachHangDTO;
using gis.DTOs.PermissionDTO;
using gis.Models;
using NetTopologySuite.Geometries;
using System.Threading.Tasks;

namespace gis.Services
{
    public class GISDongHoKhachHangService
    {
        private readonly UnitOfWork _unitOfWork;

        public GISDongHoKhachHangService(UnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<GISDongHoKhachHang?> GetByIdAsync(decimal id)
        {
            return await _unitOfWork.GISDongHoKhachHangRepository.GetByIdAsync(id);
        }
        public async Task<decimal> AddAsync(GISDongHoKHAdd entity)
        {
            GISDongHoKhachHang gISDongHoKhachHang = new GISDongHoKhachHang(entity);
            await _unitOfWork.GISDongHoKhachHangRepository.AddAsync(gISDongHoKhachHang);
            await _unitOfWork.SaveChangesTTNSAsync();
            return gISDongHoKhachHang.MaKH;
        }
        public async Task<int> AddRangeAsync(IEnumerable<GISDongHoKHAdd> entities)
        {
            var data = entities.Select(a => new GISDongHoKhachHang(a));
            await _unitOfWork.GISDongHoKhachHangRepository.AddRangeAsync(data);
            return await _unitOfWork.SaveChangesTTNSAsync();
        }

        public async Task<IEnumerable<GISDongHoKhachHang>> GetAllAsync()
        {
            return await _unitOfWork.GISDongHoKhachHangRepository.GetAllAsync();
        }  
        public async Task<IEnumerable<DongHoKHByBoundDTO>> GetByBound(ParamDHKHByBoundDTO request)
        {
            Dictionary<string, string> param = new Dictionary<string, string>
            {
                { "North", request.north.ToString() },
                { "South", request.south.ToString() },
                { "East", request.east.ToString() },
                { "West", request.west.ToString() }
            };
            return await _unitOfWork.GISDongHoKhachHangRepository.GetByBound(param);
        }

        public async Task<int> Remove(GISDongHoKhachHang entity)
        {
            _unitOfWork.GISDongHoKhachHangRepository.Remove(entity);
           return await _unitOfWork.SaveChangesTTNSAsync();
        }

        public async Task<decimal?> UpdateAsync(GISDongHoKHUpdate entity, decimal id)
        {

            var old = await GetByIdAsync(id);
            if (old == null)
            {
                return null;
            }
            old.NSX = entity.NSX;
            old.LocationX = entity.LocationX;
            old.LocationY = entity.LocationY;
            old.Location = entity.LocationX.HasValue && entity.LocationY.HasValue ? new Point(entity.LocationX.Value, entity.LocationY.Value) { SRID = 4326 } : null;
            old.DiaChi = entity.DiaChi;
            old.MaDB = entity.MaDB;
            old.MaLT = entity.MaLT;
            old.DoiTuongID = entity.DoiTuongID;
            old.NguoiCapNhat = entity.NguoiCapNhat;
            old.ThoiHanSuDung = entity.ThoiHanSuDung;
            old.HinhThucThuID = entity.HinhThucThuID;
            old.trangthai = entity.trangthai;
            old.TenKH = entity.TenKH;
            old.TrangThaiDongHo = entity.TrangThaiDongHo;
            
            _unitOfWork.GISDongHoKhachHangRepository.Update(old);
            await _unitOfWork.SaveChangesTTNSAsync();
            return old.MaKH;
        }

        public async Task<(List<decimal>,List<decimal>)> UpdateRangeAsync(List<GISDongHoKHAdd> entity) // return (count of IdNotFounds, count of IdUpdated)
        {
            List<decimal> IdNotFounds = new List<decimal>();
            List<decimal> IdUpdateds = new List<decimal>();

            List<decimal> Ids = entity.Select(x => x.MaKH).ToList();
            var olds = await _unitOfWork.GISDongHoKhachHangRepository.GetByIdsAsync(Ids);
            if(olds == null || olds.Count() == 0)
            {
                return (Ids, IdUpdateds);
            }
            List<GISDongHoKhachHang> gISDongHoKhachHangs = new List<GISDongHoKhachHang>();
            foreach (var item in entity)
            {
                var old = olds.FirstOrDefault(x => x.MaKH == item.MaKH);
                if (old != null)
                {
                    old.NSX = item.NSX;
                    old.LocationX = item.LocationX;
                    old.LocationY = item.LocationY;
                    old.Location = item.LocationX.HasValue && item.LocationY.HasValue ? new Point(item.LocationX.Value, item.LocationY.Value) { SRID = 4326 } : null;
                    old.DiaChi = item.DiaChi;
                    old.MaDB = item.MaDB;
                    old.MaLT = item.MaLT;
                    old.DoiTuongID = item.DoiTuongID;
                    old.NguoiCapNhat = item.NguoiCapNhat;
                    old.ThoiHanSuDung = item.ThoiHanSuDung;
                    old.HinhThucThuID = item.HinhThucThuID;
                    old.trangthai = item.trangthai;
                    old.TenKH = item.TenKH;
                    old.TrangThaiDongHo = item.TrangThaiDongHo;
                    old.LoaiDongHoID = item.LoaiDongHoID;
                    old.NgayCapNhat = item.NgayCapNhat;
                    IdUpdateds.Add(old.MaKH);
                    gISDongHoKhachHangs.Add(old);
                }
                else
                {
                    IdNotFounds.Add(item.MaKH);
                }
            }
            _unitOfWork.GISDongHoKhachHangRepository.UpdateRange(gISDongHoKhachHangs);
            await _unitOfWork.SaveChangesTTNSAsync();

            return (IdNotFounds, IdUpdateds);
        }

    }
}
