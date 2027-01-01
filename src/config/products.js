/**
 * Product data for The Oven Chronicles.
 *
 * Content notes (kept honest & Google Ads-compliant):
 * - Descriptions are realistic copy for a premium artisan bakery.
 * - NO fabricated awards, certifications, health claims, or reviews.
 * - Products with client-verified pricing carry a plain `price` object
 *   (no `at`/`indicative` flags). The remaining products still use
 *   ILLUSTRATIVE placeholder prices marked with `at: true` and a PLACEHOLDER
 *   comment — they are displayed with a visible "prices are indicative" note
 *   and must be replaced with verified client pricing before going live.
 * - `variants` lists multi-pack options (e.g. Strawberry Buns sets); the base
 *   `price` mirrors the first/lowest variant for cards and fallbacks.
 * - `inStock` reflects a plausible catalog state; set the real values.
 * - `image` points to optimized WebP photos in public/images/.
 * - `imageLabel` is the alt-text source for each photo.
 * - The Jan 2027 batch (added from the client's Drive price list) carries
 *   client-verified pricing and photos sourced from the same Drive folder.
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
    name: 'Barbecue Chicken Sandwich in Focaccia Bread',
    shortDescription: 'BBQ-glazed chicken and crisp greens in herbed focaccia.',
    longDescription:
      'Grilled chicken tossed in smoky barbecue sauce and piled with crisp greens into golden herbed focaccia, toasted until the crust crackles. A hearty sandwich that’s as good at the bakery counter as it is on the go.',
    highlights: ['BBQ-glazed grilled chicken', 'Herbed focaccia bread', 'Made fresh daily'],
    image: '/images/chicken-ciabatta.webp',
    imageLabel: 'Barbecue chicken sandwich in focaccia bread on a wooden board',
    inStock: true,
    // Client-verified pricing (update #6).
    price: { amount: 215, currency: 'INR', per: 'piece' },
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
    name: 'Strawberry Buns',
    shortDescription: 'Soft cream-filled buns crowned with strawberries — in sets of 2, 4 or 6.',
    longDescription:
      'Pillowy soft buns split and filled with lightly sweetened cream, finished with fresh strawberry slices and a dusting of sugar. Best enjoyed the day they’re baked — pick a set of 2, 4 or 6 buns for the family.',
    highlights: ['Fresh cream filling', 'Real strawberry', 'Sets of 2, 4 or 6'],
    image: '/images/strawberry-buns.webp',
    imageLabel: 'Strawberry cream buns dusted with powdered sugar',
    inStock: true,
    // Client-verified pricing (update #3). Base price mirrors the set of 2.
    price: { amount: 219, currency: 'INR', per: 'set of 2' },
    variants: [
      { id: 'set-2', label: 'Set of 2', amount: 219, currency: 'INR' },
      { id: 'set-4', label: 'Set of 4', amount: 419, currency: 'INR' },
      { id: 'set-6', label: 'Set of 6', amount: 599, currency: 'INR' },
    ],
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
  {
    id: 'strawberry-muffin',
    slug: 'strawberry-muffin',
    category: 'pastries',
    name: 'Strawberry Muffin',
    shortDescription: 'Tender muffins baked with fresh strawberry — in packs of 2.',
    longDescription:
      'Muffins baked with real strawberry pieces — tender crumb, golden domes and that first warm bite of fruit. Sold in packs of 2; best enjoyed the day they’re baked.',
    highlights: ['Real strawberry pieces', 'Tender, moist crumb', 'Pack of 2'],
    image: '/images/strawberry-muffin.webp',
    imageLabel: 'Strawberry muffins with fresh strawberries',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 199, currency: 'INR', per: 'pack of 2' },
  },
  {
    id: 'pistachio-mawa-elaichi-muffin',
    slug: 'pistachio-mawa-elaichi-muffin',
    category: 'pastries',
    name: 'Pistachio Mawa Elaichi Muffin',
    shortDescription: 'Mawa-and-cardamom muffins finished with pistachio — packs of 2.',
    longDescription:
      'Classic mawa-elaichi richness meets a tender muffin, finished with pistachio. Fragrant with cardamom and festive in every bite. Sold in packs of 2.',
    highlights: ['Mawa & cardamom', 'Pistachio finish', 'Pack of 2'],
    image: '/images/pistachio-mawa-elaichi-muffin.webp',
    imageLabel: 'Pistachio mawa elaichi muffins',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 199, currency: 'INR', per: 'pack of 2' },
  },
  {
    id: 'blueberry-muffin',
    slug: 'blueberry-muffin',
    category: 'pastries',
    name: 'Blueberry Muffin',
    shortDescription: 'Bakery-style muffins loaded with blueberries — packs of 2.',
    longDescription:
      'Tall-domed muffins studded with blueberries in every bite — moist crumb, lightly sweet and baked in small batches. Sold in packs of 2.',
    highlights: ['Loaded with blueberries', 'Moist crumb', 'Pack of 2'],
    image: '/images/blueberry-muffin.webp',
    imageLabel: 'Blueberry muffins',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 199, currency: 'INR', per: 'pack of 2' },
  },
  {
    id: 'belgian-chocolate-muffin',
    slug: 'belgian-chocolate-muffin',
    category: 'pastries',
    name: 'Belgium Chocolate Muffin',
    shortDescription: 'Rich cocoa muffins with a molten-chocolate centre — packs of 2.',
    longDescription:
      'Deep-chocolate muffins baked with Belgian chocolate for a rich, moist crumb and generous cocoa flavour. Sold in packs of 2 — warm them up for maximum indulgence.',
    highlights: ['Belgian chocolate', 'Rich, moist crumb', 'Pack of 2'],
    image: '/images/belgian-chocolate-muffin.webp',
    imageLabel: 'Belgian chocolate muffins',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 199, currency: 'INR', per: 'pack of 2' },
  },
  {
    id: 'belgian-chocolate-bombs',
    slug: 'belgian-chocolate-bombs',
    category: 'pastries',
    name: 'Belgian Chocolate Bombs',
    shortDescription: 'Glossy little Belgian chocolate bombs — a pack of 4.',
    longDescription:
      'Belgian chocolate bombs in a pack of 4 — rich, glossy and made for slow savouring. A little luxury that’s as nice gifted as it is kept.',
    highlights: ['Belgian chocolate', 'Pack of 4', 'Gift-ready'],
    image: '/images/belgian-chocolate-bombs.webp',
    imageLabel: 'Belgian chocolate bombs',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 120, currency: 'INR', per: 'pack of 4' },
  },
  {
    id: 'oreo-donut',
    slug: 'oreo-donut',
    category: 'pastries',
    name: 'Oreo Donut',
    shortDescription: 'Soft donuts crowned with crushed Oreo cookies — packs of 2.',
    longDescription:
      'Pillowy soft donuts topped with crushed Oreo cookies — chocolatey, crunchy and dangerously good. Sold in packs of 2.',
    highlights: ['Crushed Oreo topping', 'Soft donut', 'Pack of 2'],
    image: '/images/oreo-donut.webp',
    imageLabel: 'Oreo donuts topped with crushed Oreo cookies',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 189, currency: 'INR', per: 'pack of 2' },
  },
  // --- Cakes & Slices ---
  {
    id: 'classic-tiramisu',
    slug: 'classic-tiramisu',
    category: 'sweets',
    name: 'Tiramisu',
    shortDescription: 'Espresso-soaked sponge and mascarpone cream, served in a jar.',
    longDescription:
      'Our take on the classic: generous layers of coffee-soaked sponge and airy mascarpone cream, finished with a cocoa dusting and served in a jar. Cut thick, served cold, eaten happily.',
    highlights: ['Espresso-soaked sponge', 'Mascarpone cream', 'Served in a jar'],
    image: '/images/tiramisu.webp',
    imageLabel: 'Layered tiramisu served in a glass jar',
    inStock: true,
    // Client-verified pricing (update #1).
    price: { amount: 130, currency: 'INR', per: 'jar' },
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
    name: 'Nutella Cheesecake',
    shortDescription: 'Creamy cheesecake with Nutella and roasted hazelnuts.',
    longDescription:
      'A smooth, creamy cheesecake on a crumbly base, swirled with rich Nutella and scattered with roasted hazelnuts. Rich enough for a celebration, friendly enough for a Tuesday.',
    highlights: ['Smooth cheesecake', 'Nutella swirl', 'Roasted hazelnut topping'],
    image: '/images/choco-cheesecake.webp',
    imageLabel: 'Mini nutella cheesecakes topped with roasted hazelnuts',
    inStock: true,
    // Client-verified pricing (update #4; revised per client Drive price list, Jan 2027).
    price: { amount: 215, currency: 'INR', per: 'piece' },
  },
  {
    id: 'biscuit-cheesecake',
    slug: 'biscuit-cheesecake',
    category: 'sweets',
    name: 'Lotus Biscoff Cheesecake',
    shortDescription: 'Cheesecake crowned with a Lotus Biscoff cookie.',
    longDescription:
      'Our playful signature: a cool, creamy cheesecake topped with a whole Lotus Biscoff cookie. The kind of slice people photograph before they eat.',
    highlights: ['Lotus Biscoff crown', 'Cool creamy center', 'Great for gifting'],
    image: '/images/biscuit-cheesecake.webp',
    imageLabel: 'Cheesecake slice topped with a Lotus Biscoff cookie',
    inStock: true,
    // Client-verified pricing (update #5).
    price: { amount: 199, currency: 'INR', per: 'piece' },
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
  {
    id: 'strawberry-cheesecake',
    slug: 'strawberry-cheesecake',
    category: 'sweets',
    name: 'Strawberry Cheesecake',
    shortDescription: 'Creamy cheesecake finished with fresh strawberries.',
    longDescription:
      'A cool, creamy cheesecake on a crumbly base, finished with fresh strawberries. Bright, balanced and the fruitier end of the cheesecake family.',
    highlights: ['Fresh strawberries', 'Cool creamy centre', 'Served by the piece'],
    image: '/images/strawberry-cheesecake.webp',
    imageLabel: 'Strawberry cheesecake',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 215, currency: 'INR', per: 'piece' },
  },
  {
    id: 'blueberry-cheesecake',
    slug: 'blueberry-cheesecake',
    category: 'sweets',
    name: 'Blueberry Cheesecake',
    shortDescription: 'Creamy cheesecake with a blueberry finish.',
    longDescription:
      'Smooth, creamy cheesecake on a crumbly base, topped with blueberries that keep every slice bright and fresh-tasting. Rich, but never heavy.',
    highlights: ['Fresh blueberries', 'Cool creamy centre', 'Served by the piece'],
    image: '/images/blueberry-cheesecake.webp',
    imageLabel: 'Blueberry cheesecake',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 215, currency: 'INR', per: 'piece' },
  },
  {
    id: 'tiramisu-cake-tub',
    slug: 'tiramisu-cake-tub',
    category: 'sweets',
    name: 'Tiramisu Cake Tub',
    shortDescription: 'Coffee-soaked tiramisu layers, served in a generous tub.',
    longDescription:
      'Coffee-soaked sponge and creamy tiramisu layers with a cocoa dusting, served in a generous tub. Made for sharing — or very not made for sharing.',
    highlights: ['Coffee-soaked sponge', 'Creamy tiramisu layers', 'Generous tub'],
    image: '/images/tiramisu-cake-tub.webp',
    imageLabel: 'Tiramisu cake served in a tub',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 160, currency: 'INR', per: 'tub' },
  },
  {
    id: 'strawberry-cake-tub',
    slug: 'strawberry-cake-tub',
    category: 'sweets',
    name: 'Strawberry Cake Tub',
    shortDescription: 'Strawberry cake and cream layered in a tub.',
    longDescription:
      'Soft sponge, lightly sweetened cream and fresh strawberries layered in a tub. A shareable strawberry pick-me-up — or a very personal one.',
    highlights: ['Fresh strawberries', 'Light cream layers', 'Generous tub'],
    image: '/images/strawberry-cake-tub.webp',
    imageLabel: 'Strawberry cake tub with cream and strawberries',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 160, currency: 'INR', per: 'tub' },
  },
  {
    id: 'walnut-brownie',
    slug: 'walnut-brownie',
    category: 'sweets',
    name: 'Walnut Brownie',
    shortDescription: 'Fudgy brownie packed with toasted walnuts.',
    longDescription:
      'A deep, fudgy brownie baked with toasted walnuts in every bite — crackly top, moist centre. The kind that deserves a glass of cold milk.',
    highlights: ['Toasted walnuts', 'Deep fudgy centre', 'Baked fresh daily'],
    image: '/images/walnut-brownie.webp',
    imageLabel: 'Walnut brownie',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 150, currency: 'INR', per: 'piece' },
  },
  {
    id: 'decadent-chocolate-brownie',
    slug: 'decadent-chocolate-brownie',
    category: 'sweets',
    name: 'Decadent Chocolate Brownie',
    shortDescription: 'An intensely chocolatey, fudgy brownie.',
    longDescription:
      'For the pure-chocolate people: a dense, fudgy brownie with an intense chocolate hit and a crackly top. Simple, rich and unapologetic.',
    highlights: ['Intense chocolate', 'Dense and fudgy', 'Crackly top'],
    image: '/images/decadent-chocolate-brownie.webp',
    imageLabel: 'Decadent chocolate brownie',
    inStock: true,
    // Client-verified pricing (client Drive price list, Jan 2027).
    price: { amount: 140, currency: 'INR', per: 'piece' },
  },
  // --- Gifts & Boxes ---
  {
    id: 'signature-cookie-jar',
    slug: 'signature-cookie-jar',
    category: 'gifts',
    name: 'Oats and Cranberry Cookies',
    shortDescription: 'Chewy, buttery oats & cranberry cookies — sold by the kg.',
    longDescription:
      'Our oats & cranberry cookies — chewy, buttery and baked fresh — sold by weight at ₹1,000 per kg. Also available packed in a signature keepsake jar with our label: a gift that’s as nice empty as it is full.',
    highlights: ['Oats & cranberry cookies', 'Sold per kg', 'Keepsake jar available'],
    image: '/images/cookie-jar.webp',
    imageLabel: 'Glass jar of oats and cranberry cookies with a branded label',
    inStock: true,
    // Client-verified pricing (update #2).
    price: { amount: 1000, currency: 'INR', per: 'kg' },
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
  return `${symbol}${formatAmount(price.amount)} · per ${price.per}`
}

/** Format a bare INR amount with Indian digit grouping, no forced decimals. */
export function formatAmount(amount) {
  const n = Number(amount)
  if (!Number.isFinite(n)) return ''
  return Number.isInteger(n) ? n.toLocaleString('en-IN') : n.toFixed(2)
}

/** True when a product's price is still an illustrative placeholder. */
export function isPriceIndicative(product) {
  return !!(product && product.price && (product.price.at || product.price.indicative))
}

export default products