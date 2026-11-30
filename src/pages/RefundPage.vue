<script setup>
import { useSeo } from '@/composables/useSeo'
import { business } from '@/config/business'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Refund &amp; Cancellation Policy</h1>
    <p class="mt-4 prose-bakery text-lg">
      Our policy on cancelling or rescheduling orders and handling refunds.
    </p>

    <section class="mt-10">
      <h2 class="mt-0">Cancelling or rescheduling</h2>
      <p class="prose-bakery">
        Orders can be cancelled or rescheduled before they enter baking. Because items are
        made fresh in small batches, requests made at the last minute may not be
        possible. Please contact us as early as possible.
      </p>
    </section>

    <section class="mt-8">
      <h2>Refunds</h2>
      <p class="prose-bakery">
        If an order arrives with a problem or doesn't arrive as arranged, contact us and
        we'll work with you to resolve it. Refund decisions are handled on a case-by-case
        basis.
      </p>
    </section>

    <section class="mt-8">
      <h2>Perishable items</h2>
      <p class="prose-bakery">
        Fresh baked goods are perishable. Unfortunately we can't offer refunds on
        returned or unused items that have already been baked to your order, except where
        required by law.
      </p>
    </section>

    <p class="mt-8 text-sm text-espresso-800/60">
      This is a placeholder policy. Replace with terms reviewed by the business before
      going live, and align with the Terms of Service.
    </p>
  </article>
</template>
