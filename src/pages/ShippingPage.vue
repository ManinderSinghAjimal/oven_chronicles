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
      We offer local pickup and delivery across {{ business.serviceArea }}.
      Here's what to expect.
    </p>

    <section class="mt-10">
      <h2 class="mt-0">Service Area</h2>
      <p class="prose-bakery">
        Sector 108, Gurugram and surrounding neighbourhoods. Availability for
        specific locations is confirmed at the time of order.
      </p>
    </section>

    <section class="mt-8">
      <h2>Order Timing</h2>
      <p class="prose-bakery">
        Because everything is baked fresh in small batches, advance notice is
        recommended—especially for larger or custom orders. Exact preparation
        and delivery windows are confirmed once your order is acknowledged.
      </p>
    </section>

    <section class="mt-8">
      <h2>Delivery &amp; Fees</h2>
      <p class="prose-bakery">
        Local delivery is available on qualifying orders. Any applicable
        minimum order value or delivery charges depend on your location and
        order size, and will be clearly communicated and confirmed with you
        before dispatch.
      </p>
    </section>

    <section class="mt-8">
      <h2>Pickup</h2>
      <p class="prose-bakery">
        In-store pickup is available at our Sector 108, Gurugram location.
        Order ahead and we'll have your bakes ready when you arrive—see our
        <RouterLink to="/contact" class="font-semibold text-brand-700 hover:underline">
          Contact page
        </RouterLink>
        for address and opening hours.
      </p>
    </section>

    <p class="mt-10 prose-bakery">
      Need to cancel or reschedule? See our
      <RouterLink to="/refund-policy" class="font-semibold text-brand-700 hover:underline">
        Refund &amp; Cancellation policy
      </RouterLink>.
    </p>
  </article>
</template>