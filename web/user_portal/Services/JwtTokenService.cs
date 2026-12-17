using System.Text.Json;
using LoyalMan.UserPortal.Models;
using Microsoft.Extensions.Options;

namespace LoyalMan.UserPortal.Services;

public class JwtTokenService
{
    private static readonly JsonSerializerOptions JsonOptions = new() { PropertyNameCaseInsensitive = true };

    private readonly IHttpClientFactory _httpClientFactory;
    private readonly ApiSettings _settings;
    private readonly SemaphoreSlim _lock = new(1, 1);
    private string? _cachedToken;

    public JwtTokenService(IHttpClientFactory httpClientFactory, IOptions<ApiSettings> settings)
    {
        _httpClientFactory = httpClientFactory;
        _settings = settings.Value;
    }

    public async Task<string> GetTokenAsync(bool forceRefresh = false, CancellationToken ct = default)
    {
        if (!forceRefresh && !string.IsNullOrWhiteSpace(_cachedToken))
        {
            return _cachedToken;
        }

        await _lock.WaitAsync(ct);
        try
        {
            if (!forceRefresh && !string.IsNullOrWhiteSpace(_cachedToken))
            {
                return _cachedToken;
            }

            if (string.IsNullOrWhiteSpace(_settings.JwtUserName) || string.IsNullOrWhiteSpace(_settings.JwtPassword))
            {
                throw new InvalidOperationException(
                    "Missing ApiSettings:JwtUserName or ApiSettings:JwtPassword. Configure them in appsettings.Local.json.");
            }

            var client = _httpClientFactory.CreateClient("JwtClient");
            var url = $"api/JWTToken/Post?UserName={Uri.EscapeDataString(_settings.JwtUserName)}&Password={Uri.EscapeDataString(_settings.JwtPassword)}";

            using var response = await client.PostAsync(url, null, ct);
            var body = await response.Content.ReadAsStringAsync(ct);

            if (!response.IsSuccessStatusCode)
            {
                throw new HttpRequestException($"Failed to acquire API JWT token ({(int)response.StatusCode}): {body}");
            }

            var parsed = JsonSerializer.Deserialize<JwtTokenResponse>(body, JsonOptions);
            var token = parsed?.SuccessToken?.Trim();

            if (string.IsNullOrWhiteSpace(token))
            {
                throw new InvalidOperationException("JWT token endpoint succeeded but did not return SuccessToken.");
            }

            _cachedToken = token;
            return _cachedToken;
        }
        finally
        {
            _lock.Release();
        }
    }
}
