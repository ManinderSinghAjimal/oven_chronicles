<script setup>
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { business } from '@/config/business'

useSeo()
useStructuredData(organizationData())
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Shipping &amp; Delivery</h1>
    <p class="mt-4 prose-bakery text-lg">
      We offer local pickup and delivery. Here's what to expect.
    </p>

    <section class="mt-10">
      <h2 class="mt-0">Service area</h2>
      <p class="prose-bakery">
        {{ business.serviceArea }}.
      </p>
    </section>

    <section class="mt-8">
      <h2>Order timing</h2>
      <p class="prose-bakery">
        Orders must be placed {{ business.delivery.orderCutoff }}. Delivery typically
        arrives within {{ business.delivery.deliveryWindow }}.
      </p>
    </section>

    <section class="mt-8">
      <h2>Delivery &amp; fees</h2>
      <p class="prose-bakery">
        Delivery is available on qualifying orders. {{
          business.delivery.minimumOrder
            ? `A minimum order of ₹${business.delivery.minimumOrder} applies.`
            : 'Minimum order requirements apply.'
        }}
        {{
          business.delivery.deliveryFee
            ? `A delivery fee of ₹${business.delivery.deliveryFee} may apply.`
            : 'Delivery fees are confirmed at checkout.'
        }}
      </p>
      <p class="prose-bakery text-sm text-espresso-800/60">
        Fees, minimums and windows are illustrative placeholders — replace with verified
        values before going live.
      </p>
    </section>

    <section class="mt-8">
      <h2>Pickup</h2>
      <p class="prose-bakery">
        Pickup is available at our location. Order ahead and we'll have it ready when you
        arrive — see the Contact page for address and hours.
      </p>
    </section>

    <section class="mt-10 rounded-xl bg-brand-50 border border-brand-200 p-6">
      <p class="mt-0 text-espresso-800">
        Need to cancel or reschedule? See our
        <a href="/refund-and-cancellation" class="font-semibold hover:underline">
          Refund &amp; Cancellation policy
        </a>.
      </p>
    </section>
  </article>
</template>
