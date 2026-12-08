using FluentValidation;
using gis.Services;
using System.ComponentModel.DataAnnotations;

namespace gis.DTOs.UserDTO
{
    public class UserActiveDTO
    {
        public bool Active { get; set; } = false;


    }
    public class UserPassDTO
    {
        public string Password { get; set; } = string.Empty;
    }

    public class UserPassDTOValidator : AbstractValidator<UserPassDTO>
    {
        public UserPassDTOValidator()
        {
            RuleFor(x => x.Password)
           .Cascade(CascadeMode.Stop)
           .NotEmpty()
           .WithMessage("Mật khẩu không được để trống")
           .Matches(@"\A(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}\z")
           .WithMessage("Mật khẩu cần có ít nhất 8 ký tự tồn tại ít nhất 1 chữ hoa, 1 chữ thường, 1 số và 1 ký tự đặc biệt");
        }
    }
}
