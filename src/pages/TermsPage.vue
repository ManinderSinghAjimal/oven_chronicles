<script setup>
import { useSeo } from '@/composables/useSeo'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Terms of Service</h1>
    <p class="mt-4 prose-bakery text-lg">
      Terms of service for using this website and placing orders.
    </p>

    <section class="mt-10">
      <h2 class="mt-0">Using the site</h2>
      <p class="prose-bakery">
        Content on this site is provided for general informational purposes. All prices
        shown are indicative and may change without notice.
      </p>
    </section>

    <section class="mt-8">
      <h2>Orders</h2>
      <p class="prose-bakery">
        We accept orders subject to availability. We reserve the right to refuse or
        cancel any order. Orders are confirmed once we acknowledge them.
      </p>
    </section>

    <section class="mt-8">
      <h2>Pricing</h2>
      <p class="prose-bakery">
        Prices are indicative placeholders and are not final. Current prices are
        confirmed when an order is placed.
      </p>
    </section>

    <section class="mt-8">
      <h2>Limitation of liability</h2>
      <p class="prose-bakery">
        To the maximum extent permitted by law, we aren't liable for incidental or
        consequential losses arising from the use of this website or our products.
      </p>
    </section>

    <p class="mt-8 text-sm text-espresso-800/60">
      This is a placeholder terms document. Replace with terms reviewed by an
      appropriate professional before going live.
    </p>
  </article>
</template>
