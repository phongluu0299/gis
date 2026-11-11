using FluentValidation;

namespace gis.DTOs.PermissionUserDTO
{
    public class PermissionUserAssignmentDTO
    {
        public List<int> UserIDs { get; set; } = new List<int>();
        public List<int>? PermissionIDs { get; set; }
    }

    public class CheckOldPermissionUserAssignmentDTO
    {
        public List<int> UserIDs { get; set; } = new List<int>();
    }

    public class PermissionUserAssignmentValidator : AbstractValidator<PermissionUserAssignmentDTO>
    {
        public PermissionUserAssignmentValidator()
        {
            RuleFor(x => x.UserIDs).NotEmpty().WithMessage("Cần chọn ít nhất 1 người dùng");
            RuleForEach(x => x.UserIDs).GreaterThan(0);
            RuleForEach(x => x.PermissionIDs).GreaterThan(0);
        }
    }

    public class CheckOldPermissionUserAssignmentValidator : AbstractValidator<CheckOldPermissionUserAssignmentDTO>
    {
        public CheckOldPermissionUserAssignmentValidator()
        {
            RuleFor(x => x.UserIDs).NotEmpty().WithMessage("Cần chọn ít nhất 1 người dùng");
            RuleForEach(x => x.UserIDs).GreaterThan(0);
        }
    }
}
