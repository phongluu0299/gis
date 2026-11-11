using gis.DTOs;
using gis.DTOs.PageDTO;
using gis.DTOs.PermissionDTO;
using gis.Models;
using System.Threading.Tasks;

namespace gis.Services
{
    public class PageService
    {
        private readonly UnitOfWork _unitOfWork;

        public PageService(UnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }
        public async Task<IEnumerable<Page>> GetAllAsync()
        {
            return await _unitOfWork.PageRepository.GetAllAsync();
        }
        public async Task<IEnumerable<ListPageUpdateDTO>> GetListAsync()
        {
            return await _unitOfWork.PageRepository.GetListAsync();
        }
        public async Task<IEnumerable<MenuItemDTO>> GetMenuItem(int id)
        {
            IEnumerable<Page> pages = await _unitOfWork.PageRepository.GetMenuItem(id);
            return pages.Select(p => new MenuItemDTO
            {
                 Type = p.Type,
                 Path = p.Api,
                 Label = p.Display,
                 Icon = p.Symbol
            });
        }

        public async Task<Page?> GetByIdAsync(int id)
        {
            return await _unitOfWork.PageRepository.GetByIdAsync(id);
        }

         


    }
}
