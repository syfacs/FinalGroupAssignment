using System.ComponentModel.DataAnnotations;
using AdminPortal.Models.Api;

namespace AdminPortal.Models.ViewModels;

/// <summary>
/// ViewModel for the Manage Members list page (A1).
/// </summary>
public class MemberListViewModel
{
    public string? SearchQuery { get; set; }
    public List<MemberDto> Members { get; set; } = new List<MemberDto>();
    public int TotalCount { get; set; }

    // Builds 1 or 2 uppercase initials from a member's name for the circular avatar badge.
    public static string GetInitials(string? name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            return "?";
        }

        string[] parts = name.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length == 1)
        {
            return parts[0].Substring(0, 1).ToUpperInvariant();
        }

        return (parts[0].Substring(0, 1) + parts[1].Substring(0, 1)).ToUpperInvariant();
    }

    // Returns true when the API's AccountStatus represents an active account.
    public static bool IsActiveStatus(string? accountStatus)
    {
        if (string.IsNullOrWhiteSpace(accountStatus))
        {
            return false;
        }

        string normalized = accountStatus.Trim();
        return string.Equals(normalized, "Active", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, "True", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, "1", StringComparison.OrdinalIgnoreCase);
    }
}

/// <summary>
/// ViewModel used by both Add Member and Edit Member forms (A1).
/// </summary>
public class MemberFormViewModel
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Please enter the member's name.")]
    [StringLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
    [Display(Name = "Full Name")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter an email address.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    [StringLength(150, ErrorMessage = "Email cannot exceed 150 characters.")]
    [Display(Name = "Email")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter a phone number.")]
    [StringLength(30, ErrorMessage = "Phone number cannot exceed 30 characters.")]
    [Display(Name = "Phone Number")]
    public string PhoneNumber { get; set; } = string.Empty;

    [Display(Name = "Birth Date")]
    public string? BirthDate { get; set; }

    // Required when creating a member; optional when editing (leave blank to keep current password).
    [DataType(DataType.Password)]
    [Display(Name = "Password")]
    public string? Password { get; set; }

    [StringLength(50, ErrorMessage = "Tier cannot exceed 50 characters.")]
    [Display(Name = "Tier")]
    public string? Tier { get; set; }

    [Required(ErrorMessage = "Please choose an account status.")]
    [Display(Name = "Account Status")]
    public string AccountStatus { get; set; } = "Active";
}
