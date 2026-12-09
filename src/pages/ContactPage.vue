<script setup>
import { ref } from 'vue'
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { track } from '@/composables/useAnalytics'
import { business } from '@/config/business'

useSeo()
useStructuredData(organizationData())

const form = ref({ name: '', email: '', phone: '', message: '' })
const submitted = ref(false)

function onSubmit(e) {
  e.preventDefault()
  track.contactSubmit()
  // Lead capture: wire to backend/CRM before going live. No real submission here.
  submitted.value = true
}
</script>

<template>
  <article class="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-2 gap-12">
    <!-- Contact details -->
    <div>
      <h1 class="font-serif text-4xl text-espresso-900">Contact us</h1>
      <p class="mt-4 prose-bakery text-lg">
        Get in touch with {{ business.name }}. Visit us, call, email, or place an order for
        pickup or delivery.
      </p>

      <section class="mt-8 space-y-6">
        <div>
          <h2 class="text-sm font-semibold uppercase tracking-wider text-brand-700">Address</h2>
          <address class="not-italic mt-2 text-espresso-800 leading-relaxed">
            <p>{{ business.contact.addressLine1 }}</p>
            <p v-if="business.contact.addressLine2">{{ business.contact.addressLine2 }}</p>
            <p>{{ business.contact.city }}, {{ business.contact.postalCode }}</p>
            <p>{{ business.contact.country }}</p>
          </address>
          <a
            :href="business.contact.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-2 inline-flex text-brand-700 font-semibold hover:underline"
            @click="track.directions()"
          >
            Get directions →
          </a>
        </div>

        <div class="flex flex-col gap-3">
          <a :href="`tel:${business.contact.phoneE164}`" class="flex items-center gap-3" @click="track.phoneCall()">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700" aria-hidden="true">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.4 2.8a1 1 0 01-.29 1.09l-1.8.9A12 12 0 009 15.7l.9-1.8a1 1 0 011.09-.29l2.8 1.4a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z"/></svg>
            </span>
            <span class="text-espresso-800">{{ business.contact.phone }}</span>
          </a>
          <a :href="`mailto:${business.contact.email}`" class="flex items-center gap-3" @click="track.event('lead_email')">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700" aria-hidden="true">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </span>
            <span class="text-espresso-800">{{ business.contact.email }}</span>
          </a>
        </div>

        <div>
          <h2 class="text-sm font-semibold uppercase tracking-wider text-brand-700">Hours</h2>
          <ul class="mt-2 space-y-1 text-sm text-espresso-800">
            <li v-for="h in business.hours" :key="h.day" class="flex justify-between gap-4">
              <span>{{ h.day }}</span>
              <span class="text-espresso-800/70">{{ h.hours }}</span>
            </li>
          </ul>
        </div>
      </section>
    </div>

    <!-- Lead form -->
    <div class="rounded-xl border border-brand-200 bg-white p-6 sm:p-8 shadow-soft">
      <h2 class="font-serif text-2xl text-espresso-900">Send us a message</h2>
      <p class="mt-2 text-sm text-espresso-800/70">
        Ask about products, availability, or place a pickup or delivery order.
      </p>

      <form v-if="!submitted" @submit.prevent="onSubmit" class="mt-6 space-y-5">
        <div>
          <label for="name" class="block text-sm font-medium text-espresso-800">Name</label>
          <input id="name" v-model="form.name" type="text" required
            class="mt-1 w-full rounded-md border-brand-300 border px-3 py-2 text-espresso-900 focus:ring-brand-500 focus:border-brand-500" />
        </div>
        <div class="grid sm:grid-cols-2 gap-5">
          <div>
            <label for="email" class="block text-sm font-medium text-espresso-800">Email</label>
            <input id="email" v-model="form.email" type="email" required
              class="mt-1 w-full rounded-md border-brand-300 border px-3 py-2 text-espresso-900 focus:ring-brand-500 focus:border-brand-500" />
          </div>
          <div>
            <label for="phone" class="block text-sm font-medium text-espresso-800">Phone</label>
            <input id="phone" v-model="form.phone" type="tel"
              class="mt-1 w-full rounded-md border-brand-300 border px-3 py-2 text-espresso-900 focus:ring-brand-500 focus:border-brand-500" />
          </div>
        </div>
        <div>
          <label for="message" class="block text-sm font-medium text-espresso-800">Message</label>
          <textarea id="message" v-model="form.message" rows="4" required
            class="mt-1 w-full rounded-md border-brand-300 border px-3 py-2 text-espresso-900 focus:ring-brand-500 focus:border-brand-500"></textarea>
        </div>
        <button type="submit"
          class="w-full rounded-md bg-gold-500 px-6 py-3 text-base font-semibold text-espresso-950 hover:bg-gold-400 transition-colors">
          Send message
        </button>
      </form>

      <div v-else class="mt-6 rounded-md bg-brand-50 border border-brand-200 p-6 text-center">
        <p class="font-semibold text-espresso-900">Thanks!</p>
        <p class="mt-1 text-sm text-espresso-800/70">
          Your message has been received. We'll be in touch soon.
        </p>
      </div>
    </div>
  </article>
</template>
