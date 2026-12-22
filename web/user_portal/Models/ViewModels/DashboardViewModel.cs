namespace LoyalMan.UserPortal.Models.ViewModels;

public class DashboardViewModel
{
    public string CustomerName { get; set; } = "Member";
    public int Points { get; set; }
    public string? Tier { get; set; }
    public string? PhoneNumber { get; set; }
    public List<TransactionItemViewModel> Transactions { get; set; } = [];
    public List<RewardStatusGroup> RewardGroups { get; set; } = [];
    public List<RewardFilterOption> RewardFilters { get; set; } = [];
    public int TotalRewardsCount { get; set; }
    public string? ErrorMessage { get; set; }

    public static (List<RewardStatusGroup> Groups, List<RewardFilterOption> Filters) BuildRewardGroups(
        List<RewardItemViewModel> rewards)
    {
        var groupedLookup = rewards
            .GroupBy(r => r.Status, StringComparer.OrdinalIgnoreCase)
            .ToDictionary(g => g.Key, g => g.ToList(), StringComparer.OrdinalIgnoreCase);

        // Always expose Active and Expired filter tabs alongside any additional API statuses,
        // with Active taking precedence over other statuses and Expired last.
        var allStatuses = new HashSet<string>(groupedLookup.Keys, StringComparer.OrdinalIgnoreCase)
        {
            "Active",
            "Expired"
        };

        var orderedStatuses = allStatuses
            .OrderBy(GetStatusPrecedence)
            .ThenBy(s => s, StringComparer.OrdinalIgnoreCase)
            .ToList();

        var groups = orderedStatuses
            .Where(status => groupedLookup.TryGetValue(status, out var list) && list.Count > 0)
            .Select(status => new RewardStatusGroup
            {
                Status = status,
                Rewards = groupedLookup[status]
            })
            .ToList();

        var filters = new List<RewardFilterOption>
        {
            new() { Status = "All", Label = "All", Count = rewards.Count }
        };

        foreach (var status in orderedStatuses)
        {
            var count = groupedLookup.TryGetValue(status, out var list) ? list.Count : 0;
            filters.Add(new RewardFilterOption
            {
                Status = status,
                Label = status,
                Count = count
            });
        }

        return (groups, filters);
    }

    private static int GetStatusPrecedence(string status)
    {
        if (status.Equals("Active", StringComparison.OrdinalIgnoreCase))
        {
            return 0;
        }

        if (status.Equals("Expired", StringComparison.OrdinalIgnoreCase))
        {
            return 2;
        }

        return 1;
    }
}

public class TransactionItemViewModel
{
    public DateTime Date { get; set; }
    public string Description { get; set; } = string.Empty;
    public string? Type { get; set; }
    public int Points { get; set; }
    public double Amount { get; set; }
}

public class RewardItemViewModel
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Subtitle { get; set; }
    public int PointsNeeded { get; set; }
    public string Status { get; set; } = "Active";
    public DateTime? ExpireDate { get; set; }
    public string? ImageUrl { get; set; }
}

public class RewardStatusGroup
{
    public string Status { get; set; } = string.Empty;
    public List<RewardItemViewModel> Rewards { get; set; } = [];
}

public class RewardFilterOption
{
    public string Status { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public int Count { get; set; }
}
