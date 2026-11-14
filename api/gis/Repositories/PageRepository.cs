using gis.Data;
using gis.DTOs.GISDongHoKhachHangDTO;
using gis.DTOs.PageDTO;
using gis.Helpers;
using gis.Models;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;


namespace gis.Repositories
{
    public class PageRepository : Repository<Page>
    {
        private readonly AppDbContext _context;
        public PageRepository(AppDbContext context) : base(context)
        {
            _context = context;
        }
        public async Task<IEnumerable<ListPageUpdateDTO>> GetListAsync()
        {

            return await _context.Pages
              
                .Select(p => new ListPageUpdateDTO
                {
                    PageID = p.PageID,
                    Parent = p.Parent,
                    Display = p.Display
                })
                .ToListAsync();
        }
        public async Task<IEnumerable<Page>> GetMenuItem(int id)
        {
            var p = new List<SqlParameter>();
            p.Add(new SqlParameter("@" + "UserID", id));
            return await _context.SqlQueryAsync<Page>("EXEC GetMenuPage " + "@UserID", p.ToArray());
        }
    }
}
