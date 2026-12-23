using System.ComponentModel.DataAnnotations;
using System.Net;
using System.Text.RegularExpressions;
using AdminPortal.Models.Api;

namespace AdminPortal.Models.ViewModels;

/// <summary>
/// ViewModel for the Rewards & Vouchers page (hosts A3 Vouchers and A4* Rewards tabs).
/// </summary>
public class RewardsPageViewModel
{
    public string ActiveTab { get; set; } = "vouchers";
    public string? SearchQuery { get; set; }

    // A3 Vouchers tab data
    public List<RewardVoucherDto> Vouchers { get; set; } = new List<RewardVoucherDto>();
    public int TotalVoucherCount { get; set; }

    // A4* Rewards tab data
    public List<RewardVoucherDto> Rewards { get; set; } = new List<RewardVoucherDto>();
    public int TotalRewardCount { get; set; }

    // Returns the best available discount text for a voucher (DiscountAmount, SubTitle, or ShortTitle).
    public static string GetDisplayDiscount(RewardVoucherDto item)
    {
        if (!string.IsNullOrWhiteSpace(item.DiscountAmount))
        {
            return item.DiscountAmount.Trim();
        }

        if (!string.IsNullOrWhiteSpace(item.SubTitle))
        {
            return item.SubTitle.Trim();
        }

        if (!string.IsNullOrWhiteSpace(item.ShortTitle))
        {
            return item.ShortTitle.Trim();
        }

        return "-";
    }

    // Picks the status object (see .lm-tag in whimsy.css) for statuses other than Active and Expired.
    public static string GetStatusTag(string? status)
    {
        string text = (status ?? string.Empty).Trim().ToLowerInvariant();

        if (text == "claimed" || text == "redeemed" || text == "used")
        {
            return "lm-tag-claimed";
        }

        if (text == "" || text == "inactive")
        {
            return "lm-tag-inactive";
        }

        return "lm-tag-other";
    }

    // Strips HTML tags from shared-API rich-text descriptions so table previews stay clean.
    public static string GetPlainDescription(string? rawDescription)
    {
        if (string.IsNullOrWhiteSpace(rawDescription))
        {
            return "-";
        }

        string withoutTags = Regex.Replace(rawDescription, "<.*?>", " ");
        string decoded = WebUtility.HtmlDecode(withoutTags);
        string compact = Regex.Replace(decoded, "\\s+", " ").Trim();

        return string.IsNullOrWhiteSpace(compact) ? "-" : compact;
    }

    // Returns true if an item's status is Expired or its ExpireDate is before today.
    public static bool IsExpired(RewardVoucherDto item)
    {
        if (!string.IsNullOrWhiteSpace(item.Status) &&
            string.Equals(item.Status.Trim(), "Expired", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (item.ExpireDate.HasValue && item.ExpireDate.Value.Date < DateTime.Today)
        {
            return true;
        }

        return false;
    }
}

/// <summary>
/// ViewModel used by both Add Voucher and Edit Voucher forms (A3).
/// </summary>
public class VoucherFormViewModel
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Please enter the voucher name.")]
    [StringLength(120, ErrorMessage = "Voucher name cannot exceed 120 characters.")]
    [Display(Name = "Voucher Name")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter a description.")]
    [StringLength(500, ErrorMessage = "Description cannot exceed 500 characters.")]
    [Display(Name = "Description")]
    public string Description { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter the discount (e.g., RM5 OFF or 10% OFF).")]
    [StringLength(60, ErrorMessage = "Discount cannot exceed 60 characters.")]
    [Display(Name = "Discount")]
    public string DiscountAmount { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please choose an expiry date.")]
    [DataType(DataType.Date)]
    [Display(Name = "Expiry Date")]
    public DateTime ExpireDate { get; set; } = DateTime.Today.AddDays(30);

    [Range(0, 1000000, ErrorMessage = "Points must be 0 or greater.")]
    [Display(Name = "Points Needed (Optional)")]
    public int? Point { get; set; } = 0;

    [Display(Name = "Status")]
    public string Status { get; set; } = "Active";

    [StringLength(500, ErrorMessage = "Terms & Conditions cannot exceed 500 characters.")]
    [Display(Name = "Terms & Conditions (Optional)")]
    public string? TnC { get; set; }
}

/// <summary>
/// ViewModel used by both Add Reward and Edit Reward forms (A4* Bonus).
/// </summary>
public class RewardFormViewModel
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Please enter the reward name.")]
    [StringLength(120, ErrorMessage = "Reward name cannot exceed 120 characters.")]
    [Display(Name = "Reward Name")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter the points needed to redeem this reward.")]
    [Range(1, 1000000, ErrorMessage = "Points needed must be at least 1.")]
    [Display(Name = "Points Needed")]
    public int Point { get; set; } = 50;

    [Required(ErrorMessage = "Please enter a description.")]
    [StringLength(500, ErrorMessage = "Description cannot exceed 500 characters.")]
    [Display(Name = "Description")]
    public string Description { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please choose an expiry date.")]
    [DataType(DataType.Date)]
    [Display(Name = "Expiry Date")]
    public DateTime ExpireDate { get; set; } = DateTime.Today.AddDays(30);

    [Display(Name = "Status")]
    public string Status { get; set; } = "Active";

    [StringLength(60, ErrorMessage = "Category cannot exceed 60 characters.")]
    [Display(Name = "Category (Optional)")]
    public string? Category { get; set; } = "Reward";

    [StringLength(500, ErrorMessage = "Terms & Conditions cannot exceed 500 characters.")]
    [Display(Name = "Terms & Conditions (Optional)")]
    public string? TnC { get; set; }
}
