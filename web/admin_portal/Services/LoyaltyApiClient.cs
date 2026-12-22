using System.Net.Http.Json;
using System.Text.Json;
using AdminPortal.Models.Api;

namespace AdminPortal.Services;

/// <summary>
/// Typed HttpClient for calling the shared LoyalMan backend API.
/// JWT Bearer headers and 401 retries are handled automatically by JwtAuthHandler.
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

    // =========================================================================
    // A1: Manage Members
    // =========================================================================

    // Fetches all loyalty members from GET /api/ManageMember/GetAllMember.
    public async Task<List<MemberDto>> GetAllMembersAsync()
    {
        HttpResponseMessage response = await _httpClient.GetAsync("/api/ManageMember/GetAllMember");
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"Failed to load members (HTTP {(int)response.StatusCode}).");
        }

        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return new List<MemberDto>();
        }

        List<MemberDto>? members = JsonSerializer.Deserialize<List<MemberDto>>(responseBody, JsonOptions);
        return members ?? new List<MemberDto>();
    }

    // Fetches a single member by ID from GET /api/ManageMember/FindMemberById?id={id}.
    public async Task<MemberDto?> FindMemberByIdAsync(int id)
    {
        HttpResponseMessage response = await _httpClient.GetAsync($"/api/ManageMember/FindMemberById?id={id}");
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"Failed to load member #{id} (HTTP {(int)response.StatusCode}).");
        }

        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return null;
        }

        return JsonSerializer.Deserialize<MemberDto>(responseBody, JsonOptions);
    }

    // Creates a new member via POST /api/ManageMember/CreateMember.
    public async Task CreateMemberAsync(CreateMemberRequest request)
    {
        HttpResponseMessage response = await _httpClient.PostAsJsonAsync(
            "/api/ManageMember/CreateMember",
            request);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to add member (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }

    // Updates an existing member via POST /api/ManageMember/EditMember.
    public async Task EditMemberAsync(EditMemberRequest request)
    {
        HttpResponseMessage response = await _httpClient.PostAsJsonAsync(
            "/api/ManageMember/EditMember",
            request);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to update member (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }

    // =========================================================================
    // A2: Point Records
    // =========================================================================

    // Fetches all point assignment records from POST /api/ManagePoint/GetAllPointAssignRecord.
    public async Task<List<PointAssignRecordDto>> GetAllPointAssignRecordsAsync()
    {
        HttpResponseMessage response = await _httpClient.PostAsync(
            "/api/ManagePoint/GetAllPointAssignRecord",
            null);
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"Failed to load point records (HTTP {(int)response.StatusCode}).");
        }

        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return new List<PointAssignRecordDto>();
        }

        List<PointAssignRecordDto>? records =
            JsonSerializer.Deserialize<List<PointAssignRecordDto>>(responseBody, JsonOptions);
        return records ?? new List<PointAssignRecordDto>();
    }

    // Fetches all POS sales (CashSpend) from GET /api/MerchantTransactionHistories/GetAllSpendRecords.
    public async Task<List<SpendRecordDto>> GetAllSpendRecordsAsync()
    {
        HttpResponseMessage response = await _httpClient.GetAsync(
            "/api/MerchantTransactionHistories/GetAllSpendRecords");
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"Failed to load sales records (HTTP {(int)response.StatusCode}).");
        }

        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return new List<SpendRecordDto>();
        }

        List<SpendRecordDto>? records =
            JsonSerializer.Deserialize<List<SpendRecordDto>>(responseBody, JsonOptions);
        return records ?? new List<SpendRecordDto>();
    }

    // =========================================================================
    // A3: Manage Vouchers (and shared Reward lookup)
    // =========================================================================

    // Fetches all vouchers from GET /api/MemberVoucher/GetAllVoucher.
    public async Task<List<RewardVoucherDto>> GetAllVouchersAsync()
    {
        HttpResponseMessage response = await _httpClient.GetAsync("/api/MemberVoucher/GetAllVoucher");
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"Failed to load vouchers (HTTP {(int)response.StatusCode}).");
        }

        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return new List<RewardVoucherDto>();
        }

        List<RewardVoucherDto>? vouchers =
            JsonSerializer.Deserialize<List<RewardVoucherDto>>(responseBody, JsonOptions);
        return vouchers ?? new List<RewardVoucherDto>();
    }

    // Fetches a single voucher or reward by ID using POST /api/ManageRewards/GetReward?id={id}.
    public async Task<RewardVoucherDto?> GetRewardOrVoucherByIdAsync(int id)
    {
        HttpResponseMessage response = await _httpClient.PostAsync(
            $"/api/ManageRewards/GetReward?id={id}",
            null);
        string responseBody = await response.Content.ReadAsStringAsync();

        if (response.IsSuccessStatusCode && !string.IsNullOrWhiteSpace(responseBody))
        {
            RewardVoucherDto? item = JsonSerializer.Deserialize<RewardVoucherDto>(responseBody, JsonOptions);
            if (item != null && item.Id > 0)
            {
                return item;
            }
        }

        // Fallback: search both voucher and reward lists in case GetReward returned empty.
        List<RewardVoucherDto> allVouchers = await GetAllVouchersAsync();
        foreach (RewardVoucherDto voucher in allVouchers)
        {
            if (voucher.Id == id)
            {
                return voucher;
            }
        }

        List<RewardVoucherDto> allRewards = await GetAllRewardsAsync();
        foreach (RewardVoucherDto reward in allRewards)
        {
            if (reward.Id == id)
            {
                return reward;
            }
        }

        return null;
    }

    // Creates a new voucher via POST /api/ManageRewards/CreateVoucher.
    public async Task CreateVoucherAsync(CreateRewardVoucherRequest request)
    {
        HttpResponseMessage response = await _httpClient.PostAsJsonAsync(
            "/api/ManageRewards/CreateVoucher",
            request);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to create voucher (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }

    // Updates an existing voucher via POST /api/ManageRewards/EditVoucher.
    public async Task EditVoucherAsync(RewardVoucherDto request)
    {
        HttpResponseMessage response = await _httpClient.PostAsJsonAsync(
            "/api/ManageRewards/EditVoucher",
            request);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to update voucher (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }

    // =========================================================================
    // A4* (Bonus): Manage Rewards
    // =========================================================================

    // Fetches all rewards from GET /api/ManageRewards/GetAllRewards.
    public async Task<List<RewardVoucherDto>> GetAllRewardsAsync()
    {
        HttpResponseMessage response = await _httpClient.GetAsync("/api/ManageRewards/GetAllRewards");
        string responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException(
                $"Failed to load rewards (HTTP {(int)response.StatusCode}).");
        }

        if (string.IsNullOrWhiteSpace(responseBody))
        {
            return new List<RewardVoucherDto>();
        }

        List<RewardVoucherDto>? rewards =
            JsonSerializer.Deserialize<List<RewardVoucherDto>>(responseBody, JsonOptions);
        return rewards ?? new List<RewardVoucherDto>();
    }

    // Creates a new reward via POST /api/ManageRewards/CreateReward.
    public async Task CreateRewardAsync(CreateRewardVoucherRequest request)
    {
        HttpResponseMessage response = await _httpClient.PostAsJsonAsync(
            "/api/ManageRewards/CreateReward",
            request);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to add reward (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }

    // Updates an existing reward via POST /api/ManageRewards/EditReward.
    public async Task EditRewardAsync(RewardVoucherDto request)
    {
        HttpResponseMessage response = await _httpClient.PostAsJsonAsync(
            "/api/ManageRewards/EditReward",
            request);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to update reward (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }

    // Deletes a reward by ID via POST /api/ManageRewards/DeleteReward?id={id} (query parameter).
    public async Task DeleteRewardAsync(int id)
    {
        HttpResponseMessage response = await _httpClient.PostAsync(
            $"/api/ManageRewards/DeleteReward?id={id}",
            null);

        if (!response.IsSuccessStatusCode)
        {
            string errorBody = await response.Content.ReadAsStringAsync();
            throw new InvalidOperationException(
                $"Failed to delete reward (HTTP {(int)response.StatusCode}): {errorBody}");
        }
    }
}
