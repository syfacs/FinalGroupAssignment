namespace AdminPortal.Models.Api;

/// <summary>
/// Matches the Swagger "Rewards" schema shared by Voucher (A3) and Reward (A4) endpoints.
/// </summary>
public class RewardVoucherDto
{
    public int Id { get; set; }
    public string? RewardId { get; set; }
    public string? Name { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public string? Title { get; set; }
    public string? SubTitle { get; set; }
    public string? Type { get; set; }
    public int? Point { get; set; }
    public string? ShortTitle { get; set; }
    public string? Description { get; set; }
    public string? DescriptionIOS { get; set; }
    public string? TnC { get; set; }
    public DateTime? CreateDate { get; set; }
    public DateTime? ExpireDate { get; set; }
    public string? Status { get; set; }
    public string? Category { get; set; }
    public string? DiscountAmount { get; set; }
}

/// <summary>
/// Matches the Swagger "createReward" schema sent to CreateVoucher (A3) and CreateReward (A4).
/// </summary>
public class CreateRewardVoucherRequest
{
    public string? Name { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public string? Title { get; set; }
    public string? SubTitle { get; set; }
    public int? Point { get; set; }
    public string? ShortTitle { get; set; }
    public string? Description { get; set; }
    public string? DescriptionIOS { get; set; }
    public string? Status { get; set; }
    public string? TnC { get; set; }
    public DateTime? CreateDate { get; set; }
    public DateTime? ExpireDate { get; set; }
    public string? Category { get; set; }
}
