/**
 * Centralized business configuration for Oven Chronicles.
 *
 * IMPORTANT:
 * This is the single source of truth for business facts (NAP = Name, Address,
 * Phone, hours, service area, etc.). Values here that require client
 * confirmation are marked with a `PLACEHOLDER:` comment or use example domains.
 *
 * Before going live, replace every placeholder value with verified client data.
 * Keep the values identical everywhere they appear so NAP stays consistent
 * (critical for local SEO and Google Ads compliance).
 */

export const business = {
  name: 'Oven Chronicles',
  legalName: 'Oven Chronicles Baking Co.', // used in legal pages / structured data
  tagline: 'Baked with love, served with passion',
  brand: {
    // Brand colors are mirrored in tailwind.config.js under "gold"/"espresso".
    // Sampled from the logo (gold #C0A25A on near-black).
    primary: '#c0a25a',
    accent: '#8b753f',
    ink: '#170e09',
    paper: '#fbf7ec',
  },
  domain: 'https://www.ovenchronicles.example', // <- replace with real domain
  contact: {
    // PLACEHOLDER: Replace with the real storefront address.
    addressLine1: '124 Grain Lane',
    addressLine2: 'Suite 2',
    city: 'Springfield',
    postalCode: '62704',
    country: 'United States',
    area: 'Greater Springfield',
    // PLACEHOLDER: Replace with a verified business phone number.
    phone: '(217) 555-0180',
    phoneE164: '+12175550180', // used for tel: links and structured data
    email: 'hello@ovenchronicles.example', // <- replace with real email
    // PLACEHOLDER: Replace with the real Google Maps / Places URL.
    mapsUrl: 'https://maps.google.com/?q=124+Grain+Lane,+Springfield,+IL+62704',
  },
  hours: [
    { day: 'Monday', hours: '7:00 AM – 6:00 PM' },
    { day: 'Tuesday', hours: '7:00 AM – 6:00 PM' },
    { day: 'Wednesday', hours: '7:00 AM – 6:00 PM' },
    { day: 'Thursday', hours: '7:00 AM – 6:00 PM' },
    { day: 'Friday', hours: '7:00 AM – 7:00 PM' },
    { day: 'Saturday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: '8:00 AM – 3:00 PM' },
  ],
  social: {
    // PLACEHOLDER: Replace with real social profiles or remove unused ones.
    instagram: 'https://www.instagram.com/ovenchronicles',
    facebook: 'https://www.facebook.com/ovenchronicles',
    pinterest: null,
  },
  // Where delivery is served. Keep factual — replace with the real service area.
  serviceArea: 'Greater Springfield and surrounding towns within 15 miles',
  delivery: {
    enabled: true,
    // PLACEHOLDER: Replace with real delivery fees / thresholds or remove.
    minimumOrder: 30,
    deliveryFee: 5,
    // PLACEHOLDER: Replace with the real cut-off time and delivery window.
    orderCutoff: '48 hours in advance',
    deliveryWindow: '2 business days from order',
  },
}

export default business
