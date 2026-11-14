using gis.Models;
using Microsoft.EntityFrameworkCore;


namespace gis.Data.TTNS
{
    public class TTNSDbContext : DbContext
    {

        public TTNSDbContext(DbContextOptions<TTNSDbContext> options)
            : base(options)
        {
        }
        public DbSet<GISDongHoKhachHang> GISDongHoKhachHangs { get; set; }
        public DbSet<GISGhiThuTheoKy> GhiThuTheoKys { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new GISDongHoKhachHangConfiguration());
            modelBuilder.ApplyConfiguration(new GISGhiThuTheoKyConfiguration());
        }
    }
}
