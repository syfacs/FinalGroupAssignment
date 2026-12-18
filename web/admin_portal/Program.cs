// Entry point for the LoyalMan Admin Portal (ASP.NET Core MVC).
var builder = WebApplication.CreateBuilder(args);

// Load local gitignored settings (API credentials and local Admin login account).
// Setting optional: true prevents startup errors if appsettings.Local.json does not exist yet.
builder.Configuration.AddJsonFile(
    "appsettings.Local.json",
    optional: true,
    reloadOnChange: true);

// Register MVC controllers and Razor views.
builder.Services.AddControllersWithViews();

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

// Enable authorization middleware (Cookie Authentication will be added in Step 2).
app.UseAuthorization();

// Serve static files from wwwroot/ (CSS, JS, Bootstrap, favicon).
app.MapStaticAssets();

// Configure the default MVC route pattern.
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();
