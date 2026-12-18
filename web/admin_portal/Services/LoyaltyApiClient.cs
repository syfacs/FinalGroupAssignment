using System.Text.Json;

namespace AdminPortal.Services;

/// <summary>
/// Typed HttpClient for calling the shared LoyalMan backend API.
/// JWT Bearer headers and 401 retries are handled automatically by JwtAuthHandler.
/// Endpoint methods for Members (A1), Point Records (A2), Vouchers (A3), and Rewards (A4)
/// will be added here in Steps 3–6.
/// </summary>
public class LoyaltyApiClient
{
    private readonly HttpClient _httpClient;

    // Shared JSON options that ignore property name casing differences from the API.
    private static readonly JsonSerializerOptions JsonOptions = new JsonSerializerOptions
    {
        PropertyNameCaseInsensitive = true
    };

    // Initializes the client with the configured HttpClient instance from DI.
    public LoyaltyApiClient(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    // Exposes the configured base URL for diagnostic/reference use if needed.
    public string GetBaseUrl()
    {
        return _httpClient.BaseAddress?.ToString() ?? string.Empty;
    }
}
