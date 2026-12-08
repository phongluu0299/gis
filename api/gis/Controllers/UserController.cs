using gis.DTOs.UserDTO;
using gis.Helpers;
using gis.Models;
using gis.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace gis.Controllers
{
    [ApiController]
    [Route("[controller]")]
    [Authorize(Roles = "User")]
    public class UserController : Controller
    {
        private readonly UserService userService;
        public UserController(UserService userService)
        {
            this.userService = userService;
        }

        [HttpGet("")]
        public async Task<IActionResult> GetAll([FromQuery] ParamUserDTO request)
        {
            try
            {
                var data = await userService.GetListAsync(request);
                return Ok(
                    new Result<IEnumerable<UserDTO>>()
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "",
                        Data = data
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

        [HttpGet("{id}")]
        public async Task<IActionResult> GetByID(int id)
        {
            try
            {
                var data = await userService.GetByIdAsync(id);
                if (data == null)
                {
                    return NotFound(
                        new Result<string>()
                        {
                            Code = StatusCodes.Status404NotFound,
                            Message = "Không tìm thấy người dùng",
                            Data = null
                        }
                    );
                }

                return Ok(
                    new Result<UserInfoDTO>()
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "",
                        Data = new UserInfoDTO
                        {
                            UserID = id,
                            UserName = data.UserName,
                            Active = data.Active,
                            FullName = data.FullName,
                            BirthDay = data.BirthDay,
                            Sex = data.Sex,
                            Address = data.Address,
                            Phone = data.Phone,
                            Email = data.Email,
                            EmplID = data.EmplID,
                            Avatar = data.Avatar,
                        }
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
        [HttpPost()]
        public async Task<IActionResult> Create([FromBody] AddOrUpdUserDTO addUserDTO)
        {
            try
            {

                var id = await userService.AddAsync(addUserDTO);
                return Ok(
                    new Result<int>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Thêm người dùng thành công",
                        Data = id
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
        [HttpPut("{id}")]
        public async Task<IActionResult> Update([FromBody] AddOrUpdUserDTO addUserDTO, int id)
        {
            try
            {
       
                var oldId = await userService.UpdateAsync(addUserDTO, id);
                if(oldId == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = "Không tìm thấy người dùng"

                    });
                }
                return Ok(
                    new Result<int?>
                    {
                        Code = StatusCodes.Status200OK,
                        Message = "Cập nhật người dùng thành công",
                        Data = oldId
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

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var permission = await userService.GetByIdAsync(id);
                if (permission == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = "Không tìm thấy người dùng"
                        
                    });
                }
                int affectRow = await userService.Remove(permission);
             
                return Ok(new Result<string>
                {
                    Code = StatusCodes.Status200OK,
                    Message = "Xóa người dùng" + ((affectRow == 0) ? "thất bại"  : " thành công"),
                });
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
        [HttpPatch("{id}/active")]
        public async Task<IActionResult> UpdateActive([FromBody] UserActiveDTO userActiveDTO, int id)
        {
            try
            {
                var oldId = await userService.UpdateActiveAsync(id, userActiveDTO.Active);
                if (oldId == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = "Không tìm thấy người dùng"
                        
                    });
                }
             
                return Ok(new Result<string>
                {
                    Code = StatusCodes.Status200OK,
                    Message = "Cập nhật trạng thái người dùng thành công",
                });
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
        [HttpPatch("{id}/password")]
        public async Task<IActionResult> UpdatePassword([FromBody] UserPassDTO userPassDTO, int id)
        {
            try
            {
                var oldId = await userService.UpdatePasswordAsync(id, userPassDTO.Password);
                if (oldId == null)
                {
                    return NotFound(new Result<string>
                    {
                        Code = StatusCodes.Status404NotFound,
                        Message = "Không tìm thấy người dùng"
                        
                    });
                }
             
                return Ok(new Result<string>
                {
                    Code = StatusCodes.Status200OK,
                    Message = "Cập nhật mật khẩu người dùng thành công",
                });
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
