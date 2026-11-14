using gis.Data;
using gis.Data.TTNS;
using gis.Repositories;
using Microsoft.EntityFrameworkCore.Storage;

public class UnitOfWork
{
    private readonly AppDbContext _context;
    private readonly TTNSDbContext _tTNSDbContext;
    public AuthRepository AuthRepository { get; }
    public RanhGioiRepository RanhGioiRepository { get; }
    public UserRepository UserRepository { get; }
    public LegendRepository LegendRepository { get; }
    public PipelineRepository PipelineRepository { get; }
    public WaterSupplyStationRepository WaterSupplyStationRepository { get; }
    public GISGhiThuTheoKyRepository GISGhiThuTheoKyRepository { get; }
    public PermissionRepository PermissionRepository { get; }
    public PageRepository PageRepository { get; }
    public PermissionPageRepository PermissionPageRepository { get; }
    public PermissionUserRepository PermissionUserRepository { get; }

    public GISDongHoKhachHangRepository GISDongHoKhachHangRepository { get; }
    public UnitOfWork(
        AppDbContext context,
        TTNSDbContext tTNSDbContext,
        AuthRepository authRepository,
        UserRepository userRepository,
        RanhGioiRepository ranhGioiRepository,
        LegendRepository legendRepository,
        PipelineRepository pipelineRepository,
        WaterSupplyStationRepository waterSupplyStationRepository,
        GISGhiThuTheoKyRepository ghiThuTheoKyRepository,
        PermissionRepository permissionRepository,
        PageRepository pageRepository,
        PermissionPageRepository permissionPageRepository,
        PermissionUserRepository permissionUserRepository,
        GISDongHoKhachHangRepository gISDongHoKhachHangRepository
        )
    {
        _context = context;
        _tTNSDbContext = tTNSDbContext;
        AuthRepository = authRepository;
        UserRepository = userRepository;
        RanhGioiRepository = ranhGioiRepository;
        LegendRepository = legendRepository;
        PipelineRepository = pipelineRepository;
        WaterSupplyStationRepository = waterSupplyStationRepository;
        GISGhiThuTheoKyRepository = ghiThuTheoKyRepository;
        PermissionRepository = permissionRepository;
        PageRepository = pageRepository;
        PermissionPageRepository = permissionPageRepository;
        PermissionUserRepository = permissionUserRepository;
        GISDongHoKhachHangRepository = gISDongHoKhachHangRepository;
    }

    public Task<int> SaveChangesAsync()
    {
        return _context.SaveChangesAsync();
    }
    public Task<int> SaveChangesTTNSAsync()
    {
        return _tTNSDbContext.SaveChangesAsync();
    }
   
    public void Dispose()
    {
        _context.Dispose();
    }
    public void DisposeTTNS()
    {
        _tTNSDbContext.Dispose();
    }
    public async Task<IDbContextTransaction> BeginTransactionAsync()
    {
        return await _context.Database.BeginTransactionAsync();
    }
    public async Task<IDbContextTransaction> BeginTransactionTTNSAsync()
    {
        return await _tTNSDbContext.Database.BeginTransactionAsync();
    }
}