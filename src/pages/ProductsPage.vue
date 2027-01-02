<script setup>
import { useSeo } from '@/composables/useSeo'
import { categories, products, formatPrice } from '@/config/products'
import { business } from '@/config/business'
import PriceNote from '@/components/PriceNote.vue'

useSeo()
</script>

<template>
  <article class="max-w-6xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Shop Artisan Baked Goods</h1>
    <p class="mt-4 prose-bakery text-lg">
      Shop Oven Chronicles for artisan breads, pastries, cakes and gift boxes. Available
      for pickup at our store in {{ business.contact.area }}.
    </p>

    <div class="mt-6">
      <PriceNote />
    </div>

    <section class="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <a
        v-for="product in products"
        :key="product.id"
        :href="`/products/${product.slug}`"
        class="group flex flex-col rounded-xl border border-brand-200 bg-white overflow-hidden shadow-soft hover:shadow-lg transition-shadow"
      >
        <img
          :src="product.image"
          :alt="product.imageLabel"
          loading="lazy"
          class="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div class="flex flex-col flex-1 p-5">
          <div class="flex items-start justify-between gap-3">
            <h2 class="font-serif text-lg text-espresso-900 group-hover:text-brand-700">
              {{ product.name }}
            </h2>
            <span class="flex-shrink-0 text-sm font-semibold text-brand-700">
              {{ product.price ? formatPrice(product.price) : 'Check prices' }}
            </span>
          </div>
          <p class="mt-2 text-sm text-espresso-800/70 leading-relaxed flex-1">
            {{ product.shortDescription }}
          </p>
          <span class="mt-3 inline-flex w-fit text-sm font-semibold text-brand-700 group-hover:underline">
            View details →
          </span>
        </div>
      </a>
    </section>

    <p class="mt-12 text-sm text-espresso-800/60">
      Stock varies daily. Reserve larger or custom orders by contacting us ahead of time.
    </p>
  </article>
</template>
