<script setup>
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { track } from '@/composables/useAnalytics'
import { business } from '@/config/business'

useSeo()
useStructuredData(organizationData())

const addressLines = [
  business.contact.addressLine1,
  business.contact.addressLine2 || '',
  `${business.contact.city}, ${business.contact.postalCode}`,
  business.contact.country,
].filter(Boolean)
</script>

<template>
  <article class="max-w-5xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Our Location &amp; Hours</h1>
    <p class="mt-4 prose-bakery text-lg">
      Visit {{ business.name }} in {{ business.contact.city }}. We're open seven days a
      week and also offer local pickup and delivery across {{ business.serviceArea }}.
    </p>

    <div class="mt-10 grid lg:grid-cols-2 gap-8">
      <!-- Address -->
      <section class="rounded-xl border border-brand-200 bg-white p-6 shadow-soft">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-brand-700">
          Visit Us
        </h2>
        <address class="not-italic mt-4 text-espresso-800 leading-relaxed">
          <p v-for="line in addressLines" :key="line">{{ line }}</p>
        </address>
        <a
          :href="business.contact.mapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
          @click="track.directions()"
        >
          Get directions
        </a>
      </section>

      <!-- Hours -->
      <section class="rounded-xl border border-brand-200 bg-white p-6 shadow-soft">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-brand-700">
          Opening Hours
        </h2>
        <ul class="mt-4 divide-y divide-brand-100 text-espresso-800">
          <li v-for="h in business.hours" :key="h.day" class="flex justify-between gap-4 py-2.5">
            <span class="font-medium">{{ h.day }}</span>
            <span class="text-espresso-800/70">{{ h.hours }}</span>
          </li>
        </ul>
      </section>
    </div>

    <!-- Map placeholder -->
    <section class="mt-8">
      <div
        class="w-full aspect-[16/7] rounded-xl bg-gradient-to-br from-brand-200 to-brand-400 flex items-center justify-center text-brand-700"
        role="img"
        :aria-label="`Map showing location of {{ business.name }} at ${addressLines.join(', ')}`"
      >
        <span class="font-semibold">Interactive map — {{ business.contact.city }}</span>
      </div>
      <p class="mt-3 text-sm text-espresso-800/60">
        The interactive map loads when a real maps provider is wired in. Until then use
        the directions link above.
      </p>
    </section>

    <!-- Delivery area -->
    <section class="mt-8 rounded-xl bg-brand-50 border border-brand-200 p-6">
      <h2 class="mt-0 text-lg font-serif text-espresso-900">Delivery area</h2>
      <p class="prose-bakery mt-2">
        {{ business.serviceArea }}. Orders must be placed {{ business.delivery.orderCutoff }}.
        Delivery typically arrives within {{ business.delivery.deliveryWindow }}.
      </p>
      <a
        href="/shipping-and-delivery"
        class="mt-4 inline-flex text-brand-700 font-semibold hover:underline"
      >
        Delivery details →
      </a>
    </section>
  </article>
</template>
