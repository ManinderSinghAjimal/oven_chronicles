import { useHead } from '@vueuse/head'
import { business } from '@/config/business'

/**
 * Inject a JSON-LD structured-data block into <head>.
 *
 * Use the helper builders (organizationData, productData, etc.) from
 * useStructuredDataBuild, or pass a fully-formed object.
 *
 * NOTE: Do NOT fabricate ratings/reviews/prices/addresses. Only include
 * facts that are real and present in config/business.js.
 */
export function useStructuredData(jsonld) {
  if (!jsonld) return

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(jsonld),
      },
    ],
  })
}

/**
 * Small builders that pull from the centralized config so NAP stays
 * consistent and we never hardcode business facts in components.
 */
export function organizationData() {
  const c = business.contact
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery', // Bakery is a sub-type of LocalBusiness
    name: business.name,
    legalName: business.legalName,
    description: business.tagline,
    url: business.domain,
    telephone: c.phoneE164,
    email: c.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${c.addressLine1}, ${c.addressLine2}`,
      addressLocality: c.city,
      administrativeArea: '', // state is not stored; leave empty unless verified
      postalCode: c.postalCode,
      addressCountry: c.country,
    },
    areaServed: business.serviceArea,
    priceRange: '$$',
    sameAs: [
      c && business.social.instagram ? business.social.instagram : null,
      c && business.social.facebook ? business.social.facebook : null,
    ].filter(Boolean),
    openingHoursSpecification: business.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dayToSchema(h.day),
      opens: hoursToTime(h.hours.split('–')[0].trim()),
      closes: hoursToTime(h.hours.split('–')[1]?.trim() || ''),
    })),
  }
}

/** Map our day names to Schema.org weekday codes. */
const DAY_MAP = {
  Monday: 'Monday',
  Tuesday: 'Tuesday',
  Wednesday: 'Wednesday',
  Thursday: 'Thursday',
  Friday: 'Friday',
  Saturday: 'Saturday',
  Sunday: 'Sunday',
}
function dayToSchema(day) {
  return DAY_MAP[day] || day
}

/** Convert "7:00 AM" -> "07:00". Defensive; skips malformed values. */
function hoursToTime(t) {
  if (!t) return ''
  // Accept "7:00 AM", "7AM", "7:00"
  const m = t.match(/^(\d{1,2}):?(\d{2})?\s*([AP]M)?$/i)
  if (!m) return ''
  let hour = parseInt(m[1], 10)
  const min = m[2] ? m[2] : '00'
  const meridiem = (m[3] || '').toUpperCase()
  if (meridiem === 'AM' && hour === 12) hour = 0
  if (meridiem === 'PM' && hour !== 12) hour += 12
  const hh = String(hour).padStart(2, '0')
  return `${hh}:${min}`
}

export default useStructuredData
