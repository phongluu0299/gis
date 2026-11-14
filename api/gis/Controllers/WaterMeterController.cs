using gis.DTOs.GISDongHoKhachHangDTO;
using gis.DTOs.GISDongHoKhachHangDTO;
using gis.DTOs.PermissionDTO;
using gis.Helpers;
using gis.Models;
using gis.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace gis.Controllers
{
    [ApiController]
    [Route("water-meter")]
    public class WaterMeterController : ControllerBase
    {
        private readonly GISDongHoKhachHangService gisDongHoKhachHangService;

        public WaterMeterController(GISDongHoKhachHangService gisDongHoKhachHangService)
        {
            this.gisDongHoKhachHangService = gisDongHoKhachHangService;
        }

        [Authorize(Roles = "Map")]
        [HttpGet("by-bound")]
        public async Task<IActionResult> GetByBound([FromQuery] ParamDHKHByBoundDTO request)
        {
            var data = await gisDongHoKhachHangService.GetByBound(request);
            return Ok(
                new Result<IEnumerable<DongHoKHByBoundDTO>>()
                {
                    Code = StatusCodes.Status200OK,
                    Message = "",
                    Data = data
                }
            );
        }
        [Authorize(Roles = "Map")]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetInfo(long id)
        {
            var data = await gisDongHoKhachHangService.GetByIdAsync(id);
            return Ok(
                new Result<GISDongHoKhachHang?>()
                {
                    Code = StatusCodes.Status200OK,
                    Message = "",
                    Data = data
                }
            );
        }
        /// <summary>
        ///  Cập nhật dữ liệu đồng hồ khách hàng
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        [Authorize(Roles = "DataMap")]
        [HttpPost()]
        public async Task<IActionResult> Create([FromBody] GISDongHoKHAdd entity)
        {
            try
            {
                var id = await gisDongHoKhachHangService.AddAsync(entity);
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
        public async Task<IActionResult> CreateRange([FromBody] List<GISDongHoKHAdd> entity)
        {
            try
            {
                var affectRows = await gisDongHoKhachHangService.AddRangeAsync(entity);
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
        public async Task<IActionResult> Update([FromBody] GISDongHoKHUpdate entity, decimal id)
        {
            try
            {
                var oldId = await gisDongHoKhachHangService.UpdateAsync(entity,id);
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
        public async Task<IActionResult> UpdateRange([FromBody] List<GISDongHoKHAdd> entities)
        {
            try
            {
                var data = await gisDongHoKhachHangService.UpdateRangeAsync(entities);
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
                var old = await gisDongHoKhachHangService.GetByIdAsync(id);
                if (old == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = $"Không tìm thấy đồng hồ khách hàng dựa theo mã khách hàng \"{id}\" "

                    });
                }
                int affectRow = await gisDongHoKhachHangService.Remove(old);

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
