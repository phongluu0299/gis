using gis.Data;
using gis.DTOs.GISDongHoKhachHangDTO;
using gis.Models;

using Microsoft.Data.SqlClient;

using gis.Helpers;
using Microsoft.EntityFrameworkCore;
using gis.Data.TTNS;
namespace gis.Repositories
{
    public class GISDongHoKhachHangRepository : Repository<GISDongHoKhachHang>
    {
        private readonly TTNSDbContext _context;
        public GISDongHoKhachHangRepository(TTNSDbContext context) : base(context)
        {
            _context = context;
        }
    
        public async Task<IEnumerable<DongHoKHByBoundDTO>> GetByBound(Dictionary<string,string> param)
        {
            var p = new List<SqlParameter>();
            foreach (var item in param)
            {
                p.Add(new SqlParameter("@" + item.Key, item.Value));
            }
            return await _context.SqlQueryAsync<DongHoKHByBoundDTO>("EXEC GetDongHoKHByBound " + string.Join(", ", param.Select(x => "@" + x.Key).ToArray()), p.ToArray());
        }
        public async Task<IEnumerable<GISDongHoKhachHang>?> GetByIdsAsync(List<decimal> ids)
        {
            return await _context.GISDongHoKhachHangs.Where(x => ids.Contains(x.MaKH)).ToListAsync();
        }
    }
}

