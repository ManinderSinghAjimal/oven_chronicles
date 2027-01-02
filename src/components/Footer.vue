<script setup>
import { footerNav, socialLinks } from '@/config/navigation'
import { business } from '@/config/business'

const year = new Date().getFullYear()

const addressLines = [
  business.contact.addressLine1,
  business.contact.addressLine2 || '',
  `${business.contact.city}, ${business.contact.state || ''} ${business.contact.postalCode}`.trim(),
  business.contact.country,
].filter(Boolean)
</script>

<template>
  <footer class="grain relative bg-espresso-950 text-brand-50 mt-16">
    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <!-- Big wordmark moment -->
      <div class="flex flex-col items-center text-center pb-12 border-b border-gold-500/15">
        <img
          src="/images/logo.jpeg"
          alt="The Oven Chronicles logo"
          class="h-24 w-24 rounded-full ring-1 ring-gold-500/30 object-cover shadow-glow"
          loading="lazy"
        />
        <p class="mt-5 font-serif text-3xl sm:text-4xl text-gold-300">
          The Oven Chronicles
        </p>
        <p class="mt-2 italic font-serif text-brand-50/60">
          {{ business.tagline }}
        </p>
      </div>

      <div class="pt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <!-- Contact -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">Contact</h3>
          <address class="not-italic mt-4 text-sm text-brand-50/70 leading-relaxed">
            <p v-for="line in addressLines" :key="line">{{ line }}</p>
            <a
              :href="`tel:${business.contact.phoneE164}`"
              class="block mt-3 hover:text-gold-300 transition-colors"
            >
              {{ business.contact.phone }}
            </a>
            <a
              :href="`mailto:${business.contact.email}`"
              class="block hover:text-gold-300 transition-colors"
            >
              {{ business.contact.email }}
            </a>
            <a
              :href="`https://wa.me/${business.contact.whatsapp}`"
              target="_blank"
              rel="noopener noreferrer"
              class="block hover:text-gold-300 transition-colors"
            >
              {{ business.contact.whatsappDisplay }} (WhatsApp)
            </a>
          </address>

          <!-- Social profiles appear here once the client provides real URLs. -->
          <div v-if="socialLinks.length" class="flex items-center gap-3 mt-5">
            <a
              v-for="link in socialLinks"
              :key="link.label"
              :href="link.path"
              :aria-label="link.label"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-brand-50/70 ring-1 ring-gold-500/20 hover:bg-gold-500 hover:text-espresso-950 transition-colors"
            >
              <span class="text-xs font-semibold">{{ link.label.slice(0, 2) }}</span>
            </a>
          </div>
        </div>

        <!-- Hours -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">Hours</h3>
          <ul class="mt-4 text-sm text-brand-50/70 leading-relaxed space-y-1">
            <li v-for="h in business.hours" :key="h.day" class="flex justify-between gap-4">
              <span class="text-gold-500/70">{{ h.day.slice(0, 3) }}</span>
              <span>{{ h.hours }}</span>
            </li>
          </ul>
        </div>

        <!-- Policies & Info -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">Policies &amp; Info</h3>
          <ul class="mt-4 space-y-2 text-sm">
            <li v-for="item in footerNav" :key="item.path">
              <router-link
                :to="item.path"
                class="text-brand-50/70 hover:text-gold-300 transition-colors"
              >
                {{ item.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Visit nudge -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">Come say hi</h3>
          <p class="mt-4 text-sm text-brand-50/70 leading-relaxed">
            Fresh from the oven every morning. Find us at
            {{ business.contact.area }}.
          </p>
          <a
            :href="business.contact.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2 text-sm font-semibold text-gold-300 hover:bg-gold-500 hover:text-espresso-950 transition-colors"
          >
            Get directions
          </a>
        </div>
      </div>
    </div>

    <div class="relative z-10 border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-50/40">
        <p>© {{ year }} {{ business.legalName }}. All rights reserved.</p>
        <p class="flex items-center gap-4">
          <span>Prices subject to change.</span>
          <router-link to="/privacy-policy" class="hover:text-gold-300">Privacy</router-link>
          <router-link to="/terms" class="hover:text-gold-300">Terms</router-link>
        </p>
      </div>
    </div>
  </footer>
</template>