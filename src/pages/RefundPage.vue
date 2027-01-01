<script setup>
import { useSeo } from '@/composables/useSeo'
import { businessInfo } from '@/data/businessInfo'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">
      Refund, Cancellation &amp; Pickup Policy
    </h1>
    <p class="mt-3 text-sm text-espresso-800/60">
      Last updated: {{ businessInfo.lastUpdated }}
    </p>
    <p class="mt-4 prose-bakery text-lg">
      Because all products at {{ businessInfo.brandName }} are freshly baked, perishable artisan
      goods, please review these cancellation and refund terms carefully before ordering.
    </p>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">1. Cancellations</h2>
      <div class="prose-bakery mt-4">
        <ul>
          <li>
            <strong>Standard daily menu items</strong> require at least 4 hours' notice before
            your scheduled pickup, via phone or WhatsApp.
          </li>
          <li>
            <strong>Custom cakes, bulk orders, and gift boxes</strong> require at least 24
            hours' notice.
          </li>
          <li>Orders already baked, packed, or in preparation cannot be cancelled.</li>
        </ul>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">2. Refunds &amp; Replacements</h2>
      <div class="prose-bakery mt-4">
        <p>
          Due to the perishable nature of our products, we cannot accept returns once an order
          has been picked up and inspected. However, if you receive incorrect items, a damaged
          product at pickup, or encounter a quality issue:
        </p>
        <ul>
          <li>
            Notify us within 2 hours of pickup with your order details and a clear photo of the
            item.
          </li>
          <li>
            Upon verification, we offer a replacement, refund, or store credit — your choice.
          </li>
          <li>
            Approved refunds are processed within 5–7 business days to the original payment
            method.
          </li>
        </ul>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">3. Uncollected Pickup Orders</h2>
      <div class="prose-bakery mt-4">
        <p>
          Orders not collected within 2 hours past the scheduled pickup window (and without
          prior notice to us) may be released to maintain freshness and quality for other
          customers. Such orders are not eligible for a refund.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">4. Pickup Address</h2>
      <div class="prose-bakery mt-4">
        <address class="not-italic text-espresso-800 leading-relaxed">
          <p class="font-semibold text-espresso-900">{{ businessInfo.brandName }}</p>
          <p>{{ businessInfo.fullAddress }}</p>
          <p>{{ businessInfo.hours }}</p>
        </address>
      </div>
    </section>
  </article>
</template>