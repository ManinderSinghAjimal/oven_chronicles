/**
 * Analytics & tracking configuration for Oven Chronicles.
 *
 * SECURITY / COMPLIANCE:
 * - No real IDs are committed here. Values are placeholders that MUST be replaced
 *   with verified production values before launch.
 * - Google Ads / GA4 conversion tracking should be configured in Google's UI.
 *   Keep consent handling compatible (see Privacy).
 *
 * This config intentionally keeps tracking minimal and transparent.
 */

export const analytics = {
  // GA4 measurement id, e.g. "G-XXXXXXXXXX". Leave "" until a real id is set.
  ga4Id: '',
  // Google Ads conversion id + label, e.g. id: "1234567890", label: "abcd-EFGHI".
  googleAds: {
    conversionId: '',
    label: '',
  },
  // Base domain used for canonical links / redirects. Empty = derived from location.
  baseUrl: '',
  // Whether to enable analytics at runtime. Default false until IDs are configured.
  enabled: false,
  // Consent-gated: only send analytics after user consent. Requires a consent flow.
  consentGated: true,
}

export default analytics
