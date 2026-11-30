<script setup>
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { track } from '@/composables/useAnalytics'
import { categories, getProductsForCategory } from '@/config/products'
import { business } from '@/config/business'

useSeo()
useStructuredData(organizationData())

const breadItems = getProductsForCategory('bread')

function onCta(name) {
  track.cta(name, { location: 'home' })
}
</script>

<template>
  <article>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-brand-50 border-b border-brand-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
        <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 leading-tight animate-fade-in">
          {{ business.tagline }}
        </h1>
        <p
          class="mt-6 max-w-2xl mx-auto text-lg text-espresso-800/70 animate-fade-up"
        >
          {{ business.tagline }} — baked fresh in small batches every day, available for
          local pickup and delivery in {{ business.serviceArea.split(' and ')[0] }}.
        </p>
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/menu"
            class="inline-flex items-center justify-center rounded-md bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-soft hover:bg-brand-700 transition-colors"
            @click="onCta('view-menu')"
          >
            Explore the Menu
          </a>
          <a
            href="/contact"
            class="inline-flex items-center justify-center rounded-md border border-brand-300 px-6 py-3 text-base font-semibold text-brand-700 hover:bg-brand-100 transition-colors"
            @click="onCta('order-pickup')"
          >
            Order for Pickup
          </a>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <h2 class="sr-only">What we bake</h2>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <a
          v-for="cat in categories"
          :key="cat.id"
          :href="cat.id === 'bread' ? '/menu' : '/products'"
          class="group rounded-xl border border-brand-200 bg-white p-6 shadow-soft hover:shadow-lg transition-shadow"
        >
          <h3 class="font-serif text-xl text-espresso-900 group-hover:text-brand-700">
            {{ cat.name }}
          </h3>
          <p class="mt-2 text-sm text-espresso-800/70 leading-relaxed">{{ cat.blurb }}</p>
        </a>
      </div>
    </section>

    <!-- Featured bread -->
    <section class="bg-white border-y border-brand-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 class="font-serif text-3xl text-espresso-900">Fresh from the oven daily</h2>
          <p class="mt-4 prose-bakery">
            {{ breadItems[0]?.longDescription || 'Every loaf is baked in small batches throughout the day so you get bread at its freshest.' }}
          </p>
          <ul class="mt-4 space-y-2">
            <li v-for="item in breadItems.slice(0, 3)" :key="item.id" class="flex items-center gap-2 text-sm text-espresso-800/80">
              <span class="text-brand-600" aria-hidden="true">•</span>
              {{ item.name }}
            </li>
          </ul>
          <a
            href="/menu"
            class="mt-6 inline-flex text-brand-700 font-semibold hover:underline"
            @click="onCta('see-bread')"
          >
            See the full menu →
          </a>
        </div>
        <div
          class="aspect-[4/3] rounded-2xl bg-gradient-to-br from-brand-200 to-brand-400 shadow-soft"
          role="img"
          :aria-label="breadItems[0]?.imageLabel || 'Fresh artisan bread'"
        ></div>
      </div>
    </section>

    <!-- Delivery -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
      <h2 class="font-serif text-3xl text-espresso-900">Pickup or local delivery</h2>
      <p class="mt-4 max-w-2xl mx-auto prose-bakery">
        {{ business.serviceArea }}.
        <span v-if="business.delivery.enabled">
          Orders must be placed {{ business.delivery.orderCutoff }}.
        </span>
      </p>
      <a
        href="/shipping-and-delivery"
        class="mt-6 inline-flex text-brand-700 font-semibold hover:underline"
      >
        Learn about delivery
      </a>
    </section>
  </article>
</template>
