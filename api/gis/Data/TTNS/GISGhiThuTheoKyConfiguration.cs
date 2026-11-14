using gis.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;


namespace gis.Data.TTNS
{
    public class GISGhiThuTheoKyConfiguration : IEntityTypeConfiguration<GISGhiThuTheoKy>
    {
        public void Configure(EntityTypeBuilder<GISGhiThuTheoKy> builder)
        {
            builder.ToTable("GISGhiThuTheoKy");

            builder.HasKey(x => x.ChiSoNuocID);
        }
    }
}
