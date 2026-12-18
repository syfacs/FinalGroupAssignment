namespace AdminPortal.Models.Api;

/// <summary>
/// Matches the Swagger "Member" schema returned by ManageMember endpoints.
/// </summary>
public class MemberDto
{
    public int Id { get; set; }
    public string? UserId { get; set; }
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PhoneNumber { get; set; }
    public string? BirthDate { get; set; }
    public string? ReferralCode { get; set; }
    public string? ReferralBy { get; set; }
    public string? Password { get; set; }
    public string? Tier { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public string? FirstLogin { get; set; }

    // Note: API spells this field without the 's' ("EmailSubcribe").
    public string? EmailSubcribe { get; set; }

    public string? NotificationStatus { get; set; }
    public string? AccountStatus { get; set; }
    public DateTime? RegisterTime { get; set; }
    public string? DeviceId { get; set; }
    public string? DeliveryStatus { get; set; }
    public bool? EmailVerified { get; set; }
    public bool? PhoneVerified { get; set; }
}

/// <summary>
/// Matches the Swagger "NewMember" schema sent to POST /api/ManageMember/CreateMember.
/// </summary>
public class CreateMemberRequest
{
    public int Id { get; set; }
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PhoneNumber { get; set; }
    public string? BirthDate { get; set; }
    public string? ReferralBy { get; set; }
    public string? Password { get; set; }
    public string? Tier { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public string? EmailSubcribe { get; set; }
    public string? NotificationStatus { get; set; }
    public string? AccountStatus { get; set; }
    public string? DeviceId { get; set; }
}

/// <summary>
/// Matches the Swagger "MemberParam" schema sent to POST /api/ManageMember/EditMember.
/// </summary>
public class EditMemberRequest
{
    public int Id { get; set; }
    public string? UserId { get; set; }
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PhoneNumber { get; set; }
    public string? BirthDate { get; set; }
    public string? ReferralCode { get; set; }
    public string? ReferralBy { get; set; }
    public string? Password { get; set; }
    public string? Tier { get; set; }
    public string? Image { get; set; }
    public string? ImageByte { get; set; }
    public string? FirstLogin { get; set; }
    public string? EmailSubcribe { get; set; }
    public string? NotificationStatus { get; set; }
    public string? AccountStatus { get; set; }
    public DateTime RegisterTime { get; set; }
    public string? DeviceId { get; set; }
}
