using System.Diagnostics;
using AdminPortal.Models;
using AdminPortal.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Controllers;

/// <summary>
/// Admin Dashboard controller (protected by Cookie Authentication).
/// </summary>
[Authorize]
public class HomeController : Controller
{
    private readonly JwtTokenService _jwtTokenService;

    // Initializes the controller with JwtTokenService so Step 2 can verify API token acquisition.
    public HomeController(JwtTokenService jwtTokenService)
    {
        _jwtTokenService = jwtTokenService;
    }

    // Displays the Admin Portal Dashboard overview.
    [HttpGet]
    public IActionResult Index()
    {
        return View();
    }

    // Requests a fresh app JWT token from /api/JWTToken/Post to verify live API connectivity.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> TestApiToken()
    {
        try
        {
            string token = await _jwtTokenService.GetTokenAsync(forceRefresh: true);
            TempData["SuccessMessage"] =
                $"API connection OK! Received fresh JWT token ({token.Length} characters).";
        }
        catch (Exception ex)
        {
            TempData["ErrorMessage"] = $"API token test failed: {ex.Message}";
        }

        return RedirectToAction(nameof(Index));
    }

    // Displays the default error page without requiring authentication.
    [AllowAnonymous]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
