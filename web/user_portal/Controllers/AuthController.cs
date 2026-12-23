using System.Security.Claims;
using LoyalMan.UserPortal.Models.ViewModels;
using LoyalMan.UserPortal.Services;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;

namespace LoyalMan.UserPortal.Controllers;

public class AuthController : Controller
{
    private readonly LoyaltyApiService _api;

    public AuthController(LoyaltyApiService api)
    {
        _api = api;
    }

    [HttpGet]
    public IActionResult Login(string? returnUrl = null)
    {
        if (User.Identity?.IsAuthenticated == true)
        {
            return RedirectToAction("Index", "Home");
        }

        ViewData["ReturnUrl"] = returnUrl;
        return View(new LoginViewModel());
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Login(LoginViewModel model, string? returnUrl = null, CancellationToken ct = default)
    {
        ViewData["ReturnUrl"] = returnUrl;

        if (!ModelState.IsValid)
        {
            return View(model);
        }

        try
        {
            var result = await _api.LoginAsync(model.EmailOrPhone, model.Password, ct);
            if (!result.Success || result.Data is null)
            {
                ModelState.AddModelError(string.Empty, result.ErrorMessage ?? "Invalid email, phone number or password.");
                return View(model);
            }

            var member = result.Data;
            var claims = new List<Claim>
            {
                new(ClaimTypes.Name, member.Name ?? "Member"),
                new(ClaimTypes.Email, member.Email ?? string.Empty),
                new("PhoneNumber", member.PhoneNumber ?? string.Empty),
                new("UserId", member.UserId ?? string.Empty)
            };

            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            var principal = new ClaimsPrincipal(identity);

            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                principal,
                new AuthenticationProperties { IsPersistent = true });

            if (!string.IsNullOrWhiteSpace(returnUrl) && Url.IsLocalUrl(returnUrl))
            {
                return Redirect(returnUrl);
            }

            return RedirectToAction("Index", "Home");
        }
        catch (Exception ex)
        {
            ModelState.AddModelError(string.Empty, $"Unable to sign in right now: {ex.Message}");
            return View(model);
        }
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        TempData["SuccessMessage"] = "You have logged out.";
        return RedirectToAction(nameof(Login));
    }
}
