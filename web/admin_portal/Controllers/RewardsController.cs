using AdminPortal.Models.Api;
using AdminPortal.Models.ViewModels;
using AdminPortal.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// Hosts Vouchers (A3) and Rewards (A4*) on the unified Rewards page per the wireframe.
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

    // Displays the Rewards & Vouchers page (defaults to the Vouchers tab in Step 5).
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
            List<RewardVoucherDto> allVouchers = await _apiClient.GetAllVouchersAsync();
            viewModel.TotalVoucherCount = allVouchers.Count;

            // Show newest vouchers first so newly created vouchers appear at the top.
            allVouchers.Sort((a, b) => b.Id.CompareTo(a.Id));

            // Filter vouchers by Name, Description, or Discount when a search query is entered.
            if (!string.IsNullOrWhiteSpace(viewModel.SearchQuery) && activeTab == "vouchers")
            {
                List<RewardVoucherDto> filtered = new List<RewardVoucherDto>();
                string keyword = viewModel.SearchQuery;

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

                viewModel.Vouchers = filtered;
            }
            else
            {
                viewModel.Vouchers = allVouchers;
            }
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load vouchers: {ex.Message}";
        }

        return View(viewModel);
    }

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
                Status = model.Status,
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

            VoucherFormViewModel model = new VoucherFormViewModel
            {
                Id = voucher.Id,
                Name = voucher.Name ?? string.Empty,
                Description = plainDescription == "-" ? string.Empty : plainDescription,
                DiscountAmount = discountText == "-" ? string.Empty : discountText,
                ExpireDate = voucher.ExpireDate ?? DateTime.Today.AddDays(30),
                Point = voucher.Point ?? 0,
                Status = string.IsNullOrWhiteSpace(voucher.Status) ? "Active" : voucher.Status.Trim(),
                TnC = RewardsPageViewModel.GetPlainDescription(voucher.TnC) == "-"
                    ? string.Empty
                    : RewardsPageViewModel.GetPlainDescription(voucher.TnC)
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
                Status = model.Status,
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
