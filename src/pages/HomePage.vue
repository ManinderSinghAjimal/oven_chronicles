<script setup>
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { track } from '@/composables/useAnalytics'
import { categories, getProductsForCategory, formatPrice } from '@/config/products'
import { business } from '@/config/business'

useSeo()
useStructuredData(organizationData())

const savories = getProductsForCategory('bread')
const pastries = getProductsForCategory('pastries')
const sweets = getProductsForCategory('sweets')
const gifts = getProductsForCategory('gifts')

// Hand-picked highlights for the editorial grid.
const featured = [
  sweets.find((p) => p.slug === 'classic-tiramisu'),
  pastries.find((p) => p.slug === 'strawberry-cream-buns'),
  gifts.find((p) => p.slug === 'signature-cookie-jar'),
  savories.find((p) => p.slug === 'mushroom-tartlets'),
  sweets.find((p) => p.slug === 'biscuit-cheesecake'),
  savories.find((p) => p.slug === 'grilled-chicken-ciabatta'),
].filter(Boolean)

const marqueeWords = [
  'Slow-risen doughs',
  'Small batches',
  'Fresh fruit daily',
  'Baked with love',
  'Served with passion',
]

function onCta(name) {
  track.cta(name, { location: 'home' })
}
</script>

<template>
  <article>
    <!-- ============ Hero: dark, editorial, real photo ============ -->
    <section class="grain relative overflow-hidden bg-espresso-950">
      <img
        src="/images/hero-focaccia.webp"
        alt="Olive and sun-dried tomato focaccia, baked fresh at The Oven Chronicles"
        class="absolute inset-0 h-full w-full object-cover opacity-60 animate-ken-burns"
      />
      <!-- Warm gradient wash so type stays readable -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/55 to-espresso-950/30"
        aria-hidden="true"
      ></div>

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 min-h-[78vh] flex flex-col justify-end pb-20 pt-32">
        <p class="text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-400 animate-fade-in">
          The Oven Chronicles · Artisan Bakery
        </p>
        <h1
          class="mt-4 max-w-3xl font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-brand-50 animate-fade-up"
        >
          Baked with love,<br />
          <span class="text-gold-300 italic">served with passion.</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg text-brand-50/80 animate-fade-up">
          Small-batch breads, cakes and bakes from our oven to your table — fresh every
          morning in {{ business.contact.area }}.
        </p>
        <div class="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3 animate-fade-up">
          <a
            href="/menu"
            class="inline-flex items-center justify-center rounded-full bg-gold-500 px-7 py-3.5 text-base font-semibold text-espresso-950 shadow-glow hover:bg-gold-400 transition-colors"
            @click="onCta('view-menu')"
          >
            Explore the Menu
          </a>
          <a
            href="/contact"
            class="inline-flex items-center justify-center rounded-full border border-gold-500/50 px-7 py-3.5 text-base font-semibold text-gold-300 hover:bg-gold-500 hover:text-espresso-950 transition-colors"
            @click="onCta('order-pickup')"
          >
            Order for Pickup
          </a>
        </div>
        <p class="mt-5 text-sm text-brand-50/75 animate-fade-up">
          Or call to order:
          <a
            :href="`tel:${business.contact.phoneE164}`"
            class="font-semibold text-gold-300 hover:text-gold-200 transition-colors"
            @click="track.phoneCall()"
          >
            {{ business.contact.phone }}
          </a>
        </p>
      </div>
    </section>

    <!-- ============ Marquee strip ============ -->
    <section class="bg-gold-500 text-espresso-950 overflow-hidden border-y border-gold-600/40">
      <div class="flex whitespace-nowrap py-3 animate-marquee" aria-hidden="true">
        <template v-for="dup in 2" :key="dup">
          <span
            v-for="word in marqueeWords"
            :key="`${dup}-${word}`"
            class="mx-6 text-sm font-semibold uppercase tracking-[0.18em]"
          >
            {{ word }} <span class="mx-2 opacity-50">✦</span>
          </span>
        </template>
      </div>
      <p class="sr-only">
        Slow-risen doughs, small batches, fresh fruit daily — baked with love, served with passion.
      </p>
    </section>

    <!-- ============ Categories: photo cards ============ -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p class="text-xs uppercase tracking-[0.25em] text-gold-700">What we bake</p>
          <h2 class="mt-2 font-serif text-3xl sm:text-4xl text-espresso-900 flourish">
            Four counters, one oven
          </h2>
        </div>
        <a href="/menu" class="text-sm font-semibold text-gold-700 hover:text-gold-800" @click="onCta('see-menu')">
          See everything →
        </a>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <a
          v-for="cat in categories"
          :key="cat.id"
          :href="`/products?category=${cat.id}`"
          class="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-lift transition-shadow"
          @click="onCta(`category:${cat.id}`)"
        >
          <img
            :src="cat.image"
            :alt="`${cat.name} — ${cat.blurb}`"
            loading="lazy"
            class="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/25 to-transparent"></div>
          <div class="absolute inset-x-0 bottom-0 p-5">
            <h3 class="font-serif text-xl text-brand-50">{{ cat.name }}</h3>
            <p class="mt-1 text-sm text-brand-50/75 leading-snug">{{ cat.blurb }}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- ============ Featured picks ============ -->
    <section class="bg-espresso-950 grain relative">
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div class="text-center">
          <p class="text-xs uppercase tracking-[0.25em] text-gold-400">House favourites</p>
          <h2 class="mt-2 font-serif text-3xl sm:text-4xl text-brand-50 flourish flourish-center">
            The ones people come back for
          </h2>
        </div>

        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <a
            v-for="product in featured"
            :key="product.id"
            :href="`/products/${product.slug}`"
            class="group flex flex-col overflow-hidden rounded-2xl bg-espresso-900 ring-1 ring-gold-500/15 hover:ring-gold-500/40 transition-all"
            @click="onCta(`featured:${product.slug}`)"
          >
            <div class="overflow-hidden">
              <img
                :src="product.image"
                :alt="product.imageLabel"
                loading="lazy"
                class="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div class="flex flex-col flex-1 p-5">
              <div class="flex items-start justify-between gap-3">
                <h3 class="font-serif text-lg text-brand-50 group-hover:text-gold-300 transition-colors">
                  {{ product.name }}
                </h3>
                <span class="flex-shrink-0 text-sm font-semibold text-gold-400">
                  {{ product.price ? formatPrice(product.price) : 'Check prices' }}
                </span>
              </div>
              <p class="mt-2 text-sm text-brand-50/60 leading-relaxed flex-1">
                {{ product.shortDescription }}
              </p>
            </div>
          </a>
        </div>

        <p class="mt-8 text-center text-xs text-brand-50/40">
          Prices may vary with season and availability. Some items are priced on request.
        </p>

        <div class="mt-8 text-center">
          <a
            href="/products"
            class="inline-flex items-center justify-center rounded-full border border-gold-500/50 px-7 py-3 text-sm font-semibold text-gold-300 hover:bg-gold-500 hover:text-espresso-950 transition-colors"
            @click="onCta('shop-all')"
          >
            Shop all baked goods
          </a>
        </div>
      </div>
    </section>

    <!-- ============ Story / Chronicle moment ============ -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <div class="relative">
          <img
            src="/images/brownie-story.webp"
            alt="A fudgy chocolate brownie surrounded by marigolds"
            loading="lazy"
            class="w-full rounded-2xl shadow-lift"
          />
          <img
            src="/images/macarons.webp"
            alt="Blue macarons with chocolate ganache"
            loading="lazy"
            class="hidden sm:block absolute -bottom-8 -right-4 w-40 rounded-xl ring-4 ring-brand-50 shadow-lift lg:w-48"
          />
        </div>
        <div>
          <p class="text-xs uppercase tracking-[0.25em] text-gold-700">Our chronicle</p>
          <h2 class="mt-2 font-serif text-3xl sm:text-4xl text-espresso-900 flourish">
            Every bake tells a story
          </h2>
          <p class="mt-6 prose-bakery text-lg">
            Oven Chronicles began the way most good bakeries do — with a hot oven, a
            borrowed recipe and a stubborn belief that small batches taste better.
          </p>
          <p class="prose-bakery">
            We still mix by hand where it matters, ferment slowly, and bake through the
            day so what you pick up this afternoon was in the oven this morning. No
            shortcuts, no freezer aisle — just bread, buns, cakes and the occasional
            brownie that ruins your diet in the best way.
          </p>
          <a
            href="/about"
            class="mt-6 inline-flex text-gold-700 font-semibold hover:text-gold-800"
            @click="onCta('about')"
          >
            Read our story →
          </a>
        </div>
      </div>
    </section>

    <!-- ============ Delivery / visit CTA ============ -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
      <div class="grain relative overflow-hidden rounded-3xl bg-espresso-950 text-center px-6 py-16">
        <div class="relative z-10">
          <h2 class="font-serif text-3xl sm:text-4xl text-brand-50">Pickup or local delivery</h2>
          <p class="mt-4 max-w-2xl mx-auto text-brand-50/70">
            {{ business.serviceArea }}.
            <span v-if="business.delivery.enabled">
              Orders must be placed {{ business.delivery.orderCutoff }}.
            </span>
          </p>
          <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/contact"
              class="inline-flex items-center justify-center rounded-full bg-gold-500 px-7 py-3 text-base font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
              @click="onCta('order-pickup-footer')"
            >
              Order for Pickup
            </a>
            <a
              href="/shipping-and-delivery"
              class="inline-flex items-center justify-center rounded-full border border-gold-500/40 px-7 py-3 text-base font-semibold text-gold-300 hover:bg-gold-500 hover:text-espresso-950 transition-colors"
            >
              Learn about delivery
            </a>
          </div>
        </div>
      </div>
    </section>
  </article>
</template>