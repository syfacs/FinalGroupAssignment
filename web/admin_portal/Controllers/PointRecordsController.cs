using AdminPortal.Models.Api;
using AdminPortal.Models.ViewModels;
using AdminPortal.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// A2 — Point Records: displays all points given to customers (customer, points, staff name, date)
/// with search/filter support. Includes manual point assignments and points earned from POS sales.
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

    // Loads manual point records and POS sale points, sorts newest first, and filters by search keyword if provided.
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

            // POS sales (CashSpend) credit points without creating a point assignment record,
            // so load the sales too and add them to the same list.
            List<SpendRecordDto> spendRecords = await _apiClient.GetAllSpendRecordsAsync();
            List<MemberDto> members = await _apiClient.GetAllMembersAsync();
            allRecords.AddRange(ConvertSpendsToPointRecords(spendRecords, members));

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

    // Converts POS sales into point records, using the member list to look up each customer's name.
    private static List<PointAssignRecordDto> ConvertSpendsToPointRecords(
        List<SpendRecordDto> spendRecords,
        List<MemberDto> members)
    {
        // Sales only contain a phone number, so build a phone -> name lookup first.
        Dictionary<string, string?> namesByPhone = new Dictionary<string, string?>();
        foreach (MemberDto member in members)
        {
            if (!string.IsNullOrWhiteSpace(member.PhoneNumber))
            {
                namesByPhone[member.PhoneNumber.Trim()] = member.Name;
            }
        }

        List<PointAssignRecordDto> pointRecords = new List<PointAssignRecordDto>();
        foreach (SpendRecordDto spend in spendRecords)
        {
            // Skip voided sales (their points were taken back) and sales that earned no points.
            bool isVoided = string.Equals(spend.Status, "Void", StringComparison.OrdinalIgnoreCase);
            decimal points = spend.RewardPoint ?? 0;
            if (isVoided || points <= 0)
            {
                continue;
            }

            string phone = spend.PhoneNumber?.Trim() ?? string.Empty;
            namesByPhone.TryGetValue(phone, out string? memberName);

            decimal amount = spend.GrandAmount ?? 0;
            pointRecords.Add(new PointAssignRecordDto
            {
                Id = spend.Id,
                PointRecordId = spend.SpendId,
                Point = points,
                MemberName = memberName,
                MemberPhone = phone,
                DateAssign = spend.SpendTime,
                MerchantId = spend.MerchantId,
                Description = $"POS sale RM{amount:0.00} (Ref: {spend.ReferenceNumber})",
                StaffName = spend.StaffName
            });
        }

        return pointRecords;
    }
}
