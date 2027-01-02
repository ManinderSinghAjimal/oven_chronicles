import { analytics } from '@/config/analytics'
import { business } from '@/config/business'
import { products, formatPrice } from '@/config/products'

/**
 * Lightweight analytics helper.
 *
 * - `track.event()` pushes a GTM-friendly `{ event, ...params }` object to
 *   `window.dataLayer` whenever GTM's dataLayer is present (safe no-op
 *   otherwise), so GTM triggers can listen for CTA / phone / WhatsApp clicks.
 * - The optional GA4 (`window.gtag`) / `window.OC_ANALYTICS` hooks are a
 *   no-op until real IDs are configured AND `analytics.enabled === true`.
 * - Intentionally no cookie consent framework is bundled. If
 *   `analytics.consentGated === true`, a consent gate must call
 *   `markConsented(true)` before GA4 events are recorded.
 * - No real measurement IDs are committed (see config/analytics.js).
 */

let consentGiven = false

export function markConsented(granted) {
  consentGiven = !!granted
}

/**
 * Push an event to Google Tag Manager's dataLayer. Safe no-op when the
 * dataLayer isn't present (e.g. GTM blocked or not loaded).
 */
function pushToDataLayer(name, params = {}) {
  if (typeof window === 'undefined') return
  if (!Array.isArray(window.dataLayer)) return
  try {
    window.dataLayer.push({ event: name, ...params })
  } catch (_) {
    /* never let analytics break the UI */
  }
}

function trackEvent(name, params = {}) {
  if (!analytics.enabled) return
  if (analytics.consentGated && !consentGiven) return

  // Prefer the global GA4 event API if the SDK is present on the page.
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try {
      window.gtag('event', name, params)
      return
    } catch (_) {
      /* fall through */
    }
  }

  // Fallback: a harmless, opt-in hook so integrations can observe events.
  if (typeof window !== 'undefined' && typeof window.OC_ANALYTICS === 'function') {
    try {
      window.OC_ANALYTICS(name, params)
    } catch (_) {
      /* ignore */
    }
  }
}

/** Conversion-oriented actions, with context for attribution. */
export const track = {
  /**
   * Record a custom event. Always pushes to GTM's dataLayer (when present);
   * the gated GA4 / OC_ANALYTICS hooks are notified as well.
   */
  event(name, params = {}) {
    if (!name) return
    pushToDataLayer(name, params)
    trackEvent(name, params)
  },
  /** "Order Now" / "View Menu" / "Contact" style CTAs. */
  cta(name, context = {}) {
    track.event('cta_click', { cta_name: name, ...context })
  },
  phoneCall() {
    track.event('generate_phone', { method: 'tel_link' })
  },
  directions() {
    track.event('navigation_directions', { method: 'maps_link' })
  },
  productView(product) {
    if (!product) return
    track.event('view_item', {
      item_id: product.id,
      item_name: product.name,
      price: product.price ? formatPrice(product.price) : null,
    })
  },
  addToCart(product) {
    if (!product) return
    track.event('add_to_cart', {
      item_id: product.id,
      item_name: product.name,
    })
  },
  beginOrder() {
    track.event('begin_order', {})
  },
  contactSubmit(context = {}) {
    track.event('lead', { method: 'contact_form', ...context })
  },
  pageView(path) {
    track.event('page_view', { page_path: path })
  },
}

export function event(name, params = {}) {
  track.event(name, params)
}

export default track
