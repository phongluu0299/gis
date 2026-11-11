using gis.DTOs;
using gis.DTOs.PermissionDTO;
using gis.DTOs.PermissionPageDTO;
using gis.Models;
using System.Threading.Tasks;

namespace gis.Services
{
    public class PermissionPageService
    {
        private readonly UnitOfWork _unitOfWork;

        public PermissionPageService(UnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }
        public async Task<IEnumerable<int>> GetByPermissionIdAsync(List<int> PermissionIDs)
        {
            var data = await _unitOfWork.PermissionPageRepository.GetByPermissionIdAsync(PermissionIDs);
            return data.Select(p => p.PageID).Distinct();
        }
        public async Task UpdateAsync(PermissionPageAssignmentDTO request)
        {

            IEnumerable<PermissionPage> permissionPageOlds = await _unitOfWork.PermissionPageRepository.GetByPermissionIdAsync(request.PermissionIDs);
            _unitOfWork.PermissionPageRepository.RemoveRange(permissionPageOlds);
            List<PermissionPage> permissionPageNews = new List<PermissionPage>();

            if (request.PageIDs != null && request.PageIDs.Any())
            {
                foreach (var item in request.PermissionIDs)
                {
                    foreach (var pageId in request.PageIDs)
                    {
                        permissionPageNews.Add(new PermissionPage
                        {
                            PermissionID = item,
                            PageID = pageId
                        });
                    }
                }
                await _unitOfWork.PermissionPageRepository.AddRangeAsync(permissionPageNews);
            }
            await _unitOfWork.SaveChangesAsync();
            
        }

        public async Task AddRangeAsync(IEnumerable<Permission> entities)
        {
            await _unitOfWork.PermissionRepository.AddRangeAsync(entities);
            await _unitOfWork.SaveChangesAsync();
        }

        public async Task<int> Remove(Permission entity)
        {
            _unitOfWork.PermissionRepository.Remove(entity);
          return await _unitOfWork.SaveChangesAsync();
        }


    }
}
