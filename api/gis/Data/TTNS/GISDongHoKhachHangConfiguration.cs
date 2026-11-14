using gis.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;


namespace gis.Data.TTNS
{
    public class GISDongHoKhachHangConfiguration : IEntityTypeConfiguration<GISDongHoKhachHang>
    {
        public void Configure(EntityTypeBuilder<GISDongHoKhachHang> builder)
        {
            builder.ToTable("GISDongHoKhachHang");

            builder.HasKey(x => x.MaKH);
        }
    }
}
