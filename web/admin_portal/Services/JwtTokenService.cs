using System.Text.Json;

namespace AdminPortal.Services;

/// <summary>
/// Manages fetching and caching the app-level JWT token from the Loyalty API.
/// Registered as a Singleton so all requests share the cached token safely.
/// </summary>
public class JwtTokenService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _configuration;
    private readonly SemaphoreSlim _tokenLock = new SemaphoreSlim(1, 1);
    private string? _cachedToken;

    // Initializes the service with IHttpClientFactory and app configuration.
    public JwtTokenService(IHttpClientFactory httpClientFactory, IConfiguration configuration)
    {
        _httpClientFactory = httpClientFactory;
        _configuration = configuration;
    }

    // Returns a valid JWT token from cache, or fetches a fresh one if missing or forced.
    public async Task<string> GetTokenAsync(bool forceRefresh = false)
    {
        // Fast path: return the cached token when no refresh is requested.
        if (!forceRefresh && !string.IsNullOrWhiteSpace(_cachedToken))
        {
            return _cachedToken;
        }

        // Wait for exclusive access so multiple concurrent requests do not refresh at the same time.
        await _tokenLock.WaitAsync();
        try
        {
            // Double-check the cache in case another request just refreshed the token.
            if (!forceRefresh && !string.IsNullOrWhiteSpace(_cachedToken))
            {
                return _cachedToken;
            }

            string newToken = await RequestNewTokenAsync();
            _cachedToken = newToken;
            return newToken;
        }
        finally
        {
            _tokenLock.Release();
        }
    }

    // Clears the currently cached token (useful when forcing re-authentication).
    public void ClearToken()
    {
        _cachedToken = null;
    }

    // Calls POST /api/JWTToken/Post?UserName=...&Password=... and extracts "SuccessToken".
    private async Task<string> RequestNewTokenAsync()
    {
        string userName = _configuration["LoyaltyApi:UserName"] ?? string.Empty;
        string password = _configuration["LoyaltyApi:Password"] ?? string.Empty;

        if (string.IsNullOrWhiteSpace(userName) || string.IsNullOrWhiteSpace(password))
        {
            throw new InvalidOperationException(
                "Loyalty API credentials are missing. Check LoyaltyApi:UserName and LoyaltyApi:Password in appsettings.Local.json.");
        }

        // Build query parameters safely using URL encoding.
        string encodedUser = Uri.EscapeDataString(userName);
        string encodedPass = Uri.EscapeDataString(password);
        string requestUrl = $"/api/JWTToken/Post?UserName={encodedUser}&Password={encodedPass}";

        // Use the plain named HttpClient (no JwtAuthHandler) to avoid infinite loops.
        HttpClient client = _httpClientFactory.CreateClient("JwtTokenClient");
        HttpResponseMessage response = await client.PostAsync(requestUrl, null);
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"JWT token endpoint returned HTTP {(int)response.StatusCode}.");
        }

        string? token = ExtractSuccessToken(responseBody);

        // Live API returns "No Token" when credentials are invalid or rejected.
        if (string.IsNullOrWhiteSpace(token) ||
            string.Equals(token.Trim(), "No Token", StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidOperationException(
                "Loyalty API rejected the app credentials (returned No Token).");
        }

        return token.Trim();
    }

    // Reads the "SuccessToken" field from the JSON response returned by /api/JWTToken/Post.
    private static string? ExtractSuccessToken(string responseBody)
    {
        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return null;
        }

        try
        {
            using JsonDocument document = JsonDocument.Parse(responseBody);

            if (document.RootElement.ValueKind == JsonValueKind.Object)
            {
                // Loop through properties case-insensitively to find SuccessToken.
                foreach (JsonProperty property in document.RootElement.EnumerateObject())
                {
                    if (string.Equals(property.Name, "SuccessToken", StringComparison.OrdinalIgnoreCase))
                    {
                        return property.Value.GetString();
                    }
                }
            }
            else if (document.RootElement.ValueKind == JsonValueKind.String)
            {
                return document.RootElement.GetString();
            }
        }
        catch (JsonException)
        {
            // Fallback in case the API ever returns a plain text token string.
            return responseBody.Trim().Trim('"');
        }

        return null;
    }
}
