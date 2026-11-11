using gis.Data;
using gis.DTOs.PermissionDTO;
using gis.Models;
using Microsoft.EntityFrameworkCore;


namespace gis.Repositories
{
    public class PermissionPageRepository : Repository<PermissionPage>
    {
        private readonly AppDbContext _context;
        public PermissionPageRepository(AppDbContext context) : base(context)
        {
            _context = context;
        }

        public async Task<IEnumerable<PermissionPage>> GetByPermissionIdAsync(List<int> PermissionIDs)
        {
            return await _context.PermissionPages.Where(c => PermissionIDs.Contains(c.PermissionID)).ToListAsync();
        }

    }
}
