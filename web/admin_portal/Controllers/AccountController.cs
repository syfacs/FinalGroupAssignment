using System.Security.Claims;
using AdminPortal.Models.ViewModels;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// Handles simple local Cookie Authentication (Login and Logout) for the Admin Portal.
/// Credentials are read from gitignored appsettings.Local.json (AdminAuth section).
/// </summary>
public class AccountController : Controller
{
    private readonly IConfiguration _configuration;

    // Initializes the controller with app configuration to read AdminAuth settings.
    public AccountController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    // Displays the Admin Login page (or redirects to Dashboard if already signed in).
    [HttpGet]
    [AllowAnonymous]
    public IActionResult Login(string? returnUrl = null)
    {
        if (User.Identity?.IsAuthenticated == true)
        {
            return RedirectToAction("Index", "Members");
        }

        LoginViewModel model = new LoginViewModel
        {
            ReturnUrl = returnUrl
        };

        return View(model);
    }

    // Validates the submitted admin credentials and creates the authentication cookie.
    [HttpPost]
    [AllowAnonymous]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Login(LoginViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        // Read expected local admin credentials from appsettings.Local.json.
        string expectedUser = _configuration["AdminAuth:UserName"] ?? string.Empty;
        string expectedPassword = _configuration["AdminAuth:Password"] ?? string.Empty;
        string displayName = _configuration["AdminAuth:DisplayName"] ?? "Admin";

        if (string.IsNullOrWhiteSpace(expectedUser) || string.IsNullOrWhiteSpace(expectedPassword))
        {
            ModelState.AddModelError(
                string.Empty,
                "Admin login is not configured. Please check AdminAuth in appsettings.Local.json.");
            return View(model);
        }

        // Compare username (case-insensitive) and password (case-sensitive).
        bool isUserMatch = string.Equals(model.UserName.Trim(), expectedUser, StringComparison.OrdinalIgnoreCase);
        bool isPasswordMatch = string.Equals(model.Password, expectedPassword, StringComparison.Ordinal);

        if (!isUserMatch || !isPasswordMatch)
        {
            ModelState.AddModelError(string.Empty, "Invalid username or password.");
            return View(model);
        }

        // Build claims for the signed-in admin cookie.
        List<Claim> claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, displayName),
            new Claim(ClaimTypes.Role, "Admin")
        };

        ClaimsIdentity identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        ClaimsPrincipal principal = new ClaimsPrincipal(identity);

        AuthenticationProperties authProperties = new AuthenticationProperties
        {
            IsPersistent = true,
            ExpiresUtc = DateTimeOffset.UtcNow.AddHours(8)
        };

        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            principal,
            authProperties);

        TempData["SuccessMessage"] = $"Welcome back, {displayName}!";

        // Redirect safely to ReturnUrl only if it belongs to this site (prevents open redirect attacks).
        if (!string.IsNullOrWhiteSpace(model.ReturnUrl) && Url.IsLocalUrl(model.ReturnUrl))
        {
            return Redirect(model.ReturnUrl);
        }

        return RedirectToAction("Index", "Members");
    }

    // Signs the admin out by clearing the authentication cookie and redirecting to Login.
    [HttpPost]
    [Authorize]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        TempData["SuccessMessage"] = "You have been logged out.";
        return RedirectToAction(nameof(Login));
    }
}
