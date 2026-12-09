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

// PLACEHOLDER: no verified social profiles yet — add real URLs when the client provides them.
export const socialLinks = []

export default primaryNav
