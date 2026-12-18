using AdminPortal.Models.Api;
using AdminPortal.Models.ViewModels;
using AdminPortal.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// A1 — Manage Members: list all members, search by name or phone, add member, and edit member.
/// </summary>
[Authorize]
public class MembersController : Controller
{
    private readonly LoyaltyApiClient _apiClient;

    // Initializes the controller with the typed LoyaltyApiClient.
    public MembersController(LoyaltyApiClient apiClient)
    {
        _apiClient = apiClient;
    }

    // Displays the member list table with optional search filtering by name or phone number.
    [HttpGet]
    public async Task<IActionResult> Index(string? search)
    {
        MemberListViewModel viewModel = new MemberListViewModel
        {
            SearchQuery = search?.Trim()
        };

        try
        {
            List<MemberDto> allMembers = await _apiClient.GetAllMembersAsync();
            viewModel.TotalCount = allMembers.Count;

            // Show newest members first so newly created records appear at the top.
            allMembers.Sort((a, b) => b.Id.CompareTo(a.Id));

            // Filter by member Name or PhoneNumber when a search query is entered.
            if (!string.IsNullOrWhiteSpace(viewModel.SearchQuery))
            {
                List<MemberDto> filteredMembers = new List<MemberDto>();
                string keyword = viewModel.SearchQuery;

                foreach (MemberDto member in allMembers)
                {
                    bool matchesName = !string.IsNullOrEmpty(member.Name)
                        && member.Name.Contains(keyword, StringComparison.OrdinalIgnoreCase);

                    bool matchesPhone = !string.IsNullOrEmpty(member.PhoneNumber)
                        && member.PhoneNumber.Contains(keyword, StringComparison.OrdinalIgnoreCase);

                    if (matchesName || matchesPhone)
                    {
                        filteredMembers.Add(member);
                    }
                }

                viewModel.Members = filteredMembers;
            }
            else
            {
                viewModel.Members = allMembers;
            }
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load members: {ex.Message}";
        }

        return View(viewModel);
    }

    // Displays the empty Add Member form.
    [HttpGet]
    public IActionResult Create()
    {
        MemberFormViewModel model = new MemberFormViewModel
        {
            AccountStatus = "Active",
            Tier = "Bronze"
        };

        return View(model);
    }

    // Validates and submits a new member to POST /api/ManageMember/CreateMember.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(MemberFormViewModel model)
    {
        // Require a password when adding a new member.
        if (string.IsNullOrWhiteSpace(model.Password))
        {
            ModelState.AddModelError(nameof(model.Password), "Please enter a password for the new member.");
        }

        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            // Map form fields to the exact Swagger "NewMember" JSON payload.
            CreateMemberRequest payload = new CreateMemberRequest
            {
                Id = 0,
                Name = model.Name.Trim(),
                Email = model.Email.Trim(),
                PhoneNumber = model.PhoneNumber.Trim(),
                BirthDate = string.IsNullOrWhiteSpace(model.BirthDate) ? "" : model.BirthDate.Trim(),
                Password = model.Password!.Trim(),
                Tier = string.IsNullOrWhiteSpace(model.Tier) ? "Bronze" : model.Tier.Trim(),
                AccountStatus = model.AccountStatus,
                ReferralBy = "",
                Image = "",
                ImageByte = "",
                EmailSubcribe = "True",
                NotificationStatus = "True",
                DeviceId = ""
            };

            await _apiClient.CreateMemberAsync(payload);
            TempData["SuccessMessage"] = "Member added.";
            return RedirectToAction(nameof(Index));
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to add member: {ex.Message}");
            return View(model);
        }
    }

    // Loads an existing member by ID and displays the Edit Member form.
    [HttpGet]
    public async Task<IActionResult> Edit(int id)
    {
        try
        {
            MemberDto? member = await _apiClient.FindMemberByIdAsync(id);
            if (member == null || member.Id <= 0)
            {
                TempData["ErrorMessage"] = "Member not found.";
                return RedirectToAction(nameof(Index));
            }

            MemberFormViewModel model = new MemberFormViewModel
            {
                Id = member.Id,
                Name = member.Name ?? string.Empty,
                Email = member.Email ?? string.Empty,
                PhoneNumber = member.PhoneNumber ?? string.Empty,
                BirthDate = FormatBirthDateForInput(member.BirthDate),
                Password = string.Empty, // Leave blank unless the admin wants to change it.
                Tier = member.Tier ?? string.Empty,
                AccountStatus = MemberListViewModel.IsActiveStatus(member.AccountStatus) ? "Active" : "Inactive"
            };

            return View(model);
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"Could not load member details: {ex.Message}";
            return RedirectToAction(nameof(Index));
        }
    }

    // Preserves non-edited member fields and submits updates to POST /api/ManageMember/EditMember.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(MemberFormViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            // Fetch the current record first so hidden fields (UserId, Password, RegisterTime) are preserved.
            MemberDto? existing = await _apiClient.FindMemberByIdAsync(model.Id);
            if (existing == null || existing.Id <= 0)
            {
                TempData["ErrorMessage"] = "Member not found.";
                return RedirectToAction(nameof(Index));
            }

            // Keep the existing password unless the admin typed a new password.
            string passwordToSave = string.IsNullOrWhiteSpace(model.Password)
                ? (existing.Password ?? string.Empty)
                : model.Password.Trim();

            EditMemberRequest payload = new EditMemberRequest
            {
                Id = existing.Id,
                UserId = existing.UserId ?? string.Empty,
                Name = model.Name.Trim(),
                Email = model.Email.Trim(),
                PhoneNumber = model.PhoneNumber.Trim(),
                BirthDate = string.IsNullOrWhiteSpace(model.BirthDate) ? (existing.BirthDate ?? "") : model.BirthDate.Trim(),
                ReferralCode = existing.ReferralCode ?? string.Empty,
                ReferralBy = existing.ReferralBy ?? string.Empty,
                Password = passwordToSave,
                Tier = string.IsNullOrWhiteSpace(model.Tier) ? (existing.Tier ?? "Bronze") : model.Tier.Trim(),
                Image = existing.Image ?? string.Empty,
                ImageByte = existing.ImageByte ?? string.Empty,
                FirstLogin = existing.FirstLogin ?? string.Empty,
                EmailSubcribe = existing.EmailSubcribe ?? "True",
                NotificationStatus = existing.NotificationStatus ?? "True",
                AccountStatus = model.AccountStatus,
                RegisterTime = existing.RegisterTime ?? DateTime.UtcNow,
                DeviceId = existing.DeviceId ?? string.Empty
            };

            await _apiClient.EditMemberAsync(payload);
            TempData["SuccessMessage"] = "Member updated.";
            return RedirectToAction(nameof(Index));
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to update member: {ex.Message}");
            return View(model);
        }
    }

    // Converts a stored BirthDate string into yyyy-MM-dd when valid so HTML date inputs display it cleanly.
    private static string FormatBirthDateForInput(string? rawBirthDate)
    {
        if (string.IsNullOrWhiteSpace(rawBirthDate))
        {
            return string.Empty;
        }

        if (DateTime.TryParse(rawBirthDate, out DateTime parsedDate))
        {
            return parsedDate.ToString("yyyy-MM-dd");
        }

        return rawBirthDate.Trim();
    }
}
