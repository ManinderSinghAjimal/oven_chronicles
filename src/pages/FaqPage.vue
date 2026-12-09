<script setup>
import { ref } from 'vue'
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { track } from '@/composables/useAnalytics'

useSeo()
useStructuredData(organizationData())

const openIndex = ref(0)

const faqs = [
  {
    q: 'What hours are you open?',
    a: 'We are open seven days a week. Hours and vary by day — see the Contact and Locations pages for the full weekly schedule.',
  },
  {
    q: 'Do you offer pickup and delivery?',
    a: `Yes. We serve ${business.serviceArea}. Orders must be placed ${business.delivery.orderCutoff}, and delivery typically arrives within ${business.delivery.deliveryWindow}.`,
  },
  {
    q: 'How far in advance should I order?',
    a: "For everyday items we recommend ordering ahead of the day you'd like them. Cakes, gift boxes and larger orders need more lead time — contact us to confirm timing.",
  },
  {
    q: 'Are your prices final?',
    a: 'Prices shown on the site are indicative and may change. Confirm current prices when you place an order.',
  },
  {
    q: 'Can I place a custom order?',
    a: 'Custom and larger orders are available on request. Contact us with the details and we\'ll confirm what we can do and when.',
  },
]
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Frequently Asked Questions</h1>
    <p class="mt-4 prose-bakery text-lg">
      Answers to common questions about ordering, pickup, delivery and what we bake.
      Still have a question? Reach out on the Contact page.
    </p>

    <div class="mt-10 divide-y divide-brand-200 border-y border-brand-200">
      <template v-for="(faq, i) in faqs" :key="faq.q">
        <h2 class="mt-0">
          <button
            type="button"
            :aria-expanded="openIndex === i ? 'true' : 'false'"
            :aria-controls="`faq-${i}`"
            class="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-medium text-espresso-900 hover:text-brand-700 transition-colors"
            @click="openIndex = openIndex === i ? null : i"
          >
            <span>{{ faq.q }}</span>
            <span class="text-brand-600 text-2xl leading-none" aria-hidden="true">
              {{ openIndex === i ? '−' : '+' }}
            </span>
          </button>
        </h2>
        <div
          :id="`faq-${i}`"
          v-show="openIndex === i"
          class="pb-4 prose-bakery"
        >
          {{ faq.a }}
        </div>
      </template>
    </div>

    <div class="mt-10 rounded-xl bg-brand-50 border border-brand-200 p-6 text-center">
      <p class="text-espresso-800">
        We didn't answer what you wanted to know?
      </p>
      <a
        href="/contact"
        class="mt-4 inline-flex rounded-md bg-gold-500 px-6 py-2.5 text-sm font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
        @click="track.cta('contact_faq', { location: 'faq' })"
      >
        Contact us
      </a>
    </div>
  </article>
</template>
