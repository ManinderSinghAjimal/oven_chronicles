/**
 * Centralized navigation for Oven Chronicles.
 * A single source of truth for the header nav and footer links.
 */

export const primaryNav = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Menu', path: '/menu' },
  { label: 'Shop Products', path: '/products' },
  { label: 'Locations', path: '/locations' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Journal', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

// Footer-only links (legal + support pages).
export const footerNav = [
  { label: 'Shipping & Delivery', path: '/shipping-and-delivery' },
  { label: 'Refund & Cancellation', path: '/refund-and-cancellation' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms', path: '/terms' },
]

export const socialLinks = [
  { label: 'Instagram', path: 'https://www.instagram.com/ovenchronicles' },
  { label: 'Facebook', path: 'https://www.facebook.com/ovenchronicles' },
]

export default primaryNav
