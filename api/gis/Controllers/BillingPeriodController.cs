using gis.DTOs.GISDongHoKhachHangDTO;
using gis.DTOs.GISGhiThuTheoKyDTO;
using gis.Helpers;
using gis.Models;
using gis.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace gis.Controllers
{
    [ApiController]
    [Route("billing-period")]
    public class BillingPeriodController : ControllerBase
    {
        private readonly GISGhiThuTheoKyService ghiThuTheoKyService;
        public BillingPeriodController(GISGhiThuTheoKyService ghiThuTheoKyService)
        {
            this.ghiThuTheoKyService = ghiThuTheoKyService;
        }
        [Authorize(Roles = "Map")]
        [HttpGet("by-bound")]
        public async Task<IActionResult> GetByBound([FromQuery] ParamGTTKByBoundDTO request)
        {
            var data = await ghiThuTheoKyService.GetByBound(request);
            return Ok(
                new Result<IEnumerable<GhiThuTheoKyByBoundDTO>>() 
                { 
                    Code = StatusCodes.Status200OK, 
                    Message = "", 
                    Data = data
                }
                );
        }
        [Authorize(Roles = "Map")]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetInfo(decimal id )
        {
            var data = await ghiThuTheoKyService.GetInfoByIdAsync(id);
            return Ok(
                new Result<GhiThuTheoKyByBoundDTOWithInfo>() 
                { 
                    Code = StatusCodes.Status200OK, 
                    Message = "", 
                    Data = data
                }
            );
        }

        [Authorize(Roles = "DataMap")]
        [HttpPost()]
        public async Task<IActionResult> Create([FromBody] AddGhiThuDTO entity)
        {
            try
            {
                var id = await ghiThuTheoKyService.AddAsync(entity);
                return Ok(
                    new Result<decimal>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Thêm đồng hồ khách hàng thành công",
                        Data = id
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<Exception>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex
                });
            }
        }
        [Authorize(Roles = "DataMap")]
        [HttpPost("bulk")]
        public async Task<IActionResult> CreateRange([FromBody] List<AddGhiThuDTO> entity)
        {
            try
            {
                var affectRows = await ghiThuTheoKyService.AddRangeAsync(entity);
                return Ok(
                    new Result<int>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Thêm danh sách đồng hồ khách hàng thành công",
                        Data = affectRows
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<Exception>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex
                });
            }
        }
        [Authorize(Roles = "DataMap")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update([FromBody] UpdateGhiThuDTO entity, decimal id)
        {
            try
            {
                var oldId = await ghiThuTheoKyService.UpdateAsync(entity, id);
                if (oldId == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = $"Không tìm thấy đồng hồ khách hàng dựa theo mã khách hàng \"{id}\" "
                    });
                }
                return Ok(
                    new Result<decimal?>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Cập nhật đồng hồ khách hàng thành công",
                        Data = oldId
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<Exception>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex
                });
            }
        }

        [Authorize(Roles = "DataMap")]
        [HttpPut("bulk")]
        public async Task<IActionResult> UpdateRange([FromBody] List<AddGhiThuDTO> entities)
        {
            try
            {
                var data = await ghiThuTheoKyService.UpdateRangeAsync(entities);
                return Ok(
                    new Result<object>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Cập nhật danh sách đồng hồ khách hàng thành công",
                        Data = new
                        {
                            IdsNotFound = data.Item1,
                            IdsUpdated = data.Item2
                        }
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<Exception>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex
                });
            }
        }

        [Authorize(Roles = "DataMap")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(decimal id)
        {
            try
            {
                var old = await ghiThuTheoKyService.GetByIdAsync(id);
                if (old == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = $"Không tìm thấy đồng hồ khách hàng dựa theo mã khách hàng \"{id}\" "

                    });
                }
                int affectRow = await ghiThuTheoKyService.Remove(old);

                return Ok(new Result<string>
                {
                    Code = StatusCodes.Status200OK,
                    Message = "Xóa đồng hồ khách hàng" + ((affectRow == 0) ? "thất bại" : " thành công"),
                });
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<Exception>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex
                });
            }
        }
    }
}
