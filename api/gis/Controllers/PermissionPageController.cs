
using gis.DTOs.PermissionPageDTO;
using gis.Helpers;
using gis.Models;
using gis.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace gis.Controllers
{
    [ApiController]
    [Route("permission-page")]
    [Authorize(Roles = "PermissionPage")]
    public class PermissionPageController : Controller
    {
        private readonly PermissionPageService permissionPageService;
        public PermissionPageController(PermissionPageService permissionPageService)
        {
            this.permissionPageService = permissionPageService;
        }

        [HttpPost("check")]
        public async Task<IActionResult> Check([FromBody] CheckOldPermissionPageAssignmentDTO request)
        {
            try
            {
                return Ok(
                    new Result<IEnumerable<int>>()
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "",
                        Data = await permissionPageService.GetByPermissionIdAsync(request.PermissionIDs)
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<string>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex.Message
                });
            }
        }

        [HttpPut]
        public async Task<IActionResult> Update([FromBody] PermissionPageAssignmentDTO request)
        {
            try
            {
       
                await permissionPageService.UpdateAsync(request);
                return Ok(
                    new Result<string?>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Cập nhật phân quyền trang thành công",
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new Result<string>
                {
                    Code = StatusCodes.Status500InternalServerError,
                    Message = "Lỗi hệ thống",
                    Data = ex.Message
                });
            }
        }
    }
}
