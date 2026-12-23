using System.ComponentModel.DataAnnotations;

namespace LoyalMan.UserPortal.Models.ViewModels;

public class LoginViewModel
{
    // Accepts an email address, or a phone number with optional spaces and dashes
    [Required(ErrorMessage = "Please enter your email or phone number.")]
    [RegularExpression(
        @"^\s*([^\s@]+@[^\s@]+\.[^\s@]+|\+?([\s\-]*[0-9]){9,15})\s*$",
        ErrorMessage = "Please enter a valid email or phone number.")]
    public string EmailOrPhone { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your password.")]
    [DataType(DataType.Password)]
    public string Password { get; set; } = string.Empty;
}
