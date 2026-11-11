using gis.DTOs.PermissionUserDTO;
using gis.Models;

namespace gis.Services
{
    public class PermissionUserService
    {
        private readonly UnitOfWork _unitOfWork;

        public PermissionUserService(UnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<int>> GetByUserIdAsync(List<int> UserIDs)
        {
            var data = await _unitOfWork.PermissionUserRepository.GetByUserIdAsync(UserIDs);
            return data.Select(p => p.PermissionID).Distinct();
        }

        public async Task UpdateAsync(PermissionUserAssignmentDTO request)
        {
            IEnumerable<PermissionUser> permissionUserOlds = await _unitOfWork.PermissionUserRepository.GetByUserIdAsync(request.UserIDs);
            _unitOfWork.PermissionUserRepository.RemoveRange(permissionUserOlds);
            List<PermissionUser> permissionUserNews = new List<PermissionUser>();

            if (request.PermissionIDs != null && request.PermissionIDs.Any())
            {
                foreach (var userId in request.UserIDs.Distinct())
                {
                    foreach (var permissionId in request.PermissionIDs.Distinct())
                    {
                        permissionUserNews.Add(new PermissionUser
                        {
                            UserID = userId,
                            PermissionID = permissionId
                        });
                    }
                }
                await _unitOfWork.PermissionUserRepository.AddRangeAsync(permissionUserNews);
            }
            await _unitOfWork.SaveChangesAsync();
        }
    }
}
