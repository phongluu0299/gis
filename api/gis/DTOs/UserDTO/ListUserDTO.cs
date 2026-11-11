using System.ComponentModel.DataAnnotations;

namespace gis.DTOs.UserDTO
{
    public class ParamUserDTO
    {
        public string? UserName { get; set; }
        public string? FullName { get; set; }
        public string? EmplID { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Active { get; set; }
    }

    public class UserDTO
    {
        public int UserID { get; set; }

        public string EmplID { get; set; }

        public string FullName { get; set; }

        public int? Sex { get; set; }

        public DateTime? BirthDay { get; set; }

        public string? Address { get; set; }

        public string? Email { get; set; }
       
        public string? Phone { get; set; }

        public bool Active { get; set; } = false;

        public string UserName { get; set; }
    }
}