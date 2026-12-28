<script setup>
import { useSeo } from '@/composables/useSeo'
import { track } from '@/composables/useAnalytics'

useSeo({
  title: 'Page Not Found | Oven Chronicles',
  description: "The page you're looking for couldn't be found. Return to the Oven Chronicles home.",
  image: '/images/og-image.jpg',
})
</script>

<template>
  <article class="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
    <p class="text-6xl font-serif text-brand-600">404</p>
    <h1 class="mt-4 font-serif text-3xl text-espresso-900">We couldn't find that page</h1>
    <p class="mt-4 prose-bakery text-lg">
      The page you're looking for may have been moved, removed, or never existed.
    </p>
    <a
      href="/"
      class="mt-8 inline-flex rounded-md bg-gold-500 px-6 py-3 text-base font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
      @click="track.cta('return_home', { location: 'not_found' })"
    >
      Back to Home
    </a>
  </article>
</template>
