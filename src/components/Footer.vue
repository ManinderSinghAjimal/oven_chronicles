<script setup>
import { footerNav, socialLinks } from '@/config/navigation'
import { business } from '@/config/business'

const year = new Date().getFullYear()

const addressLines = [
  business.contact.addressLine1,
  business.contact.addressLine2 || '',
  `${business.contact.city}, ${business.contact.postalCode} ${business.contact.country}`,
].filter(Boolean)
</script>

<template>
  <footer class="bg-espresso-900 text-brand-100 mt-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Brand -->
      <div>
        <div class="flex items-center gap-2 mb-4">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white font-serif text-lg leading-none"
            aria-hidden="true"
            >O</span
          >
          <span class="font-serif text-xl text-white">{{ business.name }}</span>
        </div>
        <p class="text-brand-200/80 text-sm leading-relaxed">{{ business.tagline }}</p>

        <div class="flex items-center gap-3 mt-5">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.path"
            :aria-label="link.label"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-brand-100 hover:bg-brand-600 transition-colors"
          >
            <span class="text-xs font-semibold">{{ link.label.slice(0, 2) }}</span>
          </a>
        </div>
      </div>

      <!-- Contact -->
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wider text-brand-300">Contact</h3>
        <address class="not-italic mt-4 text-sm text-brand-200/80 leading-relaxed">
          <p v-for="line in addressLines" :key="line">{{ line }}</p>
          <a
            :href="`tel:${business.contact.phoneE164}`"
            class="block mt-3 hover:text-brand-300 transition-colors"
          >
            {{ business.contact.phone }}
          </a>
          <a
            :href="`mailto:${business.contact.email}`"
            class="block hover:text-brand-300 transition-colors"
          >
            {{ business.contact.email }}
          </a>
        </address>
      </div>

      <!-- Hours -->
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wider text-brand-300">Hours</h3>
        <ul class="mt-4 text-sm text-brand-200/80 leading-relaxed space-y-1">
          <li v-for="h in business.hours" :key="h.day" class="flex justify-between gap-4">
            <span class="text-brand-300">{{ h.day.slice(0, 3) }}</span>
            <span>{{ h.hours }}</span>
          </li>
        </ul>
      </div>

      <!-- Links -->
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wider text-brand-300">Explore</h3>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="item in footerNav" :key="item.path">
            <a :href="item.path" class="text-brand-200/80 hover:text-brand-300 transition-colors">
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-200/60">
        <p>© {{ year }} {{ business.legalName }}. All rights reserved.</p>
        <p class="flex items-center gap-4">
          <span>Prices are indicative.</span>
          <a href="/privacy-policy" class="hover:text-brand-300">Privacy</a>
          <a href="/terms" class="hover:text-brand-300">Terms</a>
        </p>
      </div>
    </div>
  </footer>
</template>
