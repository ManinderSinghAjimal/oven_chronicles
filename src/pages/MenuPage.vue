<script setup>
import { useSeo } from '@/composables/useSeo'
import { categories, getProductsForCategory, formatPrice } from '@/config/products'
import PriceNote from '@/components/PriceNote.vue'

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
      <PriceNote />
    </div>

    <section v-for="cat in categories" :key="cat.id" class="mt-12">
      <div class="flex items-end gap-4">
        <img
          v-if="cat.image"
          :src="cat.image"
          :alt="`${cat.name} at The Oven Chronicles`"
          loading="lazy"
          class="h-20 w-20 rounded-xl object-cover ring-1 ring-gold-300/60"
        />
        <div>
          <h2 class="mt-0 mb-0">{{ cat.name }}</h2>
          <p class="prose-bakery mt-2">{{ cat.blurb }}</p>
        </div>
      </div>

      <ul class="space-y-5">
        <li
          v-for="product in getProductsForCategory(cat.id)"
          :key="product.id"
          class="flex items-center justify-between gap-4 border-b border-brand-100 pb-5"
        >
          <img
            v-if="product.image"
            :src="product.image"
            :alt="product.imageLabel"
            loading="lazy"
            class="h-16 w-16 rounded-lg object-cover flex-shrink-0"
          />
          <div class="min-w-0 flex-1">
            <h3 class="font-semibold text-espresso-900">
              <a :href="`/products/${product.slug}`" class="hover:text-brand-700">
                {{ product.name }}
              </a>
            </h3>
            <p class="mt-1 text-sm text-espresso-800/70 leading-relaxed">
              {{ product.shortDescription }}
            </p>
          </div>
          <span class="flex-shrink-0 text-sm font-semibold text-brand-700 whitespace-nowrap">
            {{ product.price ? formatPrice(product.price) : 'Check prices' }}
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
