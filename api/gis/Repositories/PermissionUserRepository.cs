using gis.Data;
using gis.DTOs.PermissionDTO;
using gis.Models;
using Microsoft.EntityFrameworkCore;


namespace gis.Repositories
{
    public class PermissionUserRepository : Repository<PermissionUser>
    {
        private readonly AppDbContext _context;
        public PermissionUserRepository(AppDbContext context) : base(context)
        {
            _context = context;
        }

        public async Task<IEnumerable<PermissionUser>> GetByUserIdAsync(List<int> UserIDs)
        {
            return await _context.PermissionUsers.Where(c => UserIDs.Contains(c.UserID)).ToListAsync();
        }

    }
}
