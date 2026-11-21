using System.ComponentModel.DataAnnotations;

namespace gis.DTOs.UserDTO
{
    public class UserInfoDTO
    {
        public int UserID { get; set; }

        public string EmplID { get; set; }

        public string FullName { get; set; }

        public int? Sex { get; set; }

        public DateTime? BirthDay { get; set; }

        public string? Address { get; set; }

        public string? Email { get; set; }

        public string? Phone { get; set; }

        public string? Avatar { get; set; } = null;

        public bool Active { get; set; } = false;

        public string UserName { get; set; }

    }
}
