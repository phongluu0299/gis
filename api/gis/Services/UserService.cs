using gis.DTOs;
using gis.DTOs.UserDTO;
using gis.Models;
using gis.Utils;

namespace gis.Services
{
    public class UserService
    {
        private readonly UnitOfWork _unitOfWork;

        public UserService(UnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }
        public async Task<IEnumerable<User>> GetAllAsync()
        {
            return await _unitOfWork.UserRepository.GetAllAsync();
        }
        public async Task<IEnumerable<UserDTO>> GetListAsync(ParamUserDTO param)
        {
            Dictionary<string, string> parameters = new Dictionary<string, string>
            {
                { "UserName", param.UserName ?? string.Empty },
                { "FullName", param.FullName ?? string.Empty },
                { "EmplID", param.EmplID ?? string.Empty },
                { "Email", param.Email ?? string.Empty },
                { "Phone", param.Phone ?? string.Empty },
                { "Active", param.Active ?? "-1" }
            };
            return await _unitOfWork.UserRepository.GetListAsync(parameters);
        }
      
        public async Task<User?> GetByIdAsync(int id)
        {
            return await _unitOfWork.UserRepository.GetByIdAsync(id);
        }

        public async Task<bool> ExistsUsernameAsync(int id, string userName)
        {
            return await _unitOfWork.UserRepository.ExistsUsernameAsync(id,userName);
        }
        public async Task<int> AddAsync(AddOrUpdUserDTO entity)
        {
            User user = new User(entity);
            await _unitOfWork.UserRepository.AddAsync(user);
            await _unitOfWork.SaveChangesAsync();
            return user.UserID;
        }

        public async Task<int?> UpdateAsync(AddOrUpdUserDTO entity, int id)
        {

            var user = await GetByIdAsync(id);
            if (user == null)
            {
                return null;
            }
            user.FullName = entity.FullName;
            user.BirthDay = entity.BirthDay;
            user.Phone = entity.Phone;
            user.Email = entity.Email;
            user.Address = entity.Address;
            user.Avatar = entity.Avatar;
            user.Sex = entity.Sex;

            _unitOfWork.UserRepository.Update(user);
            await _unitOfWork.SaveChangesAsync();
            return user.UserID;
        }

        public async Task AddRangeAsync(IEnumerable<User> entities)
        {
            await _unitOfWork.UserRepository.AddRangeAsync(entities);
            await _unitOfWork.SaveChangesAsync();
        }

        public async Task<int> Remove(User entity)
        {
            _unitOfWork.UserRepository.Remove(entity);
            return await _unitOfWork.SaveChangesAsync();
        }
        public async Task<int?> UpdateActiveAsync(int id, bool active)
        {
            var user = await GetByIdAsync(id);
            if (user == null)
            {
                return null;
            }
            user.Active = active;
            _unitOfWork.UserRepository.Update(user);
             await _unitOfWork.SaveChangesAsync();
            return user.UserID;
        }
        public async Task<int?> UpdatePasswordAsync(int id, string pass)
        {
            var user = await GetByIdAsync(id);
            if (user == null)
            {
                return null;
            }
            string hash = Utilities.Sha256(user.RandomCode + pass + user.RandomCode + user.RandomCode);
            user.Password = hash;
            _unitOfWork.UserRepository.Update(user);
             await _unitOfWork.SaveChangesAsync();
            return user.UserID;
        }
    }
}
