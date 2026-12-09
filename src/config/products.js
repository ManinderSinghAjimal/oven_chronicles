/**
 * Product data for The Oven Chronicles.
 *
 * Content notes (kept honest & Google Ads-compliant):
 * - Descriptions are realistic copy for a premium artisan bakery.
 * - NO fabricated awards, certifications, health claims, or reviews.
 * - `price` values are ILLUSTRATIVE placeholders. They are displayed with a
 *   visible "prices are indicative" note and must be replaced with verified
 *   client pricing before going live (see PLACEHOLDER comments).
 * - `inStock` reflects a plausible catalog state; set the real values.
 * - `image` points to optimized WebP photos in public/images/.
 * - `imageLabel` is the alt-text source for each photo.
 */

export const categories = [
  {
    id: 'bread',
    name: 'Breads & Bakes',
    blurb: 'Focaccia, ciabatta sandwiches and savory bakes from the oven.',
    image: '/images/hero-focaccia.webp',
  },
  {
    id: 'pastries',
    name: 'Buns & Pastries',
    blurb: 'Cream-filled buns, macarons and sweet bakes made fresh daily.',
    image: '/images/strawberry-buns.webp',
  },
  {
    id: 'sweets',
    name: 'Cakes & Slices',
    blurb: 'Layer cakes, cheesecakes and classic slices by the piece.',
    image: '/images/tiramisu.webp',
  },
  {
    id: 'gifts',
    name: 'Gifts & Boxes',
    blurb: 'Signature jars, boxed slices and curated gift boxes.',
    image: '/images/cookie-jar.webp',
  },
]

const productData = [
  // --- Breads & Bakes ---
  {
    id: 'olive-tomato-focaccia',
    slug: 'olive-tomato-focaccia',
    category: 'bread',
    name: 'Olive & Sun-dried Tomato Focaccia',
    shortDescription: 'Airy focaccia studded with olives and sun-dried tomatoes.',
    longDescription:
      'Our signature focaccia is slow-risen for an open, airy crumb, then topped with briny olives and sun-dried tomatoes before baking to a golden, olive-oil-kissed crust. Perfect on its own or alongside a meal.',
    highlights: ['Slow-risen dough', 'Olives & sun-dried tomato', 'Baked fresh daily'],
    image: '/images/hero-focaccia.webp',
    imageLabel: 'Olive and sun-dried tomato focaccia on a slate board',
    inStock: true,
    // PLACEHOLDER: illustrative price — replace with verified pricing.
    price: { at: true, amount: 8, currency: 'INR', per: 'piece' },
  },
  {
    id: 'grilled-chicken-ciabatta',
    slug: 'grilled-chicken-ciabatta',
    category: 'bread',
    name: 'Grilled Chicken Ciabatta',
    shortDescription: 'Chicken ciabatta with greens — hearty and toasted.',
    longDescription:
      'Grilled chicken and crisp greens piled into a golden ciabatta roll, toasted until the crust crackles. A satisfying sandwich that’s as good at the bakery counter as it is on the go.',
    highlights: ['Toasted ciabatta', 'Grilled chicken', 'Made fresh daily'],
    image: '/images/chicken-ciabatta.webp',
    imageLabel: 'Grilled chicken ciabatta sandwich on a wooden board',
    inStock: true,
    price: { at: true, amount: 9, currency: 'INR', per: 'each' },
  },
  {
    id: 'garden-toast-triangles',
    slug: 'garden-toast-triangles',
    category: 'bread',
    name: 'Garden Toast Triangles',
    shortDescription: 'Toasted triangles loaded with garden vegetables and cheese.',
    longDescription:
      'Golden toast triangles topped with garden-fresh vegetables, herbs and melted cheese. Baked to order so the edges stay crisp and the topping stays warm.',
    highlights: ['Garden vegetables', 'Baked to order', 'Great for sharing'],
    image: '/images/veggie-toast.webp',
    imageLabel: 'Vegetable toast triangles on a slate tray',
    inStock: true,
    price: { at: true, amount: 6, currency: 'INR', per: 'plate' },
  },
  {
    id: 'pizza-bite-cups',
    slug: 'pizza-bite-cups',
    category: 'bread',
    name: 'Pizza Bite Cups',
    shortDescription: 'Crispy pastry cups with pizza-style toppings.',
    longDescription:
      'Little cups of crisp pastry filled with savory pizza-style toppings — melty cheese, peppers and more. Baked in batches through the day for a warm, grab-and-go bite.',
    highlights: ['Crisp pastry cups', 'Savory toppings', 'Baked in small batches'],
    image: '/images/pizza-cups.webp',
    imageLabel: 'Pizza bite cups topped with olives and peppers',
    inStock: true,
    price: { at: true, amount: 5, currency: 'INR', per: 'box of 4' },
  },
  {
    id: 'mushroom-tartlets',
    slug: 'mushroom-tartlets',
    category: 'bread',
    name: 'Mushroom Tartlets',
    shortDescription: 'Buttery tartlets with a savory mushroom filling.',
    longDescription:
      'A buttery tart shell filled with a creamy mushroom filling and baked until bubbling. An elegant savory bite for tea time or a light lunch.',
    highlights: ['Buttery shell', 'Creamy mushroom filling', 'Baked fresh daily'],
    image: '/images/mushroom-tartlets.webp',
    imageLabel: 'Mushroom tartlets arranged on a black slate plate',
    inStock: true,
    price: { at: true, amount: 7, currency: 'INR', per: 'box of 6' },
  },
  // --- Buns & Pastries ---
  {
    id: 'strawberry-cream-buns',
    slug: 'strawberry-cream-buns',
    category: 'pastries',
    name: 'Strawberry Cream Buns',
    shortDescription: 'Soft buns filled with cream and crowned with strawberries.',
    longDescription:
      'Pillowy soft buns split and filled with lightly sweetened cream, finished with fresh strawberry slices and a dusting of sugar. Best enjoyed the day they’re baked.',
    highlights: ['Fresh cream filling', 'Real strawberry', 'Dusted with sugar'],
    image: '/images/strawberry-buns.webp',
    imageLabel: 'Strawberry cream buns dusted with powdered sugar',
    inStock: true,
    price: { at: true, amount: 6, currency: 'INR', per: 'pair' },
  },
  {
    id: 'choco-knot-buns',
    slug: 'choco-knot-buns',
    category: 'pastries',
    name: 'Chocolate Knot Buns',
    shortDescription: 'Knot-rolled buns drizzled with chocolate and almonds.',
    longDescription:
      'Soft, knot-rolled buns drizzled generously with chocolate and scattered with toasted almonds. Rich, warm and made for washing down with something hot.',
    highlights: ['Chocolate drizzle', 'Toasted almonds', 'Served warm on request'],
    image: '/images/choco-knot-buns.webp',
    imageLabel: 'Chocolate knot buns with almonds in a box',
    inStock: true,
    price: { at: true, amount: 8, currency: 'INR', per: 'box of 4' },
  },
  {
    id: 'chocolate-macarons',
    slug: 'chocolate-macarons',
    category: 'pastries',
    name: 'Chocolate Macarons',
    shortDescription: 'Vibrant macaron shells with a chocolate ganache center.',
    longDescription:
      'Delicate almond meringue shells with a smooth chocolate ganache filling. Baked in small batches, so the shells may vary slightly — each one is uniquely ours.',
    highlights: ['Almond meringue shells', 'Chocolate ganache', 'Small-batch baked'],
    image: '/images/macarons.webp',
    imageLabel: 'Blue macarons with chocolate filling on a plate',
    inStock: true,
    price: { at: true, amount: 9, currency: 'INR', per: 'box of 4' },
  },
  // --- Cakes & Slices ---
  {
    id: 'classic-tiramisu',
    slug: 'classic-tiramisu',
    category: 'sweets',
    name: 'Classic Tiramisu',
    shortDescription: 'Layers of espresso-soaked sponge and mascarpone cream.',
    longDescription:
      'Our take on the classic: generous layers of coffee-soaked sponge and airy mascarpone cream, finished with a cocoa dusting. Cut thick, served cold, eaten happily.',
    highlights: ['Espresso-soaked sponge', 'Mascarpone cream', 'Cocoa finish'],
    image: '/images/tiramisu.webp',
    imageLabel: 'Tiramisu slice in a glass on wooden beads',
    inStock: true,
    price: { at: true, amount: 8, currency: 'INR', per: 'slice' },
  },
  {
    id: 'fruit-cream-cake',
    slug: 'fruit-cream-cake',
    category: 'sweets',
    name: 'Fresh Fruit Cream Cake',
    shortDescription: 'Light sponge, whipped cream and a crown of fresh fruit.',
    longDescription:
      'Layers of light sponge and whipped cream crowned with seasonal fruit and a jewel of pomegranate. Fresh, airy and never too sweet — the slice that disappears first.',
    highlights: ['Seasonal fresh fruit', 'Whipped cream', 'Light sponge layers'],
    image: '/images/fruit-cream-cake.webp',
    imageLabel: 'Fruit cream cake slices with pomegranate and mint',
    inStock: true,
    price: { at: true, amount: 7, currency: 'INR', per: 'slice' },
  },
  {
    id: 'choco-berry-slice',
    slug: 'choco-berry-slice',
    category: 'sweets',
    name: 'Chocolate Berry Slice',
    shortDescription: 'Dark chocolate layers with berry compote and cream.',
    longDescription:
      'Deep chocolate cake layers with bright berry compote and a cloud of chocolate cream, finished with a fresh strawberry. Dark, bright and balanced.',
    highlights: ['Dark chocolate layers', 'Berry compote', 'Fresh strawberry finish'],
    image: '/images/choco-berry-cake.webp',
    imageLabel: 'Chocolate cake slices with strawberries and chocolate swirls',
    inStock: true,
    price: { at: true, amount: 8, currency: 'INR', per: 'slice' },
  },
  {
    id: 'choco-nut-cheesecake',
    slug: 'choco-nut-cheesecake',
    category: 'sweets',
    name: 'Chocolate Nut Cheesecake',
    shortDescription: 'Creamy cheesecake with chocolate ganache and nuts.',
    longDescription:
      'A smooth, creamy cheesecake on a crumbly base, draped with chocolate and scattered with nuts. Rich enough for a celebration, friendly enough for a Tuesday.',
    highlights: ['Smooth cheesecake', 'Chocolate ganache', 'Crunchy nut topping'],
    image: '/images/choco-cheesecake.webp',
    imageLabel: 'Chocolate cheesecake slice with nuts on a wooden board',
    inStock: true,
    price: { at: true, amount: 8, currency: 'INR', per: 'slice' },
  },
  {
    id: 'biscuit-cheesecake',
    slug: 'biscuit-cheesecake',
    category: 'sweets',
    name: 'Biscuit-Topped Cheesecake',
    shortDescription: 'Cheesecake crowned with a decorative baked biscuit.',
    longDescription:
      'Our playful signature: a cool, creamy cheesecake topped with a decoratively baked biscuit. The kind of slice people photograph before they eat.',
    highlights: ['Signature biscuit crown', 'Cool creamy center', 'Great for gifting'],
    image: '/images/biscuit-cheesecake.webp',
    imageLabel: 'Cheesecake slice topped with a decorative biscuit',
    inStock: true,
    price: { at: true, amount: 8, currency: 'INR', per: 'slice' },
  },
  {
    id: 'mango-cream-cake',
    slug: 'mango-cream-cake',
    category: 'sweets',
    name: 'Mango Cream Cake',
    shortDescription: 'Sponge and cream with real mango, finished with mint.',
    longDescription:
      'Layers of soft sponge and lightly sweetened cream with real mango and a mint finish. Bright, seasonal and made with fruit at its ripest.',
    highlights: ['Real mango', 'Lightly sweetened cream', 'Seasonal fruit'],
    image: '/images/mango-cream-cake.webp',
    imageLabel: 'Mango cream cake slices with mint and crisp garnish',
    inStock: true,
    price: { at: true, amount: 7, currency: 'INR', per: 'slice' },
  },
  {
    id: 'hazelnut-brownie',
    slug: 'hazelnut-brownie',
    category: 'sweets',
    name: 'Hazelnut Fudge Brownie',
    shortDescription: 'A deep, fudgy brownie under a hazelnut chocolate lid.',
    longDescription:
      'A dense, fudgy brownie baked deep and dark, finished with a chocolate top and toasted hazelnuts. The corners are the best part — we won’t judge.',
    highlights: ['Deep fudgy center', 'Toasted hazelnuts', 'Baked dark and slow'],
    image: '/images/brownie-story.webp',
    imageLabel: 'Chocolate brownie with hazelnuts on a plate',
    inStock: true,
    price: { at: true, amount: 5, currency: 'INR', per: 'piece' },
  },
  // --- Gifts & Boxes ---
  {
    id: 'signature-cookie-jar',
    slug: 'signature-cookie-jar',
    category: 'gifts',
    name: 'Signature Cookie Jar',
    shortDescription: 'Our oats & cranberry cookies in a branded keepsake jar.',
    longDescription:
      'Our oats & cranberry cookies — chewy, buttery and baked fresh — packed in a signature keepsake jar with our label. A gift that’s as nice empty as it is full.',
    highlights: ['Branded keepsake jar', 'Oats & cranberry cookies', 'Freshly baked'],
    image: '/images/cookie-jar.webp',
    imageLabel: 'Glass jar of oats and cranberry cookies with a branded label',
    inStock: true,
    price: { at: true, amount: 18, currency: 'INR', per: 'jar', indicative: true },
  },
  {
    id: 'boxed-cake-slices',
    slug: 'boxed-cake-slices',
    category: 'gifts',
    name: 'Boxed Cake Slices',
    shortDescription: 'Elegant layered slices, boxed for gifting.',
    longDescription:
      'Our layered celebration slices — including gold-accented chocolate designs — boxed neatly for gifting or a treat delivered somewhere else. Order ahead for custom designs.',
    highlights: ['Keepsake box', 'Celebration-worthy designs', 'Order 48 hours ahead'],
    image: '/images/gift-cake-box.webp',
    imageLabel: 'Boxed layered cake slices with gold accents',
    inStock: true,
    price: { at: true, amount: 10, currency: 'INR', per: 'box', indicative: true },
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
  const symbol = price.currency === 'INR' ? '₹' : price.currency
  const base = Number(price.amount).toFixed(2)
  return `${symbol}${base} · per ${price.per}`
}

export default products