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
  domain: 'https://sites.google.com/view/theovenchronicles',
  chef: {
    name: 'Rahul Batra',
    role: 'Chef & Founder',
    // PLACEHOLDER: The official site's Chef page is still an unfilled template.
    // Replace with the chef's real bio once the client provides one — do not invent
    // training history or credentials.
    bio: 'Rahul Batra is the chef and founder behind The Oven Chronicles — the hands ' +
      'and heart behind every bake.',
  },
  contact: {
    // Source: theovenchronicles Google Sites page (Contact Us).
    addressLine1: 'Raheja Vedanta',
    addressLine2: 'Sector 108',
    city: 'Gurugram',
    postalCode: '122102',
    state: 'Haryana',
    country: 'India',
    area: 'Sector 108, Gurugram',
    phone: '+91 96549 48278',
    phoneE164: '+919654948278', // used for tel: links and structured data
    // WhatsApp order line (used by the contact form wa.me link).
    whatsapp: '918360532763',
    whatsappDisplay: '+91 83605 32763',
    email: 'theovenchronicles@gmail.com',
    mapsUrl: 'https://maps.google.com/?q=Raheja+Vedanta,+Sector+108,+Gurugram,+Haryana',
  },
  hours: [
    // Open daily 9:30 AM – 10:30 PM per the official site.
    { day: 'Monday', hours: '9:30 AM – 10:30 PM' },
    { day: 'Tuesday', hours: '9:30 AM – 10:30 PM' },
    { day: 'Wednesday', hours: '9:30 AM – 10:30 PM' },
    { day: 'Thursday', hours: '9:30 AM – 10:30 PM' },
    { day: 'Friday', hours: '9:30 AM – 10:30 PM' },
    { day: 'Saturday', hours: '9:30 AM – 10:30 PM' },
    { day: 'Sunday', hours: '9:30 AM – 10:30 PM' },
  ],
  social: {
    // PLACEHOLDER: Replace with real social profiles or remove unused ones.
    instagram: null,
    facebook: null,
    pinterest: null,
  },
  serviceArea: 'Sector 108, Gurugram and nearby areas',
  delivery: {
    enabled: true,
    // PLACEHOLDER: Replace with real delivery fees / thresholds or remove.
    // Values in INR pending client confirmation.
    minimumOrder: 500,
    deliveryFee: 50,
    currency: 'INR',
    // PLACEHOLDER: Replace with the real cut-off time and delivery window.
    orderCutoff: 'a day in advance',
    deliveryWindow: 'the next day',
  },
}

export default business
