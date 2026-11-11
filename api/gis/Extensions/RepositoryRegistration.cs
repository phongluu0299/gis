using gis.Helpers;
using gis.Repositories;

namespace gis.Extensions
{
    public static class RepositoryRegistration
    {
        public static IServiceCollection AddRepositories(
            this IServiceCollection services)
        {
            services.AddScoped<UnitOfWork>();

            services.AddScoped<AuthRepository>();
            services.AddScoped<UserRepository>();
           
            services.AddScoped<RanhGioiRepository>();
            services.AddScoped<LegendRepository>();
            services.AddScoped<PipelineRepository>();
            services.AddScoped<WaterSupplyStationRepository>();
            services.AddScoped<DongHoKhachHangRepository>();
            services.AddScoped<GhiThuTheoKyRepository>();
            services.AddScoped<PermissionRepository>();
            services.AddScoped<PageRepository>();
            services.AddScoped<PermissionPageRepository>();
            services.AddScoped<PermissionUserRepository>();
            return services;
        }
    }
}
