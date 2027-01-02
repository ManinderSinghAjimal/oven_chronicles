/**
 * Business identity & compliance details for the policy / trust pages
 * (Privacy Policy, Terms, Refund & Pickup, Allergen Info, Contact).
 *
 * Single source of truth for those pages — update a value here and all five
 * pages update together. NAP details (name, address, phone, email, hours) and
 * the website URL are mirrored from `src/config/business.js` so the two
 * configs can never drift; keep them identical to the Google Business Profile
 * (critical for local SEO and Google Ads compliance).
 */
import { business } from '@/config/business'

export const businessInfo = {
  brandName: 'The Oven Chronicles',
  // Mirrors business.domain so canonical/OG URLs and policy pages never drift.
  websiteUrl: business.domain,
  shortAddress:
    `${business.contact.area}, ${business.contact.state}, ${business.contact.country}`,
  // Mirrors business.contact in src/config/business.js. NOTE: postalCode is
  // deliberately omitted until the client resolves the discrepancy between
  // business.js (122102) and the Google Business Profile listing (122006).
  fullAddress:
    `${business.contact.addressLine1}, ${business.contact.addressLine2}, ` +
    `${business.contact.city}, ${business.contact.state}, ${business.contact.country}`,
  // Mirrors business.hours in src/config/business.js (open daily 9:30 AM – 10:30 PM).
  hours: 'Monday – Sunday, 9:30 AM – 10:30 PM IST',
  phone: business.contact.phone,
  // E.164 form used for tel: / wa.me links and structured data.
  phoneE164: business.contact.phoneE164,
  email: business.contact.email,
  // Client-provided FSSAI Registration / License number (verified Jan 2027).
  fssaiNumber: '20823005001830',
  lastUpdated: 'January 2, 2027',
}

export default businessInfo