import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

/**
 * Lightweight pickup-reserve cart.
 *
 * There is no online payment — the cart collects the customer's selection
 * (product + pack variant + quantity) and shows a running subtotal. Checkout
 * happens via the "Order for Pickup" contact/WhatsApp flow.
 *
 * Items persist to localStorage so a refresh doesn't lose the selection.
 */

const STORAGE_KEY = 'oc-cart-v1'

function loadItems() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref(loadItems())

  watch(
    items,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        /* storage unavailable — cart stays in-memory */
      }
    },
    { deep: true },
  )

  /** Total number of units in the cart. */
  const count = computed(() => items.value.reduce((n, item) => n + item.qty, 0))

  /** Running subtotal in INR (unit price × quantity, summed). */
  const subtotal = computed(() =>
    items.value.reduce((n, item) => n + item.unitPrice * item.qty, 0),
  )

  /**
   * Add a product (and optionally a pack variant) to the cart.
   * Same slug + variant merges into one line, incrementing quantity.
   */
  function add(product, { variant = null, qty = 1 } = {}) {
    if (!product || qty < 1) return
    const unitPrice = variant ? variant.amount : product.price?.amount
    if (typeof unitPrice !== 'number') return

    const key = variant ? `${product.slug}:${variant.id}` : product.slug
    const existing = items.value.find((item) => item.key === key)
    if (existing) {
      existing.qty += qty
      return
    }
    items.value.push({
      key,
      slug: product.slug,
      name: product.name,
      image: product.image || null,
      variantLabel: variant ? variant.label : null,
      unitPrice,
      qty,
    })
  }

  function remove(key) {
    items.value = items.value.filter((item) => item.key !== key)
  }

  function setQty(key, qty) {
    const item = items.value.find((i) => i.key === key)
    if (item) item.qty = Math.max(1, Math.min(99, qty))
  }

  function clear() {
    items.value = []
  }

  return { items, count, subtotal, add, remove, setQty, clear }
})

export default useCartStore