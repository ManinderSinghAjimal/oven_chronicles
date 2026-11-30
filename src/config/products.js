/**
 * Product data for Oven Chronicles.
 *
 * Content notes (kept honest & Google Ads-compliant):
 * - Descriptions are realistic copy for a premium artisan bakery.
 * - NO fabricated awards, certifications, health claims, or reviews.
 * - `price` values are ILLUSTRATIVE placeholders. They are displayed with a
 *   visible "prices are indicative" note and must be replaced with verified
 *   client pricing before going live (see PLACEHOLDER comments).
 * - `inStock` reflects a plausible catalog state; set the real values.
 * - `imageLabel` drives the generated image tile (used as an alt-text source).
 */

export const categories = [
  {
    id: 'bread',
    name: 'Artisan Bread',
    blurb: 'Slow-fermented loaves baked in small batches throughout the day.',
  },
  {
    id: 'pastries',
    name: 'Pastries & Rolls',
    blurb: 'Buttery, flaky pieces made from scratch each morning.',
  },
  {
    id: 'sweets',
    name: 'Sweets & Cakes',
    blurb: 'Consideration-worthy cakes and small-batch desserts.',
  },
  {
    id: 'gifts',
    name: 'Gift Boxes',
    blurb: 'Curated boxes for celebrations and everyday thanks.',
  },
]

const productData = [
  // --- Artisan Bread ---
  {
    id: 'sourdough-loaf',
    slug: 'sourdough-loaf',
    category: 'bread',
    name: 'Classic Sourdough Loaf',
    shortDescription: 'A open-crumbs, tangy sourdough with a shattering crust.',
    longDescription:
      'Our classic sourdough is built on a long, cold ferment for depth and digestibility, then baked in small batches so every loaf has a glossy, shattering crust and a tender, tangy crumb.',
    highlights: ['Long cold-fermented dough', 'Baked in small batches', 'Made fresh daily'],
    imageLabel: 'Rustic sourdough loaf on a wooden board',
    inStock: true,
    // PLACEHOLDER: illustrative price — replace with verified pricing.
    price: { at: true, amount: 8, currency: 'USD', per: 'loaf' },
  },
  {
    id: 'country-loaf',
    slug: 'country-loaf',
    category: 'bread',
    name: 'Country White Loaf',
    shortDescription: 'A soft, everyday loaf with a golden, tearable crumb.',
    longDescription:
      'A gentle, versatile country loaf with a golden crust and a soft, tearable crumb — reliable enough for weekday sandwiches and warm enough for a family dinner.',
    highlights: ['Soft, tearable crumb', 'Good for sandwiches', 'Made fresh daily'],
    imageLabel: 'Soft country white bread, sliced',
    inStock: true,
    price: { at: true, amount: 6, currency: 'USD', per: 'loaf' },
  },
  {
    id: 'whole-wheat-loaf',
    slug: 'whole-wheat-loaf',
    category: 'bread',
    name: 'Whole Grain Loaf',
    shortDescription: 'A hearty whole-grain loaf with a nutty, satisfying crust.',
    longDescription:
      'A hearty whole-grain loaf milled and mixed for a nutty flavor and satisfying bite, shaped into a rustic round and baked to a crisp crust.',
    highlights: ['Whole-grain flour', 'Hearty and filling', 'Made fresh daily'],
    imageLabel: 'Round whole grain loaf',
    inStock: true,
    price: { at: true, amount: 7, currency: 'USD', per: 'loaf' },
  },
  // --- Pastries & Rolls ---
  {
    id: 'butter-roll dozen',
    slug: 'butter-roll-dozen',
    category: 'pastries',
    name: 'Butter Roll Dozen',
    shortDescription: 'Six soft, golden butter rolls, sold by the half dozen.',
    longDescription:
      'A half dozen (6) soft, golden butter rolls with a lightly brushed, buttery top. Perfect alongside a meal or to share.',
    highlights: ['Half dozen (6)', 'Brushed with butter', 'Baked each morning'],
    imageLabel: 'Golden butter rolls on a tray',
    inStock: true,
    price: { at: true, amount: 12, currency: 'USD', per: 'half dozen' },
  },
  {
    id: 'flaky-croissant',
    slug: 'flaky-croissant',
    category: 'pastries',
    name: 'Butter Croissant',
    shortDescription: 'A flaky, buttery croissant with many delicate layers.',
    longDescription:
      'A classic butter croissant built from laminated dough and folded many times, producing a shattering outer layer and a glossy, tender interior.',
    highlights: ['Laminated dough', 'Buttery and flaky', 'Baked each morning'],
    imageLabel: 'Golden flaky croissant',
    inStock: true,
    price: { at: true, amount: 4, currency: 'USD', per: 'each' },
  },
  {
    id: 'cinnamon-roll',
    slug: 'cinnamon-roll',
    category: 'pastries',
    name: 'Cinnamon Roll',
    shortDescription: 'A soft rolled bun with cinnamon sugar and a light glaze.',
    longDescription:
      'A soft, swirled cinnamon bun with a warm cinnamon-sugar center and a light glaze. Baked in small batches and best enjoyed the same day.',
    highlights: ['Warm cinnamon-sugar swirl', 'Light glaze', 'Baked in small batches'],
    imageLabel: 'Cinnamon roll with light glaze',
    inStock: true,
    price: { at: true, amount: 5, currency: 'USD', per: 'each' },
  },
  // --- Sweets & Cakes ---
  {
    id: 'daily-cake-slice',
    slug: 'daily-cake-slice',
    category: 'sweets',
    name: 'Daily Cake Slice',
    shortDescription: 'A slice from the day’s featured cake.',
    longDescription:
      'A slice of the day’s featured cake. Ask in store for today’s selection — ask about sizes and whether an order is needed so it can be baked to your occasion.',
    highlights: ['Ask in store for today’s selection', 'Great for a treat', 'Best the same day'],
    imageLabel: 'A slice of layered cake on a plate',
    inStock: true,
    // PLACEHOLDER: cakes are often made-to-order; price by size/occasion.
    price: { at: true, amount: 7, currency: 'USD', per: 'slice', indicative: true },
  },
  {
    id: 'fruit-tart',
    slug: 'fruit-tart',
    category: 'sweets',
    name: 'Seasonal Fruit Tart',
    shortDescription: 'A buttery shell with custard topped with seasonal fruit.',
    longDescription:
      'A buttery tart shell filled with a smooth custard and topped with seasonal fruit. Made in small batches, so the fruit reflects what’s freshest each week.',
    highlights: ['Buttery shell', 'Smooth custard', 'Seasonal fruit topping'],
    imageLabel: 'Fruit tart with fresh seasonal fruit',
    inStock: true,
    price: { at: true, amount: 22, currency: 'USD', per: 'tart', indicative: true },
  },
  // --- Gift Boxes ---
  {
    id: 'morning-gift-box',
    slug: 'morning-gift-box',
    category: 'gifts',
    name: 'Morning Gift Box',
    shortDescription: 'A curated box of pastries for a bright morning.',
    longDescription:
      'A curated box of our most-looved pastries, packaged in a keepsake box. A thoughtful way to share a fresh morning with someone. Order at least 48 hours ahead so it can be baked fresh.',
    highlights: ['Keepsake packaging', 'Baked fresh to order', 'Order 48 hours ahead'],
    imageLabel: 'Gift box of assorted pastries',
    inStock: true,
    price: { at: true, amount: 42, currency: 'USD', per: 'box', indicative: true },
  },
  {
    id: 'assorted-cookie-tin',
    slug: 'assorted-cookie-tin',
    category: 'gifts',
    name: 'Assorted Cookie Tin',
    shortDescription: 'A tin of assorted baked cookies.',
    longDescription:
      'A tin of assorted baked cookies, ideal for gifting or sharing. Available in a standard mixed selection — contact us for larger or custom orders.',
    highlights: ['Keepsake tin', 'Mixed selection', 'Great for gifting'],
    imageLabel: 'Tin of assorted cookies',
    inStock: true,
    price: { at: true, amount: 24, currency: 'USD', per: 'tin', indicative: true },
  },
]

export const products = productData

export function getProduct(slug) {
  return productData.find((p) => p.slug === slug) || null
}

export function getProductsForCategory(categoryId) {
  return productData.filter((p) => p.category === categoryId)
}

export function formatPrice(price) {
  if (!price) return null
  const symbol = price.currency === 'USD' ? '$' : price.currency
  const base = Number(price.amount).toFixed(2)
  return `${symbol}${base} · per ${price.per}`
}

export default products
