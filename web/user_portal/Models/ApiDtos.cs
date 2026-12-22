namespace LoyalMan.UserPortal.Models;

public record ApiResult<T>(bool Success, T? Data = default, string? ErrorMessage = null);

public class JwtTokenResponse
{
    public string? SuccessToken { get; set; }
    public string? TokenMinutes { get; set; }
    public string? TokenRoles { get; set; }
}

public class MemberDetailsDto
{
    public string? UserId { get; set; }
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PhoneNumber { get; set; }
    public string? BirthDate { get; set; }
    public string? Tier { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public int? Point { get; set; }
    public double PointBonus { get; set; }
    public int TotalStamp { get; set; }
    public string? Status { get; set; }
    public string? AccountStatus { get; set; }
}

public class MemberSummaryDto
{
    public int Id { get; set; }
    public string? UserId { get; set; }
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PhoneNumber { get; set; }
    public string? BirthDate { get; set; }
    public string? Tier { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
}

public class HistoryRecordDto
{
    public int Id { get; set; }
    public string? HistoryId { get; set; }
    public string? Type { get; set; }
    public string? PhoneNumber { get; set; }
    public string? Status { get; set; }
    public DateTime DateTime { get; set; }
    public string? ReferenceNumber { get; set; }
    public string? MerchantId { get; set; }
    public double Amount { get; set; }
    public int Stamp { get; set; }
    public string? Description { get; set; }
    public int Point { get; set; }
}

public class RewardDto
{
    public int Id { get; set; }
    public string? RewardId { get; set; }
    public string? Name { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public string? Title { get; set; }
    public string? SubTitle { get; set; }
    public int? Point { get; set; }
    public string? ShortTitle { get; set; }
    public string? Description { get; set; }
    public DateTime? ExpireDate { get; set; }
    public string? Status { get; set; }
    public string? DiscountAmount { get; set; }
}

public class MemberEditRequest
{
    public string PhoneNumber { get; set; } = string.Empty;
    public string UserName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string ImageByte { get; set; } = string.Empty;
    public string Birthday { get; set; } = string.Empty;
}
