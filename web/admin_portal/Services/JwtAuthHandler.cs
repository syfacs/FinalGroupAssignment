using System.Net;
using System.Net.Http.Headers;

namespace AdminPortal.Services;

/// <summary>
/// Centralized HTTP DelegatingHandler that attaches the Bearer JWT token to every
/// outgoing Loyalty API request and retries once if the API returns HTTP 401.
/// </summary>
public class JwtAuthHandler : DelegatingHandler
{
    private readonly JwtTokenService _jwtTokenService;

    // Initializes the handler with the shared JwtTokenService.
    public JwtAuthHandler(JwtTokenService jwtTokenService)
    {
        _jwtTokenService = jwtTokenService;
    }

    // Intercepts outgoing API requests to add the Bearer header and handle 401 retry once.
    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        // Buffer request body bytes before sending so we can safely clone POST requests on 401 retry.
        byte[]? bodyBytes = null;
        MediaTypeHeaderValue? contentType = null;
        if (request.Content != null)
        {
            bodyBytes = await request.Content.ReadAsByteArrayAsync(cancellationToken);
            contentType = request.Content.Headers.ContentType;
        }

        // 1. Attach the current cached JWT token.
        string token = await _jwtTokenService.GetTokenAsync();
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);

        // 2. Send the request to the Loyalty API.
        HttpResponseMessage response = await base.SendAsync(request, cancellationToken);

        // 3. If the token expired (HTTP 401), refresh it once and retry the request once.
        if (response.StatusCode == HttpStatusCode.Unauthorized)
        {
            response.Dispose();

            string refreshedToken = await _jwtTokenService.GetTokenAsync(forceRefresh: true);
            using HttpRequestMessage retryRequest = CloneHttpRequest(request, bodyBytes, contentType);
            retryRequest.Headers.Authorization = new AuthenticationHeaderValue("Bearer", refreshedToken);

            response = await base.SendAsync(retryRequest, cancellationToken);
        }

        return response;
    }

    // Creates a fresh copy of an HttpRequestMessage because .NET cannot send the same instance twice.
    private static HttpRequestMessage CloneHttpRequest(
        HttpRequestMessage original,
        byte[]? bodyBytes,
        MediaTypeHeaderValue? contentType)
    {
        HttpRequestMessage clone = new HttpRequestMessage(original.Method, original.RequestUri);

        // Copy request headers (skipping Authorization, which will be replaced with the fresh token).
        foreach (KeyValuePair<string, IEnumerable<string>> header in original.Headers)
        {
            if (!string.Equals(header.Key, "Authorization", StringComparison.OrdinalIgnoreCase))
            {
                clone.Headers.TryAddWithoutValidation(header.Key, header.Value);
            }
        }

        // Recreate the request body if the original request had content (e.g., JSON POST body).
        if (bodyBytes != null)
        {
            ByteArrayContent clonedContent = new ByteArrayContent(bodyBytes);
            if (contentType != null)
            {
                clonedContent.Headers.ContentType = contentType;
            }

            clone.Content = clonedContent;
        }

        return clone;
    }
}
