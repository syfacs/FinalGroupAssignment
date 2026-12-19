using AdminPortal.Models.Api;
using AdminPortal.Models.ViewModels;
using AdminPortal.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// Hosts Vouchers (A3) and Rewards (A4* Bonus) on the unified Rewards page per the wireframe.
/// </summary>
[Authorize]
public class RewardsController : Controller
{
    private readonly LoyaltyApiClient _apiClient;

    // Initializes the controller with the typed LoyaltyApiClient.
    public RewardsController(LoyaltyApiClient apiClient)
    {
        _apiClient = apiClient;
    }

    // Displays the unified Rewards & Vouchers page with tab switching and search filtering.
    [HttpGet]
    public async Task<IActionResult> Index(string? search, string? tab)
    {
        string activeTab = string.Equals(tab, "rewards", StringComparison.OrdinalIgnoreCase)
            ? "rewards"
            : "vouchers";

        RewardsPageViewModel viewModel = new RewardsPageViewModel
        {
            ActiveTab = activeTab,
            SearchQuery = search?.Trim()
        };

        try
        {
            // Load both Vouchers (A3) and Rewards (A4*) so both tab badges show accurate counts.
            // GetAllRewards returns both Rewards and Vouchers from the same table, so exclude Vouchers from the Rewards tab.
            List<RewardVoucherDto> allVouchers = await _apiClient.GetAllVouchersAsync();
            List<RewardVoucherDto> rawRewards = await _apiClient.GetAllRewardsAsync();
            List<RewardVoucherDto> allRewards = ExcludeVouchers(rawRewards);

            viewModel.TotalVoucherCount = allVouchers.Count;
            viewModel.TotalRewardCount = allRewards.Count;

            // Show newest items first so newly added records appear at the top.
            allVouchers.Sort((a, b) => b.Id.CompareTo(a.Id));
            allRewards.Sort((a, b) => b.Id.CompareTo(a.Id));

            // Filter the currently active tab by search keyword when provided.
            if (!string.IsNullOrWhiteSpace(viewModel.SearchQuery))
            {
                string keyword = viewModel.SearchQuery;

                if (activeTab == "vouchers")
                {
                    viewModel.Vouchers = FilterVouchers(allVouchers, keyword);
                    viewModel.Rewards = allRewards;
                }
                else
                {
                    viewModel.Vouchers = allVouchers;
                    viewModel.Rewards = FilterRewards(allRewards, keyword);
                }
            }
            else
            {
                viewModel.Vouchers = allVouchers;
                viewModel.Rewards = allRewards;
            }
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load rewards and vouchers: {ex.Message}";
        }

        return View(viewModel);
    }

    // =========================================================================
    // A3: Manage Vouchers (Create & Edit)
    // =========================================================================

    // Displays the empty Add Voucher form.
    [HttpGet]
    public IActionResult CreateVoucher()
    {
        VoucherFormViewModel model = new VoucherFormViewModel
        {
            Status = "Active",
            ExpireDate = DateTime.Today.AddDays(30),
            Point = 0
        };

        return View(model);
    }

    // Validates and creates a new voucher via POST /api/ManageRewards/CreateVoucher.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> CreateVoucher(VoucherFormViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            string cleanName = model.Name.Trim();
            string cleanDescription = model.Description.Trim();
            string cleanDiscount = model.DiscountAmount.Trim();

            // Build Swagger "createReward" payload for CreateVoucher.
            CreateRewardVoucherRequest payload = new CreateRewardVoucherRequest
            {
                Name = cleanName,
                Title = cleanName,
                SubTitle = cleanDiscount,
                ShortTitle = cleanDiscount,
                Description = cleanDescription,
                DescriptionIOS = cleanDescription,
                Point = model.Point ?? 0,
                Status = GetStatusFromExpireDate(model.ExpireDate),
                TnC = string.IsNullOrWhiteSpace(model.TnC) ? "" : model.TnC.Trim(),
                CreateDate = DateTime.UtcNow,
                ExpireDate = model.ExpireDate.Date,
                Category = "Voucher",
                Image = "",
                ImageByte = ""
            };

            await _apiClient.CreateVoucherAsync(payload);

            // Follow up with EditVoucher so DiscountAmount is also persisted for Mobile & Admin apps.
            await TryPersistVoucherDiscountAsync(cleanName, cleanDiscount);

            TempData["SuccessMessage"] = "Voucher saved.";
            return RedirectToAction(nameof(Index), new { tab = "vouchers" });
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to save voucher: {ex.Message}");
            return View(model);
        }
    }

    // Loads an existing voucher by ID and displays the Edit Voucher form.
    [HttpGet]
    public async Task<IActionResult> EditVoucher(int id)
    {
        try
        {
            RewardVoucherDto? voucher = await _apiClient.GetRewardOrVoucherByIdAsync(id);
            if (voucher == null || voucher.Id <= 0)
            {
                TempData["ErrorMessage"] = "Voucher not found.";
                return RedirectToAction(nameof(Index), new { tab = "vouchers" });
            }

            string discountText = RewardsPageViewModel.GetDisplayDiscount(voucher);
            string plainDescription = RewardsPageViewModel.GetPlainDescription(voucher.Description);
            string plainTnC = RewardsPageViewModel.GetPlainDescription(voucher.TnC);

            VoucherFormViewModel model = new VoucherFormViewModel
            {
                Id = voucher.Id,
                Name = voucher.Name ?? string.Empty,
                Description = plainDescription == "-" ? string.Empty : plainDescription,
                DiscountAmount = discountText == "-" ? string.Empty : discountText,
                ExpireDate = voucher.ExpireDate ?? DateTime.Today.AddDays(30),
                Point = voucher.Point ?? 0,
                Status = string.IsNullOrWhiteSpace(voucher.Status) ? "Active" : voucher.Status.Trim(),
                TnC = plainTnC == "-" ? string.Empty : plainTnC
            };

            return View(model);
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load voucher details: {ex.Message}";
            return RedirectToAction(nameof(Index), new { tab = "vouchers" });
        }
    }

    // Preserves non-edited voucher fields and submits updates to POST /api/ManageRewards/EditVoucher.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> EditVoucher(VoucherFormViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            // Load the existing record first so hidden fields (RewardId, Image, CreateDate) are preserved.
            RewardVoucherDto? existing = await _apiClient.GetRewardOrVoucherByIdAsync(model.Id);
            if (existing == null || existing.Id <= 0)
            {
                TempData["ErrorMessage"] = "Voucher not found.";
                return RedirectToAction(nameof(Index), new { tab = "vouchers" });
            }

            string cleanName = model.Name.Trim();
            string cleanDescription = model.Description.Trim();
            string cleanDiscount = model.DiscountAmount.Trim();

            RewardVoucherDto payload = new RewardVoucherDto
            {
                Id = existing.Id,
                RewardId = existing.RewardId ?? string.Empty,
                Name = cleanName,
                Image = existing.Image ?? string.Empty,
                ImageByte = existing.ImageByte ?? string.Empty,
                Title = cleanName,
                SubTitle = cleanDiscount,
                // Backend EditVoucher requires a non-empty Type even though CreateVoucher leaves it null.
                Type = string.IsNullOrWhiteSpace(existing.Type) ? "Voucher" : existing.Type,
                Point = model.Point ?? 0,
                ShortTitle = cleanDiscount,
                Description = cleanDescription,
                DescriptionIOS = cleanDescription,
                TnC = string.IsNullOrWhiteSpace(model.TnC) ? "" : model.TnC.Trim(),
                CreateDate = existing.CreateDate ?? DateTime.UtcNow,
                ExpireDate = model.ExpireDate.Date,
                Status = GetStatusFromExpireDate(model.ExpireDate),
                Category = string.IsNullOrWhiteSpace(existing.Category) ? "Voucher" : existing.Category,
                DiscountAmount = cleanDiscount
            };

            await _apiClient.EditVoucherAsync(payload);
            TempData["SuccessMessage"] = "Voucher saved.";
            return RedirectToAction(nameof(Index), new { tab = "vouchers" });
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to update voucher: {ex.Message}");
            return View(model);
        }
    }

    // =========================================================================
    // A4* (Bonus): Manage Rewards (Create, Edit & Delete)
    // =========================================================================

    // Displays the empty Add Reward form.
    [HttpGet]
    public IActionResult CreateReward()
    {
        RewardFormViewModel model = new RewardFormViewModel
        {
            Point = 50,
            Status = "Active",
            ExpireDate = DateTime.Today.AddDays(30),
            Category = "Reward"
        };

        return View(model);
    }

    // Validates and creates a new reward via POST /api/ManageRewards/CreateReward.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> CreateReward(RewardFormViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            string cleanName = model.Name.Trim();
            string cleanDescription = model.Description.Trim();
            string pointsLabel = $"{model.Point} pts";

            CreateRewardVoucherRequest payload = new CreateRewardVoucherRequest
            {
                Name = cleanName,
                Title = cleanName,
                SubTitle = pointsLabel,
                ShortTitle = pointsLabel,
                Description = cleanDescription,
                DescriptionIOS = cleanDescription,
                Point = model.Point,
                Status = GetStatusFromExpireDate(model.ExpireDate),
                TnC = string.IsNullOrWhiteSpace(model.TnC) ? "" : model.TnC.Trim(),
                CreateDate = DateTime.UtcNow,
                ExpireDate = model.ExpireDate.Date,
                Category = string.IsNullOrWhiteSpace(model.Category) ? "Reward" : model.Category.Trim(),
                Image = "",
                ImageByte = ""
            };

            await _apiClient.CreateRewardAsync(payload);
            TempData["SuccessMessage"] = "Reward added.";
            return RedirectToAction(nameof(Index), new { tab = "rewards" });
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to add reward: {ex.Message}");
            return View(model);
        }
    }

    // Loads an existing reward by ID and displays the Edit Reward form.
    [HttpGet]
    public async Task<IActionResult> EditReward(int id)
    {
        try
        {
            RewardVoucherDto? reward = await _apiClient.GetRewardOrVoucherByIdAsync(id);
            if (reward == null || reward.Id <= 0)
            {
                TempData["ErrorMessage"] = "Reward not found.";
                return RedirectToAction(nameof(Index), new { tab = "rewards" });
            }

            // If someone opened EditReward for a Voucher record, redirect safely to EditVoucher.
            if (string.Equals(reward.Type?.Trim(), "Voucher", StringComparison.OrdinalIgnoreCase))
            {
                return RedirectToAction(nameof(EditVoucher), new { id = reward.Id });
            }

            string plainDescription = RewardsPageViewModel.GetPlainDescription(reward.Description);
            string plainTnC = RewardsPageViewModel.GetPlainDescription(reward.TnC);

            RewardFormViewModel model = new RewardFormViewModel
            {
                Id = reward.Id,
                Name = reward.Name ?? string.Empty,
                Point = reward.Point.HasValue && reward.Point.Value > 0 ? reward.Point.Value : 1,
                Description = plainDescription == "-" ? string.Empty : plainDescription,
                ExpireDate = reward.ExpireDate ?? DateTime.Today.AddDays(30),
                Status = string.IsNullOrWhiteSpace(reward.Status) ? "Active" : reward.Status.Trim(),
                Category = string.IsNullOrWhiteSpace(reward.Category) ? "Reward" : reward.Category.Trim(),
                TnC = plainTnC == "-" ? string.Empty : plainTnC
            };

            return View(model);
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load reward details: {ex.Message}";
            return RedirectToAction(nameof(Index), new { tab = "rewards" });
        }
    }

    // Preserves non-edited reward fields and submits updates to POST /api/ManageRewards/EditReward.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> EditReward(RewardFormViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            // Load the existing record first so hidden fields (RewardId, Image, CreateDate) are preserved.
            RewardVoucherDto? existing = await _apiClient.GetRewardOrVoucherByIdAsync(model.Id);
            if (existing == null || existing.Id <= 0)
            {
                TempData["ErrorMessage"] = "Reward not found.";
                return RedirectToAction(nameof(Index), new { tab = "rewards" });
            }

            string cleanName = model.Name.Trim();
            string cleanDescription = model.Description.Trim();
            string pointsLabel = $"{model.Point} pts";

            RewardVoucherDto payload = new RewardVoucherDto
            {
                Id = existing.Id,
                RewardId = existing.RewardId ?? string.Empty,
                Name = cleanName,
                Image = existing.Image ?? string.Empty,
                ImageByte = existing.ImageByte ?? string.Empty,
                Title = cleanName,
                SubTitle = pointsLabel,
                // Ensure Type is never null/empty because backend validation requires it.
                Type = string.IsNullOrWhiteSpace(existing.Type) ? "Reward" : existing.Type,
                Point = model.Point,
                ShortTitle = pointsLabel,
                Description = cleanDescription,
                DescriptionIOS = cleanDescription,
                TnC = string.IsNullOrWhiteSpace(model.TnC) ? "" : model.TnC.Trim(),
                CreateDate = existing.CreateDate ?? DateTime.UtcNow,
                ExpireDate = model.ExpireDate.Date,
                Status = GetStatusFromExpireDate(model.ExpireDate),
                Category = string.IsNullOrWhiteSpace(model.Category) ? "Reward" : model.Category.Trim(),
                DiscountAmount = existing.DiscountAmount ?? string.Empty
            };

            await _apiClient.EditRewardAsync(payload);
            TempData["SuccessMessage"] = "Reward updated.";
            return RedirectToAction(nameof(Index), new { tab = "rewards" });
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to update reward: {ex.Message}");
            return View(model);
        }
    }

    // Deletes a reward after explicit user confirmation in the shared modal.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteReward(int id)
    {
        try
        {
            await _apiClient.DeleteRewardAsync(id);
            TempData["SuccessMessage"] = "Reward deleted.";
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Unable to delete reward: {ex.Message}";
        }

        return RedirectToAction(nameof(Index), new { tab = "rewards" });
    }

    // =========================================================================
    // Private Helpers
    // =========================================================================

    // Derives Active vs Expired from the Expiry Date to match the backend API rule.
    private static string GetStatusFromExpireDate(DateTime expireDate)
    {
        return expireDate.Date < DateTime.Today ? "Expired" : "Active";
    }

    // Filters out Voucher rows returned by GetAllRewards so the Rewards tab only lists actual Rewards.
    private static List<RewardVoucherDto> ExcludeVouchers(List<RewardVoucherDto> items)
    {
        List<RewardVoucherDto> rewardsOnly = new List<RewardVoucherDto>();

        foreach (RewardVoucherDto item in items)
        {
            if (!string.Equals(item.Type?.Trim(), "Voucher", StringComparison.OrdinalIgnoreCase))
            {
                rewardsOnly.Add(item);
            }
        }

        return rewardsOnly;
    }

    // Filters vouchers by Name, Description, or Discount text (case-insensitive).
    private static List<RewardVoucherDto> FilterVouchers(List<RewardVoucherDto> allVouchers, string keyword)
    {
        List<RewardVoucherDto> filtered = new List<RewardVoucherDto>();

        foreach (RewardVoucherDto voucher in allVouchers)
        {
            string discountText = RewardsPageViewModel.GetDisplayDiscount(voucher);

            bool matchesName = !string.IsNullOrEmpty(voucher.Name)
                && voucher.Name.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            bool matchesDesc = !string.IsNullOrEmpty(voucher.Description)
                && voucher.Description.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            bool matchesDiscount = discountText.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            if (matchesName || matchesDesc || matchesDiscount)
            {
                filtered.Add(voucher);
            }
        }

        return filtered;
    }

    // Filters rewards by Name, Description, Category, or Points Needed (case-insensitive).
    private static List<RewardVoucherDto> FilterRewards(List<RewardVoucherDto> allRewards, string keyword)
    {
        List<RewardVoucherDto> filtered = new List<RewardVoucherDto>();

        foreach (RewardVoucherDto reward in allRewards)
        {
            string pointsText = (reward.Point ?? 0).ToString();

            bool matchesName = !string.IsNullOrEmpty(reward.Name)
                && reward.Name.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            bool matchesDesc = !string.IsNullOrEmpty(reward.Description)
                && reward.Description.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            bool matchesCategory = !string.IsNullOrEmpty(reward.Category)
                && reward.Category.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            bool matchesPoints = pointsText.Contains(keyword, StringComparison.OrdinalIgnoreCase);

            if (matchesName || matchesDesc || matchesCategory || matchesPoints)
            {
                filtered.Add(reward);
            }
        }

        return filtered;
    }

    // Finds the newly created voucher by Name and saves its DiscountAmount via EditVoucher.
    // Needed because Swagger's createReward schema does not include the DiscountAmount field.
    private async Task TryPersistVoucherDiscountAsync(string voucherName, string discountAmount)
    {
        try
        {
            List<RewardVoucherDto> vouchers = await _apiClient.GetAllVouchersAsync();
            RewardVoucherDto? newestMatch = null;

            foreach (RewardVoucherDto voucher in vouchers)
            {
                if (string.Equals(voucher.Name?.Trim(), voucherName, StringComparison.OrdinalIgnoreCase))
                {
                    if (newestMatch == null || voucher.Id > newestMatch.Id)
                    {
                        newestMatch = voucher;
                    }
                }
            }

            if (newestMatch != null)
            {
                // Fill required fields (especially Type) so EditVoucher validation passes cleanly.
                newestMatch.Type = string.IsNullOrWhiteSpace(newestMatch.Type) ? "Voucher" : newestMatch.Type;
                newestMatch.Category = string.IsNullOrWhiteSpace(newestMatch.Category) ? "Voucher" : newestMatch.Category;
                newestMatch.Image = newestMatch.Image ?? string.Empty;
                newestMatch.ImageByte = newestMatch.ImageByte ?? string.Empty;
                newestMatch.TnC = newestMatch.TnC ?? string.Empty;
                newestMatch.DiscountAmount = discountAmount;
                newestMatch.SubTitle = discountAmount;
                newestMatch.ShortTitle = discountAmount;
                await _apiClient.EditVoucherAsync(newestMatch);
            }
        }
        catch
        {
            // Keep creation successful even if the optional discount sync call fails;
            // SubTitle and ShortTitle already hold the discount text as a fallback.
        }
    }
}
