<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { useStructuredData } from '@/composables/useStructuredData'
import { getProduct, formatPrice } from '@/config/products'
import { productSeo } from '@/config/seo'
import IndicativePriceNote from '@/components/IndicativePriceNote.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug))

const seo = computed(() => productSeo(product.value))
useSeo(seo.value || {})

const jsonld = computed(() => {
  if (!product.value) return null
  const price = product.value.price
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.value.name,
    description: product.value.longDescription,
    image: product.value.image || '/images/og-image.jpg',
    ...(price ? {
      offers: {
        '@type': 'Offer',
        price: String(price.amount),
        priceCurrency: price.currency,
        availability: product.value.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      },
    } : {}),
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
      <span class="text-xl font-semibold text-brand-700">{{ formatPrice(product.price) }}</span>
      <span
        v-if="product.inStock"
        class="text-xs font-medium px-2 py-1 rounded-full bg-brand-50 text-brand-700"
      >
        In stock today
      </span>
    </div>

    <div class="mt-6">
      <IndicativePriceNote />
    </div>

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
