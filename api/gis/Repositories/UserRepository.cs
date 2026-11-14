using gis.Data;
using gis.DTOs;
using gis.DTOs.GISGhiThuTheoKyDTO;
using gis.DTOs.UserDTO;
using gis.Helpers;
using gis.Models;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System.Data;

namespace gis.Repositories
{
    public class UserRepository : Repository<User>
    {
        private readonly AppDbContext _context;
        public UserRepository(AppDbContext context) : base(context) 
        {
            _context = context;
        }

        public async Task<User?> GetUserByIdAsync(int id)
        {
            return await _context.Users.FirstOrDefaultAsync(c => c.UserID == id);
        }
        public async Task<User?> GetUserByUsernameAsync(string username)
        {
            return await _context.Users.FirstOrDefaultAsync(c => c.UserName == username);
        }

        public async Task<IEnumerable<UserDTO>> GetListAsync(Dictionary<string, string> param)
        {
            var p = new List<SqlParameter>();
            foreach (var item in param)
            {
                p.Add(new SqlParameter("@" + item.Key, item.Value));
            }
            return await _context.SqlQueryAsync<UserDTO>("EXEC GetUsers " + string.Join(", ", param.Select(x => "@" + x.Key).ToArray()), p.ToArray());
        }
        
        public async Task<IEnumerable<RolesDTO>> GetListRole(int UserID)
        {
            var p = new List<SqlParameter>();
            p.Add(new SqlParameter("@" + "UserID", UserID));
            return await _context.SqlQueryAsync<RolesDTO>("EXEC GetListRole " + "@UserID", p.ToArray());
        }
        public async Task<bool> ExistsUsernameAsync(int id, string username)
        {
            return await _context.Users.AnyAsync(c => c.UserID != id && c.UserName == username);
        }
    }
}
