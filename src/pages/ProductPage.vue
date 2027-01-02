<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { useStructuredData } from '@/composables/useStructuredData'
import { getProduct, formatPrice, formatAmount } from '@/config/products'
import { productSeo } from '@/config/seo'
import { useCartStore } from '@/stores/cart'
import { track } from '@/composables/useAnalytics'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug))
const cart = useCartStore()

const seo = computed(() => productSeo(product.value))
useSeo(seo.value || {})

// --- Pack variant selection (e.g. Strawberry Buns sets of 2/4/6) ---
const selectedVariantId = ref(null)
const qty = ref(1)
const justAdded = ref(false)

const variants = computed(() => product.value?.variants || [])
const selectedVariant = computed(
  () => variants.value.find((v) => v.id === selectedVariantId.value) || variants.value[0] || null,
)

// Reset the selection whenever the product changes; default to the first
// (smallest) pack so there is always a valid option selected.
watch(
  () => route.params.slug,
  () => {
    selectedVariantId.value = null
    qty.value = 1
    justAdded.value = false
  },
)

// Unit price: variant amount when a pack is selected, otherwise base price.
const unitPrice = computed(() =>
  selectedVariant.value ? selectedVariant.value.amount : product.value?.price?.amount ?? null,
)
const unitPer = computed(() =>
  selectedVariant.value ? selectedVariant.value.label.toLowerCase() : product.value?.price?.per ?? '',
)
const subtotal = computed(() =>
  typeof unitPrice.value === 'number' ? unitPrice.value * qty.value : null,
)

function selectVariant(id) {
  selectedVariantId.value = id
  justAdded.value = false
}

function changeQty(delta) {
  qty.value = Math.max(1, Math.min(99, qty.value + delta))
  justAdded.value = false
}

function addToBag() {
  if (!product.value) return
  cart.add(product.value, { variant: selectedVariant.value, qty: qty.value })
  track.addToCart(product.value)
  justAdded.value = true
}

const jsonld = computed(() => {
  if (!product.value) return null
  const price = product.value.price
  if (!price) return null

  const availability = product.value.inStock
    ? 'https://schema.org/InStock'
    : 'https://schema.org/OutOfStock'

  const offers = variants.value.length
    ? {
        '@type': 'AggregateOffer',
        lowPrice: String(Math.min(...variants.value.map((v) => v.amount))),
        highPrice: String(Math.max(...variants.value.map((v) => v.amount))),
        priceCurrency: price.currency,
        offerCount: variants.value.length,
        availability,
      }
    : {
        '@type': 'Offer',
        price: String(price.amount),
        priceCurrency: price.currency,
        availability,
      }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.value.name,
    description: product.value.longDescription,
    image: product.value.image || '/images/og-image.jpg',
    offers,
  }
})
useStructuredData(jsonld.value)
</script>

<template>
  <article v-if="product" class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <img
      :src="product.image"
      :alt="product.imageLabel"
      class="aspect-[3/2] w-full rounded-2xl object-cover shadow-soft mb-8"
    />

    <h1 class="font-serif text-4xl text-espresso-900">{{ product.name }}</h1>

    <div class="mt-4 flex items-center gap-3">
      <span class="text-xl font-semibold text-brand-700">
        <template v-if="selectedVariant">
          ₹{{ formatAmount(unitPrice) }} · per {{ unitPer }}
        </template>
        <template v-else>{{ product.price ? formatPrice(product.price) : 'Check prices' }}</template>
      </span>
      <span
        v-if="product.inStock"
        class="text-xs font-medium px-2 py-1 rounded-full bg-brand-50 text-brand-700"
      >
        In stock today
      </span>
    </div>

    <!-- Pack selector (multi-pack products only) -->
    <fieldset v-if="variants.length" class="mt-6">
      <legend class="text-sm font-semibold text-espresso-900">Choose your pack</legend>
      <div class="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Pack size">
        <button
          v-for="variant in variants"
          :key="variant.id"
          type="button"
          role="radio"
          :aria-checked="selectedVariant?.id === variant.id ? 'true' : 'false'"
          class="rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors"
          :class="
            selectedVariant?.id === variant.id
              ? 'border-gold-500 bg-gold-500/10 text-espresso-950'
              : 'border-brand-200 bg-white text-espresso-800/80 hover:border-gold-400'
          "
          @click="selectVariant(variant.id)"
        >
          {{ variant.label }}
          <span class="ml-1.5 font-semibold text-brand-700">₹{{ formatAmount(variant.amount) }}</span>
        </button>
      </div>
    </fieldset>

    <p v-if="!product.price" class="mt-6 text-sm text-espresso-800/70">
      This item is priced on request — contact us to check current pricing.
    </p>

    <p class="mt-8 prose-bakery text-lg">{{ product.longDescription }}</p>

    <ul class="mt-8 grid sm:grid-cols-3 gap-3">
      <li
        v-for="h in product.highlights"
        :key="h"
        class="rounded-md border border-brand-200 bg-white px-4 py-3 text-sm text-espresso-800/80"
      >
        {{ h }}
      </li>
    </ul>

    <!-- Quantity + subtotal + add to bag (multi-pack products) -->
    <div v-if="variants.length" class="mt-10 rounded-xl border border-brand-200 bg-white p-5">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="text-sm font-semibold text-espresso-900">Quantity</span>
          <div class="inline-flex items-center rounded-md border border-brand-200">
            <button
              type="button"
              class="h-9 w-9 text-lg font-semibold text-brand-700 hover:bg-brand-50 disabled:opacity-40"
              :disabled="qty <= 1"
              aria-label="Decrease quantity"
              @click="changeQty(-1)"
            >
              −
            </button>
            <span class="w-10 text-center text-sm font-semibold text-espresso-950" aria-live="polite">
              {{ qty }}
            </span>
            <button
              type="button"
              class="h-9 w-9 text-lg font-semibold text-brand-700 hover:bg-brand-50 disabled:opacity-40"
              :disabled="qty >= 99"
              aria-label="Increase quantity"
              @click="changeQty(1)"
            >
              +
            </button>
          </div>
        </div>
        <p class="text-sm text-espresso-800/80">
          Subtotal
          <span class="ml-2 text-lg font-semibold text-brand-700">₹{{ formatAmount(subtotal) }}</span>
        </p>
      </div>
      <button
        type="button"
        class="mt-4 w-full inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-base font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
        @click="addToBag"
      >
        {{ justAdded ? 'Added to bag ✓' : 'Add to bag' }}
      </button>
      <p class="mt-3 text-xs text-espresso-800/60">
        Reserve online, then confirm pickup or delivery with us — no online payment needed.
      </p>
    </div>

    <div class="mt-10 flex flex-col sm:flex-row gap-3">
      <a
        href="/contact"
        class="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-base font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
      >
        Order for Pickup
      </a>
      <a
        href="/products"
        class="hidden sm:inline-flex items-center justify-center rounded-md border border-brand-300 px-6 py-3 text-base font-semibold text-brand-700 hover:bg-brand-100 transition-colors"
      >
        Back to shop
      </a>
    </div>

    <p class="mt-8 text-sm text-espresso-800/60">
      Availability changes daily. Reserve or place larger orders by contacting us in advance.
    </p>
  </article>

  <article v-else class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-3xl text-espresso-900">Product not found</h1>
    <p class="mt-4 prose-bakery">
      The product you're looking for isn't available.
    </p>
    <a href="/products" class="mt-6 inline-flex text-brand-700 font-semibold hover:underline">
      Back to shop →
    </a>
  </article>
</template>