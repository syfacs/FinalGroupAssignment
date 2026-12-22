using AdminPortal.Models.Api;

namespace AdminPortal.Models.ViewModels;

/// <summary>
/// ViewModel for the Point Records page (A2).
/// </summary>
public class PointRecordListViewModel
{
    public string? SearchQuery { get; set; }
    public List<PointAssignRecordDto> Records { get; set; } = new List<PointAssignRecordDto>();
    public int TotalCount { get; set; }
    public decimal TotalPointsShown { get; set; }
}
