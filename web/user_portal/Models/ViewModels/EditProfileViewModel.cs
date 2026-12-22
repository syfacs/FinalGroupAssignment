using System.ComponentModel.DataAnnotations;

namespace LoyalMan.UserPortal.Models.ViewModels;

public class EditProfileViewModel
{
    [Required(ErrorMessage = "Name is required.")]
    [StringLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    public string Email { get; set; } = string.Empty;

    [Display(Name = "Birthday")]
    public string? Birthday { get; set; }

    public string PhoneNumber { get; set; } = string.Empty;
    public string? Tier { get; set; }
    public int Points { get; set; }
    public string? ExistingImageByte { get; set; }
}
