using System.Diagnostics;
using System.Globalization;
using System.Security.Claims;
using LoyalMan.UserPortal.Models;
using LoyalMan.UserPortal.Models.ViewModels;
using LoyalMan.UserPortal.Services;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LoyalMan.UserPortal.Controllers;

[Authorize]
public class HomeController : Controller
{
    private readonly LoyaltyApiService _api;

    public HomeController(LoyaltyApiService api)
    {
        _api = api;
    }

    [HttpGet]
    public async Task<IActionResult> Index(CancellationToken ct = default)
    {
        var phoneNumber = User.FindFirstValue("PhoneNumber");
        if (string.IsNullOrWhiteSpace(phoneNumber))
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Login", "Auth");
        }

        var vm = new DashboardViewModel
        {
            CustomerName = User.Identity?.Name ?? "Member",
            PhoneNumber = phoneNumber
        };

        try
        {
            var detailsTask = _api.GetMemberDetailsAsync(phoneNumber, ct);
            var historyTask = _api.GetTransactionHistoryAsync(phoneNumber, ct);
            var rewardsTask = _api.GetRewardsAsync(ct);

            await Task.WhenAll(detailsTask, historyTask, rewardsTask);

            var detailsResult = detailsTask.Result;
            var historyResult = historyTask.Result;
            var rewardsResult = rewardsTask.Result;

            var errors = new List<string>();

            if (detailsResult.Success && detailsResult.Data is not null)
            {
                vm.CustomerName = detailsResult.Data.Name ?? vm.CustomerName;
                vm.Points = detailsResult.Data.Point ?? 0;
                vm.Tier = detailsResult.Data.Tier;
            }
            else if (!string.IsNullOrWhiteSpace(detailsResult.ErrorMessage))
            {
                errors.Add(detailsResult.ErrorMessage);
            }

            if (historyResult.Success && historyResult.Data is not null)
            {
                vm.Transactions = historyResult.Data;
            }
            else if (!string.IsNullOrWhiteSpace(historyResult.ErrorMessage))
            {
                errors.Add(historyResult.ErrorMessage);
            }

            var rewards = rewardsResult.Success && rewardsResult.Data is not null
                ? rewardsResult.Data
                : [];

            if (!rewardsResult.Success && !string.IsNullOrWhiteSpace(rewardsResult.ErrorMessage))
            {
                errors.Add(rewardsResult.ErrorMessage);
            }

            var (groups, filters) = DashboardViewModel.BuildRewardGroups(rewards);
            vm.RewardGroups = groups;
            vm.RewardFilters = filters;
            vm.TotalRewardsCount = rewards.Count;

            if (errors.Count > 0)
            {
                vm.ErrorMessage = string.Join(" ", errors);
            }
        }
        catch (Exception ex)
        {
            vm.ErrorMessage = $"Unable to load your latest loyalty data: {ex.Message}";
            var (groups, filters) = DashboardViewModel.BuildRewardGroups([]);
            vm.RewardGroups = groups;
            vm.RewardFilters = filters;
        }

        return View(vm);
    }

    [HttpGet("/Profile")]
    public async Task<IActionResult> Profile(CancellationToken ct = default)
    {
        var phoneNumber = User.FindFirstValue("PhoneNumber");
        if (string.IsNullOrWhiteSpace(phoneNumber))
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Login", "Auth");
        }

        var vm = new EditProfileViewModel
        {
            Name = User.Identity?.Name ?? string.Empty,
            Email = User.FindFirstValue(ClaimTypes.Email) ?? string.Empty,
            PhoneNumber = phoneNumber
        };

        try
        {
            var result = await _api.GetMemberDetailsAsync(phoneNumber, ct);
            if (result.Success && result.Data is not null)
            {
                vm.Name = result.Data.Name ?? vm.Name;
                vm.Email = result.Data.Email ?? vm.Email;
                vm.Birthday = FormatDateForInput(result.Data.BirthDate);
                vm.Tier = result.Data.Tier;
                vm.Points = result.Data.Point ?? 0;
                vm.ExistingImageByte = result.Data.ImageByte;
            }
            else if (!string.IsNullOrWhiteSpace(result.ErrorMessage))
            {
                TempData["ErrorMessage"] = result.ErrorMessage;
            }
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Unable to load profile details: {ex.Message}";
        }

        return View(vm);
    }

    [HttpPost("/Profile")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Profile(EditProfileViewModel model, CancellationToken ct = default)
    {
        var phoneNumber = User.FindFirstValue("PhoneNumber");
        if (string.IsNullOrWhiteSpace(phoneNumber))
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Login", "Auth");
        }

        model.PhoneNumber = phoneNumber;

        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            var result = await _api.EditProfileAsync(
                phoneNumber,
                model.Name,
                model.Email,
                model.Birthday,
                model.ExistingImageByte,
                ct);

            if (!result.Success)
            {
                ModelState.AddModelError(string.Empty, result.ErrorMessage ?? "Could not update profile.");
                return View(model);
            }

            // Refresh cookie claims so navbar and dashboard reflect updated name and email immediately.
            var claims = new List<Claim>
            {
                new(ClaimTypes.Name, model.Name.Trim()),
                new(ClaimTypes.Email, model.Email.Trim()),
                new("PhoneNumber", phoneNumber),
                new("UserId", User.FindFirstValue("UserId") ?? string.Empty)
            };

            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(identity),
                new AuthenticationProperties { IsPersistent = true });

            TempData["SuccessMessage"] = "Profile updated successfully.";
            return RedirectToAction(nameof(Profile));
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to save profile changes: {ex.Message}");
            return View(model);
        }
    }

    [AllowAnonymous]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }

    private static string? FormatDateForInput(string? rawDate)
    {
        if (string.IsNullOrWhiteSpace(rawDate))
        {
            return null;
        }

        var formats = new[]
        {
            "yyyy-MM-dd",
            "dd/MM/yyyy",
            "MM/dd/yyyy",
            "dd-MM-yyyy",
            "yyyy/MM/dd",
            "yyyy-MM-ddTHH:mm:ss"
        };

        if (DateTime.TryParseExact(rawDate.Trim(), formats, CultureInfo.InvariantCulture, DateTimeStyles.None, out var exact))
        {
            return exact.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        }

        if (DateTime.TryParse(rawDate.Trim(), CultureInfo.InvariantCulture, DateTimeStyles.None, out var parsed))
        {
            return parsed.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        }

        return rawDate.Trim();
    }
}
