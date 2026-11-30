<script setup>
import { useSeo } from '@/composables/useSeo'
import { categories, getProductsForCategory, formatPrice } from '@/config/products'
import IndicativePriceNote from '@/components/IndicativePriceNote.vue'

useSeo()
</script>

<template>
  <article class="max-w-4xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Our Menu</h1>
    <p class="mt-4 prose-bakery text-lg">
      Explore Oven Chronicles’ daily menu of artisan breads, pastries, rolls and seasonal
      cakes. Ask in store about today’s baked-fresh selection.
    </p>

    <div class="mt-6">
      <IndicativePriceNote />
    </div>

    <section v-for="cat in categories" :key="cat.id" class="mt-12">
      <h2 class="mt-0">{{ cat.name }}</h2>
      <p class="prose-bakery">{{ cat.blurb }}</p>

      <ul class="space-y-5">
        <li
          v-for="product in getProductsForCategory(cat.id)"
          :key="product.id"
          class="flex justify-between gap-4 border-b border-brand-100 pb-5"
        >
          <div class="min-w-0">
            <h3 class="font-semibold text-espresso-900">{{ product.name }}</h3>
            <p class="mt-1 text-sm text-espresso-800/70 leading-relaxed">
              {{ product.shortDescription }}
            </p>
          </div>
          <span class="flex-shrink-0 text-sm font-semibold text-brand-700 whitespace-nowrap">
            {{ formatPrice(product.price) }}
          </span>
        </li>
      </ul>
    </section>

    <p class="mt-12 text-sm text-espresso-800/60">
      Menu selection changes daily. Some items — like cakes and gift boxes — are made to
      order; ask in store or contact us for timing.
    </p>
  </article>
</template>
