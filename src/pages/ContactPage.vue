<script setup>
import { ref } from 'vue'
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { track } from '@/composables/useAnalytics'
import { business } from '@/config/business'
import { businessInfo } from '@/data/businessInfo'

useSeo()
useStructuredData(organizationData())

const form = ref({ name: '', phone: '', message: '' })
const submitted = ref(false)

function onSubmit(e) {
  e.preventDefault()
  track.contactSubmit()
  // Launch WhatsApp with the message pre-filled.
  const lines = [
    `Hello ${business.name}!`,
    '',
    `Name: ${form.value.name}`,
  ]
  if (form.value.phone) lines.push(`Phone: ${form.value.phone}`)
  if (form.value.message) lines.push('', form.value.message)
  const text = encodeURIComponent(lines.join('\n'))
  window.open(`https://wa.me/${business.contact.whatsapp}?text=${text}`, '_blank', 'noopener')
  submitted.value = true
}
</script>

<template>
  <article class="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-2 gap-12">
    <!-- Contact details -->
    <div>
      <h1 class="font-serif text-4xl text-espresso-900">Contact us</h1>
      <p class="mt-4 prose-bakery text-lg">
        We'd love to hear from you — reach out for daily pickup orders, custom gift boxes, or
        menu questions. Visit us at {{ business.contact.area }}, call, email, or send us a
        message on WhatsApp to order.
      </p>

      <section class="mt-8 space-y-6">
        <div>
          <h2 class="text-sm font-semibold uppercase tracking-wider text-brand-700">Address</h2>
          <address class="not-italic mt-2 text-espresso-800 leading-relaxed">
            <p>{{ business.contact.addressLine1 }}</p>
            <p v-if="business.contact.addressLine2">{{ business.contact.addressLine2 }}</p>
            <p>{{ business.contact.city }}, {{ business.contact.state }} {{ business.contact.postalCode }}</p>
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
          <a
            :href="`https://wa.me/${business.contact.whatsapp}`"
            target="_blank" rel="noopener noreferrer"
            class="flex items-center gap-3"
            @click="track.event('whatsapp_open')"
          >
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </span>
            <span class="text-espresso-800">{{ business.contact.whatsappDisplay }} <span class="text-espresso-800/50">(WhatsApp)</span></span>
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

        <div>
          <h2 class="text-sm font-semibold uppercase tracking-wider text-brand-700">FSSAI</h2>
          <p class="mt-2 text-sm text-espresso-800">
            Registration / License No.: {{ businessInfo.fssaiNumber }}
          </p>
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
        <div>
          <label for="phone" class="block text-sm font-medium text-espresso-800">Phone <span class="text-espresso-800/50 font-normal">(optional)</span></label>
          <input id="phone" v-model="form.phone" type="tel"
            class="mt-1 w-full rounded-md border-brand-300 border px-3 py-2 text-espresso-900 focus:ring-brand-500 focus:border-brand-500" />
        </div>
        <div>
          <label for="message" class="block text-sm font-medium text-espresso-800">Message</label>
          <textarea id="message" v-model="form.message" rows="4" placeholder="What would you like to order?"
            class="mt-1 w-full rounded-md border-brand-300 border px-3 py-2 text-espresso-900 focus:ring-brand-500 focus:border-brand-500"></textarea>
        </div>
        <button type="submit"
          class="w-full rounded-md bg-gold-500 px-6 py-3 text-base font-semibold text-espresso-950 hover:bg-gold-400 transition-colors inline-flex items-center justify-center gap-2">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Send via WhatsApp
        </button>
      </form>

      <div v-else class="mt-6 rounded-md bg-brand-50 border border-brand-200 p-6 text-center">
        <p class="font-semibold text-espresso-900">WhatsApp opened!</p>
        <p class="mt-1 text-sm text-espresso-800/70">
          Your message is ready in WhatsApp — just hit send. Don't see it?
          <a
            :href="`https://wa.me/${business.contact.whatsapp}`"
            target="_blank" rel="noopener noreferrer"
            class="font-semibold text-brand-700 hover:underline"
          >
            Tap here to chat with us directly.
          </a>
        </p>
      </div>
    </div>
  </article>
</template>
