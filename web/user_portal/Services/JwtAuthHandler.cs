using System.Net;
using System.Net.Http.Headers;

namespace LoyalMan.UserPortal.Services;

public class JwtAuthHandler : DelegatingHandler
{
    private readonly JwtTokenService _tokenService;

    public JwtAuthHandler(JwtTokenService tokenService)
    {
        _tokenService = tokenService;
    }

    protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
    {
        // Buffer request body so the request can be safely cloned and retried once on 401.
        byte[]? bufferedBody = null;
        MediaTypeHeaderValue? contentType = null;
        if (request.Content is not null)
        {
            bufferedBody = await request.Content.ReadAsByteArrayAsync(ct);
            contentType = request.Content.Headers.ContentType;
        }

        var token = await _tokenService.GetTokenAsync(forceRefresh: false, ct);
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);

        var response = await base.SendAsync(request, ct);
        if (response.StatusCode != HttpStatusCode.Unauthorized)
        {
            return response;
        }

        response.Dispose();

        var freshToken = await _tokenService.GetTokenAsync(forceRefresh: true, ct);
        using var retryRequest = CloneRequest(request, bufferedBody, contentType);
        retryRequest.Headers.Authorization = new AuthenticationHeaderValue("Bearer", freshToken);

        return await base.SendAsync(retryRequest, ct);
    }

    private static HttpRequestMessage CloneRequest(
        HttpRequestMessage original,
        byte[]? body,
        MediaTypeHeaderValue? contentType)
    {
        var clone = new HttpRequestMessage(original.Method, original.RequestUri)
        {
            Version = original.Version
        };

        foreach (var header in original.Headers)
        {
            if (!header.Key.Equals("Authorization", StringComparison.OrdinalIgnoreCase))
            {
                clone.Headers.TryAddWithoutValidation(header.Key, header.Value);
            }
        }

        if (body is not null)
        {
            clone.Content = new ByteArrayContent(body);
            if (contentType is not null)
            {
                clone.Content.Headers.ContentType = contentType;
            }
        }

        return clone;
    }
}
