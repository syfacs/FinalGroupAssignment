namespace AdminPortal.Models.Api;

/// <summary>
/// Matches the live JSON response object returned by POST /api/ManagePoint/GetAllPointAssignRecord.
/// </summary>
public class PointAssignRecordDto
{
    public int Id { get; set; }
    public string? PointRecordId { get; set; }
    public decimal Point { get; set; }
    public string? MemberName { get; set; }
    public string? MemberPhone { get; set; }
    public DateTime? DateAssign { get; set; }
    public string? MerchantId { get; set; }
    public string? Description { get; set; }
    public string? StaffName { get; set; }
}

/// <summary>
/// Matches the "Spend" objects returned by GET /api/MerchantTransactionHistories/GetAllSpendRecords.
/// Only the fields needed by the Point Records page are listed here.
/// </summary>
public class SpendRecordDto
{
    public int Id { get; set; }
    public string? SpendId { get; set; }
    public string? ReferenceNumber { get; set; }
    public string? PhoneNumber { get; set; }
    public string? Status { get; set; }
    public DateTime? SpendTime { get; set; }
    public decimal? GrandAmount { get; set; }

    // Points the API really credited for this sale (some customers earn more than 1 point per RM1).
    public decimal? RewardPoint { get; set; }

    public string? MerchantId { get; set; }
    public string? StaffName { get; set; }
}
