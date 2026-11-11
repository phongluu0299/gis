using gis.DTOs.PageDTO;
using gis.Helpers;
using gis.Models;
using gis.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace gis.Controllers
{
    [ApiController]
    [Route("[controller]")]
    [Authorize]
    public class PageController : Controller
    {
        private readonly PageService pageService;
        public PageController(PageService pageService)
        {
            this.pageService = pageService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var data = await pageService.GetListAsync();
                return Ok(
                    new Result<IEnumerable<ListPageUpdateDTO>>()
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

        [HttpGet("menuItem/{id}")]
        public async Task<IActionResult> GetMenuItem(int id)
        {
            try
            {
                var data = await pageService.GetMenuItem(id);
                return Ok(
                    new Result<IEnumerable<MenuItemDTO>>()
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
    }
}
