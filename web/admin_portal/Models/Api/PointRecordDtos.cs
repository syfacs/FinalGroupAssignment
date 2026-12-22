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
