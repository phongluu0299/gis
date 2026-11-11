using FluentValidation;
using gis.Services;
using System.ComponentModel.DataAnnotations;

namespace gis.DTOs.UserDTO
{
    public class AddOrUpdUserDTO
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
        public string UserName { get; set; }
    }

   
    public class AddOrUpdUserValidator : AbstractValidator<AddOrUpdUserDTO>
    {
        public AddOrUpdUserValidator(UserService userService)
        {
            RuleFor(x => x.EmplID)
                .NotEmpty()
                .MaximumLength(50)
                .WithMessage("Mã người dùng không được để trống, tối đa 50 ký tự");

            RuleFor(x => x.FullName)
              .MaximumLength(150)
              .NotEmpty()
              .WithMessage("Tên người dùng không được để trống, tối đa 150 ký tự");

            RuleFor(x => x.Email)
           .MaximumLength(150)
           .WithMessage("Độ dài vượt quá số ký tự cho phép (150)");

            RuleFor(x => x.Phone)
            .MaximumLength(50)
            .WithMessage("Độ dài vượt quá số ký tự cho phép (50)");

            RuleFor(x => x.UserName)
           .Cascade(CascadeMode.Stop)
           .NotEmpty()
           .WithMessage("Tên tài khoản không được để trống")
           .MaximumLength(50)
           .WithMessage("Tên tài khoản vượt quá 50 ký tự")
           .MustAsync(async (_,userName, cancellationToken) =>
           {
               int id = _.UserID;
               var exists = await userService.ExistsUsernameAsync(id,userName);

               return !exists;
           })
           .WithMessage("Tên tài khoản đã tồn tại")
           .Matches(@"\A[a-z0-9]+\z")
           .WithMessage("Chỉ chấp nhận chữ thường a-z và số 0-9");
        }
    }
}