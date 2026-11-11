
using gis.DTOs.PermissionUserDTO;
using gis.Helpers;
using gis.Models;
using gis.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace gis.Controllers
{
    [ApiController]
    [Route("permission-user")]
    [Authorize(Roles = "PermissionUser")]
    public class PermissionUserController : Controller
    {
        private readonly PermissionUserService permissionUserService;
        public PermissionUserController(PermissionUserService permissionUserService)
        {
            this.permissionUserService = permissionUserService;
        }

        [HttpPost("check")]
        public async Task<IActionResult> Check([FromBody] CheckOldPermissionUserAssignmentDTO request)
        {
            try
            {
                return Ok(
                    new Result<IEnumerable<int>>()
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "",
                        Data = await permissionUserService.GetByUserIdAsync(request.UserIDs)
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
        public async Task<IActionResult> Update([FromBody] PermissionUserAssignmentDTO request)
        {
            try
            {
       
                await permissionUserService.UpdateAsync(request);
                return Ok(
                    new Result<string?>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Cập nhật phân quyền người dùng thành công",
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
