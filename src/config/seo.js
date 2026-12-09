/**
 * Route-scoped SEO configuration for Oven Chronicles.
 *
 * Each route gets a unique title, meta description, canonical path and OG/Twitter
 * metadata. Titles follow a consistent pattern and never duplicate one another.
 *
 * Notes:
 * - `path` is the URL path (without host). The host is supplied by business.domain
 *   in useStructuredData / useSeo so canonical and OG:url stay consistent.
 * - `image` is the OG image path (public/ path). Use a 1200x630 image.
 */

export const seoRoutes = {
  '/': {
    title: 'Oven Chronicles — Artisan Bakery & Fine Baked Goods',
    description:
      'Oven Chronicles bakes small-batch, fresh artisan breads, pastries and cakes. Learn about our process, explore the menu, and order for pickup or delivery.',
    image: '/og/default.jpg',
  },
  '/about': {
    title: 'About Us — Our Process & Craft | Oven Chronicles',
    description:
      'How Oven Chronicles bakes fresh, small-batch bread and pastries. Learn about our ingredients, process, and the people behind the ovens.',
    image: '/og/about.jpg',
  },
  '/menu': {
    title: 'Our Menu — Fresh Breads, Pastries & Cakes | Oven Chronicles',
    description:
      'Explore Oven Chronicles’ daily menu of artisan breads, pastries, rolls and seasonal cakes. Ask in store about today’s baked-fresh selection.',
    image: '/og/menu.jpg',
  },
  '/products': {
    title: 'Shop Artisan Baked Goods | Oven Chronicles',
    description:
      'Shop Oven Chronicles for artisan breads, pastries, cakes and gift boxes. Available for local pickup and delivery in Greater Springfield.',
    image: '/images/og-image.jpg',
  },
  '/contact': {
    title: 'Contact Oven Chronicles — Address, Hours & Phone',
    description:
      'Get in touch with Oven Chronicles. Find our Springfield address, opening hours, phone number, email, and directions.',
    image: '/og/contact.jpg',
  },
  '/faq': {
    title: 'Frequently Asked Questions | Oven Chronicles',
    description:
      'Answers to common Oven Chronicles questions about ordering, pickup, delivery, service area, and what we bake. Something else? Contact us.',
    image: '/og/faq.jpg',
  },
  '/shipping-and-delivery': {
    title: 'Shipping & Delivery — Pickup & Local Delivery | Oven Chronicles',
    description:
      'Oven Chronicles offers local pickup and delivery in Greater Springfield. Learn about order timing, service area, and delivery details.',
    image: '/og/delivery.jpg',
  },
  '/refund-and-cancellation': {
    title: 'Refund & Cancellation Policy | Oven Chronicles',
    description:
      'Oven Chronicles refund and cancellation policy. Learn how to cancel or reschedule an order and how refunds are handled.',
    image: '/og/policy.jpg',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Oven Chronicles',
    description:
      'Oven Chronicles privacy policy: how we handle your information, cookies, and analytics on this website.',
    image: '/og/default.jpg',
  },
  '/terms': {
    title: 'Terms of Service | Oven Chronicles',
    description:
      'Oven Chronicles terms of service for using this website and placing orders.',
    image: '/og/default.jpg',
  },
  '/locations': {
    title: 'Our Locations & Hours | Oven Chronicles',
    description:
      'Find Oven Chronicles and our location, hours, and directions. Get in touch for orders and questions.',
    image: '/og/locations.jpg',
  },
  '/blog': {
    title: 'The Journal — Bakery Tips & News | Oven Chronicles',
    description:
      'Tips, stories and news from Oven Chronicles — from bread basics to seasonal specials and in-store events.',
    image: '/og/blog.jpg',
  },
}

// Titles/descriptions for pages defined dynamically (e.g. individual products).
export function productSeo(product) {
  if (!product) {
    return null
  }
  return {
    title: `${product.name} — Artisan Baked Goods | Oven Chronicles`,
    description: product.shortDescription
      ? `${product.shortDescription} Order from Oven Chronicles for pickup or delivery in Greater Springfield.`
      : `Shop ${product.name} at Oven Chronicles — small-batch artisan baked goods for pickup or delivery in Greater Springfield.`,
    image: '/images/og-image.jpg',
  }
}

export default seoRoutes
