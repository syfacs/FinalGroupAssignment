namespace LoyalMan.UserPortal.Models;

public class ApiSettings
{
    public string BaseUrl { get; set; } = "https://xcodeappapi.xcode.com.my";
    public string JwtUserName { get; set; } = string.Empty;
    public string JwtPassword { get; set; } = string.Empty;
}
