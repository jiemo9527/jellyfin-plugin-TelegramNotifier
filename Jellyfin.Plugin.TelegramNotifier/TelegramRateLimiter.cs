using System;
using System.Collections.Concurrent;
using System.Net;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;

namespace Jellyfin.Plugin.TelegramNotifier
{
    /// <summary>
    /// Honors Telegram 429 (Too Many Requests) responses: waits for retry_after, retries,
    /// and makes later messages to the same chat wait instead of hitting the limit again.
    /// </summary>
    public static class TelegramRateLimiter
    {
        /// <summary>Maximum number of POST attempts for one message.</summary>
        public const int MaxAttempts = 4;

        // Library notifications run in Jellyfin scheduled tasks and can wait for Telegram.
        private static readonly TimeSpan _backgroundMaxWait = TimeSpan.FromSeconds(60);

        // Other notifiers run inline with Jellyfin requests (e.g. playback start), so keep them short.
        private static readonly TimeSpan _inlineMaxWait = TimeSpan.FromSeconds(5);
        private static readonly TimeSpan _defaultRetryDelay = TimeSpan.FromSeconds(5);
        private static readonly TimeSpan _safetyMargin = TimeSpan.FromSeconds(1);
        private static readonly ConcurrentDictionary<string, DateTimeOffset> _cooldowns = new();

        /// <summary>
        /// Posts to the Telegram API, retrying after 429 responses.
        /// Returns the final response; callers still check the status code.
        /// </summary>
        /// <param name="httpClient">Client used for the request.</param>
        /// <param name="url">Telegram API method URL.</param>
        /// <param name="cooldownKey">Key shared by requests to the same bot and chat.</param>
        /// <param name="contentFactory">Creates fresh request content for each attempt.</param>
        /// <param name="logger">Logger for retry diagnostics.</param>
        /// <param name="notificationType">Notification type used in log messages.</param>
        /// <returns>The last HTTP response.</returns>
        public static async Task<HttpResponseMessage> PostAsync(
            HttpClient httpClient,
            string url,
            string cooldownKey,
            Func<HttpContent> contentFactory,
            ILogger logger,
            string notificationType)
        {
            DateTimeOffset deadline = DateTimeOffset.UtcNow + GetMaxWait(notificationType);
            for (int attempt = 1; ; attempt++)
            {
                await WaitForCooldownAsync(cooldownKey, deadline).ConfigureAwait(false);

                HttpResponseMessage response;
                using (HttpContent content = contentFactory())
                {
                    response = await httpClient.PostAsync(url, content).ConfigureAwait(false);
                }

                if (response.StatusCode != HttpStatusCode.TooManyRequests)
                {
                    return response;
                }

                TimeSpan retryAfter = await GetRetryAfterAsync(response).ConfigureAwait(false);
                ExtendCooldown(cooldownKey, retryAfter);

                if (attempt >= MaxAttempts || DateTimeOffset.UtcNow + retryAfter + _safetyMargin > deadline)
                {
                    logger.LogWarning(
                        "({NotificationType}): Telegram rate limit (429) persisted, retry_after {RetryAfter}s, giving up after {Attempt} attempt(s).",
                        notificationType,
                        (int)retryAfter.TotalSeconds,
                        attempt);
                    return response;
                }

                logger.LogInformation(
                    "({NotificationType}): Telegram rate limit (429), retrying in {RetryAfter}s (attempt {Attempt}/{MaxAttempts}).",
                    notificationType,
                    (int)retryAfter.TotalSeconds,
                    attempt,
                    MaxAttempts);
                response.Dispose();
            }
        }

        private static TimeSpan GetMaxWait(string notificationType)
        {
            return notificationType is "ItemAdded" or "ItemDeleted" ? _backgroundMaxWait : _inlineMaxWait;
        }

        private static async Task WaitForCooldownAsync(string key, DateTimeOffset deadline)
        {
            if (_cooldowns.TryGetValue(key, out DateTimeOffset until))
            {
                // Never wait past this message's budget; a still-limited request just gets another 429.
                DateTimeOffset target = until < deadline ? until : deadline;
                TimeSpan wait = target - DateTimeOffset.UtcNow;
                if (wait > TimeSpan.Zero)
                {
                    await Task.Delay(wait).ConfigureAwait(false);
                }
            }
        }

        private static void ExtendCooldown(string key, TimeSpan delay)
        {
            DateTimeOffset until = DateTimeOffset.UtcNow + delay + _safetyMargin;
            _cooldowns.AddOrUpdate(key, until, (_, existing) => existing > until ? existing : until);
        }

        private static async Task<TimeSpan> GetRetryAfterAsync(HttpResponseMessage response)
        {
            // Telegram reports the authoritative wait as parameters.retry_after in the JSON body.
            try
            {
                string body = await response.Content.ReadAsStringAsync().ConfigureAwait(false);
                using JsonDocument document = JsonDocument.Parse(body);
                if (document.RootElement.TryGetProperty("parameters", out JsonElement parameters) &&
                    parameters.TryGetProperty("retry_after", out JsonElement retryAfter) &&
                    retryAfter.TryGetInt32(out int seconds) &&
                    seconds >= 0)
                {
                    return TimeSpan.FromSeconds(seconds);
                }
            }
            catch (JsonException)
            {
                // Fall through to the header or default delay.
            }

            TimeSpan? headerDelay = response.Headers.RetryAfter?.Delta;
            return headerDelay ?? _defaultRetryDelay;
        }
    }
}
