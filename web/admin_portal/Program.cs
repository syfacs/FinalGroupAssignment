using AdminPortal.Services;
using Microsoft.AspNetCore.Authentication.Cookies;

// Entry point for the LoyalMan Admin Portal (ASP.NET Core MVC).
var builder = WebApplication.CreateBuilder(args);

// Load local gitignored settings (API credentials and local Admin login account).
// Setting optional: true prevents startup errors if appsettings.Local.json does not exist yet.
builder.Configuration.AddJsonFile(
    "appsettings.Local.json",
    optional: true,
    reloadOnChange: true);

// Read the shared Loyalty API base URL (falls back to the assignment API host).
string apiBaseUrl = builder.Configuration["LoyaltyApi:BaseUrl"] ?? "https://xcodeappapi.xcode.com.my";

// Register MVC controllers and Razor views.
builder.Services.AddControllersWithViews();

// Configure simple local Cookie Authentication for Admin Login / Logout.
builder.Services
    .AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/Account/Login";
        options.LogoutPath = "/Account/Logout";
        options.AccessDeniedPath = "/Account/Login";
        options.ExpireTimeSpan = TimeSpan.FromHours(8);
        options.SlidingExpiration = true;
    });

// Plain HttpClient used ONLY by JwtTokenService to call /api/JWTToken/Post without triggering JwtAuthHandler.
builder.Services.AddHttpClient("JwtTokenClient", client =>
{
    client.BaseAddress = new Uri(apiBaseUrl);
    client.Timeout = TimeSpan.FromSeconds(30);
});

// Singleton token cache + Transient DelegatingHandler for automatic Bearer injection & 401 retry once.
builder.Services.AddSingleton<JwtTokenService>();
builder.Services.AddTransient<JwtAuthHandler>();

// Typed HttpClient for all Loyalty API calls in Steps 3–6, automatically protected by JwtAuthHandler.
builder.Services
    .AddHttpClient<LoyaltyApiClient>(client =>
    {
        client.BaseAddress = new Uri(apiBaseUrl);
        client.Timeout = TimeSpan.FromSeconds(30);
    })
    .AddHttpMessageHandler<JwtAuthHandler>();

var app = builder.Build();

// Configure error handling and HTTPS security for non-development environments.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

// Redirect HTTP requests to HTTPS and enable endpoint routing.
app.UseHttpsRedirection();
app.UseRouting();

// Enable Cookie Authentication BEFORE Authorization so HttpContext.User is populated first.
app.UseAuthentication();
app.UseAuthorization();

// Serve static files from wwwroot/ (CSS, JS, Bootstrap, favicon).
app.MapStaticAssets();

// Configure the default MVC route pattern.
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();
