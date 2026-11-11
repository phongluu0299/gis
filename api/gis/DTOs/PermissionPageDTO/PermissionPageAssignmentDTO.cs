using FluentValidation;
using gis.Services;

namespace gis.DTOs.PermissionPageDTO
{
    public class PermissionPageAssignmentDTO
    {
        public List<int> PermissionIDs { get; set; }
        public List<int>? PageIDs { get; set; }
    }

    public class CheckOldPermissionPageAssignmentDTO
    {
        public List<int> PermissionIDs { get; set; }
    }
    public class PermissionPageAssignmentValidator : AbstractValidator<PermissionPageAssignmentDTO>
    {
        public PermissionPageAssignmentValidator()
        {
            RuleFor(x => x.PermissionIDs)
                .NotNull()
                .WithMessage("Cần chọn ít nhất 1 quyền");
        }
    }
}