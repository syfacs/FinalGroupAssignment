using System.Text;
using System.Text.Json;
using LoyalMan.UserPortal.Models;
using LoyalMan.UserPortal.Models.ViewModels;
using Microsoft.Extensions.Options;

namespace LoyalMan.UserPortal.Services;

public class LoyaltyApiService
{
    private static readonly JsonSerializerOptions ReadJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    // Keep PascalCase property names to match the pre-built API schemas.
    private static readonly JsonSerializerOptions WriteJsonOptions = new()
    {
        PropertyNamingPolicy = null
    };

    private readonly HttpClient _httpClient;
    private readonly string _baseUrl;

    public LoyaltyApiService(HttpClient httpClient, IOptions<ApiSettings> settings)
    {
        _httpClient = httpClient;
        _baseUrl = settings.Value.BaseUrl.TrimEnd('/');
    }

    // Logs in with an email or phone number and returns the member's details
    public async Task<ApiResult<MemberDetailsDto>> LoginAsync(
        string emailOrPhone,
        string password,
        CancellationToken ct = default)
    {
        const string invalidLogin = "Invalid email, phone number or password.";

        // The API only checks a password against an email, so a phone number is looked up first
        var trimmedEmail = emailOrPhone.Trim();
        string? expectedPhone = null;
        if (!trimmedEmail.Contains('@'))
        {
            var typedPhone = trimmedEmail.Replace(" ", "").Replace("-", "");
            var owner = await FindMemberByPhoneAsync(typedPhone, ct);
            if (string.IsNullOrWhiteSpace(owner?.Email) || string.IsNullOrWhiteSpace(owner.PhoneNumber))
            {
                return new ApiResult<MemberDetailsDto>(false, ErrorMessage: invalidLogin);
            }

            trimmedEmail = owner.Email.Trim();
            expectedPhone = owner.PhoneNumber;
        }

        var payload = new { Email = trimmedEmail, Password = password };

        using var response = await PostJsonAsync("api/MemberLogin/CheckEmailPassword", payload, ct);
        var raw = (await response.Content.ReadAsStringAsync(ct)).Trim();

        if (!response.IsSuccessStatusCode)
        {
            var message = ExtractErrorMessage(raw, invalidLogin);
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: message);
        }

        var unquoted = UnquoteJsonString(raw);
        if (LooksLikeFailureResponse(unquoted))
        {
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: unquoted);
        }

        string? phoneNumber = TryExtractPhoneNumber(raw);

        // Only a correct password returns the member, so no phone number means the login failed
        if (string.IsNullOrWhiteSpace(phoneNumber))
        {
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: invalidLogin);
        }

        // Two accounts can share one email, so make sure this is the phone number that was typed
        if (expectedPhone is not null && phoneNumber != expectedPhone)
        {
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: invalidLogin);
        }

        var details = await GetMemberDetailsAsync(phoneNumber, ct);
        if (!details.Success || details.Data is null)
        {
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: details.ErrorMessage ?? "Could not load your account details.");
        }

        return details;
    }

    public async Task<ApiResult<MemberDetailsDto>> GetMemberDetailsAsync(
        string phoneNumber,
        CancellationToken ct = default)
    {
        using var response = await PostJsonAsync("api/MemberDetails/GetMemberDetails", new { PhoneNumber = phoneNumber }, ct);
        var raw = await response.Content.ReadAsStringAsync(ct);

        if (!response.IsSuccessStatusCode)
        {
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: ExtractErrorMessage(raw, "Unable to fetch member points."));
        }

        var details = JsonSerializer.Deserialize<MemberDetailsDto>(raw, ReadJsonOptions);
        if (details is null)
        {
            return new ApiResult<MemberDetailsDto>(false, ErrorMessage: "Member profile was empty.");
        }

        return new ApiResult<MemberDetailsDto>(true, details);
    }

    public async Task<ApiResult<List<TransactionItemViewModel>>> GetTransactionHistoryAsync(
        string phoneNumber,
        CancellationToken ct = default)
    {
        using var response = await PostJsonAsync("api/History/GetAllRecordByPhoneNumber", new { PhoneNumber = phoneNumber }, ct);
        var raw = await response.Content.ReadAsStringAsync(ct);

        if (!response.IsSuccessStatusCode)
        {
            return new ApiResult<List<TransactionItemViewModel>>(false, ErrorMessage: ExtractErrorMessage(raw, "Unable to fetch transaction history."));
        }

        if (string.IsNullOrWhiteSpace(raw) || raw.Trim() == "null")
        {
            return new ApiResult<List<TransactionItemViewModel>>(true, []);
        }

        var records = JsonSerializer.Deserialize<List<HistoryRecordDto>>(raw, ReadJsonOptions) ?? [];

        // API returns records oldest-first; sort descending so newest transactions appear first.
        var items = records
            .OrderByDescending(r => r.DateTime)
            .ThenByDescending(r => r.Id)
            .Select(r => new TransactionItemViewModel
            {
                Date = r.DateTime,
                Description = !string.IsNullOrWhiteSpace(r.Description)
                    ? r.Description.Trim()
                    : (!string.IsNullOrWhiteSpace(r.Type) ? r.Type.Trim() : "Loyalty transaction"),
                Type = r.Type?.Trim(),
                Points = r.Point,
                Amount = r.Amount
            })
            .ToList();

        return new ApiResult<List<TransactionItemViewModel>>(true, items);
    }

    public async Task<ApiResult<List<RewardItemViewModel>>> GetRewardsAsync(CancellationToken ct = default)
    {
        using var response = await _httpClient.GetAsync("api/MemberReward/GetRewards", ct);
        var raw = await response.Content.ReadAsStringAsync(ct);

        if (!response.IsSuccessStatusCode)
        {
            return new ApiResult<List<RewardItemViewModel>>(false, ErrorMessage: ExtractErrorMessage(raw, "Unable to load rewards."));
        }

        if (string.IsNullOrWhiteSpace(raw) || raw.Trim() == "null")
        {
            return new ApiResult<List<RewardItemViewModel>>(true, []);
        }

        var rewards = JsonSerializer.Deserialize<List<RewardDto>>(raw, ReadJsonOptions) ?? [];

        var items = rewards.Select(r => new RewardItemViewModel
        {
            Id = r.Id,
            Name = !string.IsNullOrWhiteSpace(r.Name) ? r.Name.Trim() : (r.Title?.Trim() ?? "Reward"),
            Subtitle = !string.IsNullOrWhiteSpace(r.SubTitle) && !string.Equals(r.SubTitle.Trim(), r.Name?.Trim(), StringComparison.OrdinalIgnoreCase)
                ? r.SubTitle.Trim()
                : (!string.IsNullOrWhiteSpace(r.Title) && !string.Equals(r.Title.Trim(), r.Name?.Trim(), StringComparison.OrdinalIgnoreCase)
                    ? r.Title.Trim()
                    : null),
            PointsNeeded = r.Point ?? 0,
            Status = NormalizeRewardStatus(r.Status, r.ExpireDate),
            ExpireDate = r.ExpireDate,
            ImageUrl = ResolveRewardImageUrl(r.Image, r.ImageByte)
        }).ToList();

        return new ApiResult<List<RewardItemViewModel>>(true, items);
    }

    public async Task<ApiResult<bool>> EditProfileAsync(
        string phoneNumber,
        string name,
        string email,
        string? birthday,
        string? existingImageByte,
        CancellationToken ct = default)
    {
        // MemberEditProfile expects UserName and Birthday (unlike MemberDetails' Name and BirthDate).
        var payload = new MemberEditRequest
        {
            PhoneNumber = phoneNumber,
            UserName = name.Trim(),
            Email = email.Trim(),
            ImageByte = existingImageByte ?? string.Empty,
            Birthday = birthday?.Trim() ?? string.Empty
        };

        using var response = await PostJsonAsync("api/MemberAccount/MemberEditProfile", payload, ct);
        var raw = (await response.Content.ReadAsStringAsync(ct)).Trim();

        if (!response.IsSuccessStatusCode)
        {
            return new ApiResult<bool>(false, ErrorMessage: ExtractErrorMessage(raw, "Failed to update profile."));
        }

        var unquoted = UnquoteJsonString(raw);
        if (LooksLikeFailureResponse(unquoted))
        {
            return new ApiResult<bool>(false, ErrorMessage: unquoted);
        }

        return new ApiResult<bool>(true, true);
    }

    // Finds the member who owns a phone number, or null when there is none
    private async Task<MemberSummaryDto?> FindMemberByPhoneAsync(string phoneNumber, CancellationToken ct)
    {
        using var response = await PostJsonAsync("api/ManageMember/FindMemberByPhone", new { PhoneNumber = phoneNumber }, ct);
        var raw = (await response.Content.ReadAsStringAsync(ct)).Trim();

        // The API answers with plain text such as "Member Not Found" when nobody has this number
        if (!response.IsSuccessStatusCode || !raw.StartsWith('{'))
        {
            return null;
        }

        return JsonSerializer.Deserialize<MemberSummaryDto>(raw, ReadJsonOptions);
    }

    private Task<HttpResponseMessage> PostJsonAsync<T>(string relativeUrl, T body, CancellationToken ct)
    {
        var json = JsonSerializer.Serialize(body, WriteJsonOptions);
        var content = new StringContent(json, Encoding.UTF8, "application/json");
        return _httpClient.PostAsync(relativeUrl, content, ct);
    }

    private string? ResolveRewardImageUrl(string? image, string? imageByte)
    {
        if (!string.IsNullOrWhiteSpace(imageByte))
        {
            var trimmed = imageByte.Trim();
            return trimmed.StartsWith("data:", StringComparison.OrdinalIgnoreCase)
                ? trimmed
                : $"data:image/jpeg;base64,{trimmed}";
        }

        if (string.IsNullOrWhiteSpace(image))
        {
            return null;
        }

        var file = image.Trim();
        if (file.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
            file.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
        {
            return file;
        }

        // Reward filenames are hosted directly at the API root (e.g. https://xcodeappapi.xcode.com.my/{guid}.jpg).
        return $"{_baseUrl}/{file.TrimStart('/')}";
    }

    private static string NormalizeRewardStatus(string? rawStatus, DateTime? expireDate)
    {
        if (!string.IsNullOrWhiteSpace(rawStatus))
        {
            var trimmed = rawStatus.Trim();
            if (trimmed.Equals("active", StringComparison.OrdinalIgnoreCase))
            {
                return "Active";
            }

            if (trimmed.Equals("expired", StringComparison.OrdinalIgnoreCase))
            {
                return "Expired";
            }

            return char.ToUpperInvariant(trimmed[0]) + trimmed[1..];
        }

        if (expireDate.HasValue && expireDate.Value < DateTime.Now)
        {
            return "Expired";
        }

        return "Active";
    }

    private static string? TryExtractPhoneNumber(string raw)
    {
        if (string.IsNullOrWhiteSpace(raw) || !raw.StartsWith('{'))
        {
            return null;
        }

        try
        {
            using var doc = JsonDocument.Parse(raw);
            foreach (var prop in doc.RootElement.EnumerateObject())
            {
                if (prop.Name.Equals("PhoneNumber", StringComparison.OrdinalIgnoreCase) &&
                    prop.Value.ValueKind == JsonValueKind.String)
                {
                    return prop.Value.GetString();
                }
            }
        }
        catch (JsonException)
        {
        }

        return null;
    }

    private static string UnquoteJsonString(string raw)
    {
        if (raw.Length >= 2 && raw.StartsWith('"') && raw.EndsWith('"'))
        {
            try
            {
                return JsonSerializer.Deserialize<string>(raw) ?? raw;
            }
            catch (JsonException)
            {
                return raw.Trim('"');
            }
        }

        return raw;
    }

    private static bool LooksLikeFailureResponse(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return false;
        }

        if (text.StartsWith('{') || text.StartsWith('['))
        {
            return false;
        }

        var lower = text.ToLowerInvariant();
        return lower == "false"
            || lower.Contains("invalid")
            || lower.Contains("wrong")
            || lower.Contains("incorrect")
            || lower.Contains("not found")
            || lower.Contains("failed");
    }

    private static string ExtractErrorMessage(string raw, string fallback)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return fallback;
        }

        var cleaned = UnquoteJsonString(raw.Trim());
        if (cleaned.StartsWith('{'))
        {
            try
            {
                using var doc = JsonDocument.Parse(cleaned);
                foreach (var key in new[] { "message", "Message", "error", "Error", "title", "Title" })
                {
                    if (doc.RootElement.TryGetProperty(key, out var val) && val.ValueKind == JsonValueKind.String)
                    {
                        var msg = val.GetString();
                        if (!string.IsNullOrWhiteSpace(msg))
                        {
                            return msg;
                        }
                    }
                }
            }
            catch (JsonException)
            {
            }

            return fallback;
        }

        return cleaned.Length > 200 ? fallback : cleaned;
    }
}
