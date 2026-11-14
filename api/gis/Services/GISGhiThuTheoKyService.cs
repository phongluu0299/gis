using gis.DTOs.GISGhiThuTheoKyDTO;
using gis.Models;
using NetTopologySuite.Geometries;

namespace gis.Services
{
    public class GISGhiThuTheoKyService
    {
        private readonly UnitOfWork _unitOfWork;

        public GISGhiThuTheoKyService(UnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<GISGhiThuTheoKy?> GetByIdAsync(decimal id)
        {
            return await _unitOfWork.GISGhiThuTheoKyRepository.GetByIdAsync(id);
        }
        public async Task<GhiThuTheoKyByBoundDTOWithInfo> GetInfoByIdAsync(decimal id)
        {
            return await _unitOfWork.GISGhiThuTheoKyRepository.GetInfoByIdAsync(id);
        }
		public async Task<decimal> AddAsync(AddGhiThuDTO entity)
		{
			GISGhiThuTheoKy gISGhiThuTheoKy = new GISGhiThuTheoKy(entity);
			await _unitOfWork.GISGhiThuTheoKyRepository.AddAsync(gISGhiThuTheoKy);
			await _unitOfWork.SaveChangesTTNSAsync();
			return gISGhiThuTheoKy.ChiSoNuocID;
		}
		public async Task<int> AddRangeAsync(IEnumerable<AddGhiThuDTO> entities)
		{
			var data = entities.Select(a => new GISGhiThuTheoKy(a));
			await _unitOfWork.GISGhiThuTheoKyRepository.AddRangeAsync(data);
			return await _unitOfWork.SaveChangesTTNSAsync();
		}

		public async Task<IEnumerable<GISGhiThuTheoKy>> GetAllAsync()
        {
            return await _unitOfWork.GISGhiThuTheoKyRepository.GetAllAsync();
        }  
        public async Task<IEnumerable<GhiThuTheoKyByBoundDTO>> GetByBound(ParamGTTKByBoundDTO request)
        {
            Dictionary<string, string> param = new Dictionary<string, string>
            {
                { "North", request.north.ToString() },
                { "South", request.south.ToString() },
                { "East", request.east.ToString() },
                { "West", request.west.ToString() },
                { "Month", request.month.ToString() },
                { "Year", request.year.ToString() }
            };
            return await _unitOfWork.GISGhiThuTheoKyRepository.GetByBound(param);
        }

		public async Task<int> Remove(GISGhiThuTheoKy entity)
		{
			_unitOfWork.GISGhiThuTheoKyRepository.Remove(entity);
			return await _unitOfWork.SaveChangesTTNSAsync();
		}


		public async Task<decimal?> UpdateAsync(UpdateGhiThuDTO entity, decimal id)
		{

			var old = await GetByIdAsync(id);
			if (old == null)
			{
				return null;
			}
			old.ChiSoCu = entity.ChiSoCu;
			old.LocationX = entity.LocationX;
			old.LocationY = entity.LocationY;
			old.Location = entity.LocationX.HasValue && entity.LocationY.HasValue ? new Point(entity.LocationX.Value, entity.LocationY.Value) { SRID = 4326 } : null;
			old.ChiSoMoi = entity.ChiSoMoi;
			old.MaDB = entity.MaDB;
			old.MaNV = entity.MaNV;
			old.NgayGhi = entity.NgayGhi;
			old.HoTenKH = entity.HoTenKH;
			old.LuongTieuThu = entity.LuongTieuThu;
			old.ThanhTien = entity.ThanhTien;
			old.TrangThaiTT = entity.TrangThaiTT;
			old.GhiChuID = entity.GhiChuID;

            _unitOfWork.GISGhiThuTheoKyRepository.Update(old);
			await _unitOfWork.SaveChangesTTNSAsync();
			return old.ChiSoNuocID;
		}

		public async Task<(List<decimal>, List<decimal>)> UpdateRangeAsync(List<AddGhiThuDTO> entity) // return (count of IdNotFounds, count of IdUpdated)
		{
			List<decimal> IdNotFounds = new List<decimal>();
			List<decimal> IdUpdateds = new List<decimal>();

			List<decimal> Ids = entity.Select(x => x.ChiSoNuocID).ToList();
			var olds = await _unitOfWork.GISGhiThuTheoKyRepository.GetByIdsAsync(Ids);
			if (olds == null || olds.Count() == 0)
			{
				return (Ids, IdUpdateds);
			}
			List<GISGhiThuTheoKy> gISGhiThuTheoKys = new List<GISGhiThuTheoKy>();
			foreach (var item in entity)
			{
				var old = olds.FirstOrDefault(x => x.ChiSoNuocID == item.ChiSoNuocID);
				if (old != null)
				{
					old.LocationX = item.LocationX;
					old.LocationY = item.LocationY;
					old.Location = item.LocationX.HasValue && item.LocationY.HasValue ? new Point(item.LocationX.Value, item.LocationY.Value) { SRID = 4326 } : null;
					old.ChiSoCu = item.ChiSoCu;
					old.ChiSoMoi = item.ChiSoMoi;
					old.MaDB = item.MaDB;
					old.MaNV = item.MaNV;
					old.NgayGhi = item.NgayGhi;
					old.HoTenKH = item.HoTenKH;
					old.LuongTieuThu = item.LuongTieuThu;
					old.ThanhTien = item.ThanhTien;
					old.TrangThaiTT = item.TrangThaiTT;
					old.GhiChuID = item.GhiChuID;

                    IdUpdateds.Add(old.ChiSoNuocID);
					gISGhiThuTheoKys.Add(old);
				}
				else
				{
					IdNotFounds.Add(item.ChiSoNuocID);
				}
			}
			_unitOfWork.GISGhiThuTheoKyRepository.UpdateRange(gISGhiThuTheoKys);
			await _unitOfWork.SaveChangesTTNSAsync();

			return (IdNotFounds, IdUpdateds);
		}
	}
}
