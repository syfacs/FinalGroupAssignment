using AdminPortal.Models.Api;
using AdminPortal.Models.ViewModels;
using AdminPortal.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// A2 — Point Records: displays all point assignment records (customer, points, staff name, date)
/// with search/filter support.
/// </summary>
[Authorize]
public class PointRecordsController : Controller
{
    private readonly LoyaltyApiClient _apiClient;

    // Initializes the controller with the typed LoyaltyApiClient.
    public PointRecordsController(LoyaltyApiClient apiClient)
    {
        _apiClient = apiClient;
    }

    // Loads all point assignment records, sorts newest first, and filters by search keyword if provided.
    [HttpGet]
    public async Task<IActionResult> Index(string? search)
    {
        PointRecordListViewModel viewModel = new PointRecordListViewModel
        {
            SearchQuery = search?.Trim()
        };

        try
        {
            List<PointAssignRecordDto> allRecords = await _apiClient.GetAllPointAssignRecordsAsync();
            viewModel.TotalCount = allRecords.Count;

            // Sort newest records first (DateAssign descending, then Id descending).
            allRecords.Sort((a, b) =>
            {
                DateTime dateA = a.DateAssign ?? DateTime.MinValue;
                DateTime dateB = b.DateAssign ?? DateTime.MinValue;
                int dateCompare = dateB.CompareTo(dateA);
                if (dateCompare != 0)
                {
                    return dateCompare;
                }

                return b.Id.CompareTo(a.Id);
            });

            // Filter by customer name, customer phone, staff name, or description when searching.
            List<PointAssignRecordDto> visibleRecords;
            if (!string.IsNullOrWhiteSpace(viewModel.SearchQuery))
            {
                visibleRecords = new List<PointAssignRecordDto>();
                string keyword = viewModel.SearchQuery;

                foreach (PointAssignRecordDto record in allRecords)
                {
                    bool matchesName = !string.IsNullOrEmpty(record.MemberName)
                        && record.MemberName.Contains(keyword, StringComparison.OrdinalIgnoreCase);

                    bool matchesPhone = !string.IsNullOrEmpty(record.MemberPhone)
                        && record.MemberPhone.Contains(keyword, StringComparison.OrdinalIgnoreCase);

                    bool matchesStaff = !string.IsNullOrEmpty(record.StaffName)
                        && record.StaffName.Contains(keyword, StringComparison.OrdinalIgnoreCase);

                    bool matchesDescription = !string.IsNullOrEmpty(record.Description)
                        && record.Description.Contains(keyword, StringComparison.OrdinalIgnoreCase);

                    if (matchesName || matchesPhone || matchesStaff || matchesDescription)
                    {
                        visibleRecords.Add(record);
                    }
                }
            }
            else
            {
                visibleRecords = allRecords;
            }

            // Sum the points across the visible records for the summary badge.
            decimal totalPoints = 0;
            foreach (PointAssignRecordDto record in visibleRecords)
            {
                totalPoints += record.Point;
            }

            viewModel.Records = visibleRecords;
            viewModel.TotalPointsShown = totalPoints;
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load point records: {ex.Message}";
        }

        return View(viewModel);
    }
}
