<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { primaryNav } from '@/config/navigation'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { track } from '@/composables/useAnalytics'

const router = useRouter()
const route = useRoute()
const { isSmallScreen } = useBreakpoint()

const menuOpen = ref(false)

function isActive(path) {
  if (path === '/') {
    return route.path === '/'
  }
  // Match exact path or a prefix (e.g. /products -> /products/:slug).
  return route.path === path || route.path.startsWith(`${path}/`)
}

function closeMenu() {
  menuOpen.value = false
}

function go(path) {
  closeMenu()
  if (path.startsWith('http')) {
    window.open(path, '_blank', 'noopener')
    return
  }
  router.push(path)
}

function onNavClick(path) {
  closeMenu()
  track.cta(`nav:${path}`, { location: 'header' })
}
</script>

<template>
  <header
    class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-brand-200"
  >
    <div
      class="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between"
    >
      <!-- Logo -->
      <a
        href="/"
        class="flex items-center gap-2 group"
        @click="closeMenu"
        aria-label="Oven Chronicles — Home"
      >
        <span
          class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white font-serif text-lg leading-none"
          aria-hidden="true"
          >O</span
        >
        <span class="font-serif text-lg sm:text-xl text-espresso-900 group-hover:text-brand-700 transition-colors"
          >Oven Chronicles</span
        >
      </a>

      <!-- Desktop nav -->
      <nav class="hidden lg:flex lg:items-center lg:gap-1" aria-label="Primary">
        <a
          v-for="item in primaryNav"
          :key="item.path"
          :href="item.path"
          :class="[
            'px-3 py-2 rounded-md text-sm font-medium transition-colors',
            isActive(item.path)
              ? 'text-brand-700'
              : 'text-espresso-800/80 hover:text-brand-700',
          ]"
          @click="onNavClick(item.path)"
        >
          {{ item.label }}
        </a>
        <a
          href="/contact"
          class="ml-3 inline-flex items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft hover:bg-brand-700 transition-colors"
          @click="onNavClick('/contact')"
        >
          Order for Pickup
        </a>
      </nav>

      <!-- Mobile actions -->
      <div class="flex lg:hidden items-center gap-2">
        <a
          href="/contact"
          class="inline-flex items-center justify-center rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white"
          @click="closeMenu"
        >
          Order
        </a>
        <button
          type="button"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          class="inline-flex items-center justify-center h-10 w-10 rounded-md text-espresso-800 hover:bg-brand-50"
          @click="menuOpen = !menuOpen"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              v-if="!menuOpen"
              stroke-width="2"
              stroke-linecap="round"
              d="M4 7h16M4 12h16M4 17h16"
            />
            <path
              v-else
              stroke-width="2"
              stroke-linecap="round"
              d="M6 6l12 12M18 6L6 18"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <transition name="fade">
      <nav
        v-if="menuOpen && isSmallScreen"
        id="mobile-menu"
        class="lg:hidden border-t border-brand-200 bg-white"
        aria-label="Primary"
      >
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-1">
          <a
            v-for="item in primaryNav"
            :key="item.path"
            :href="item.path"
            :class="[
              'px-3 py-2.5 rounded-md text-base font-medium transition-colors',
              isActive(item.path)
                ? 'text-brand-700 bg-brand-50'
                : 'text-espresso-800/80 hover:text-brand-700 hover:bg-brand-50',
            ]"
            @click="onNavClick(item.path)"
          >
            {{ item.label }}
          </a>
          <a
            href="/contact"
            class="mt-2 inline-flex items-center justify-center rounded-md bg-brand-600 px-4 py-2.5 text-base font-semibold text-white"
            @click="closeMenu"
          >
            Order for Pickup
          </a>
        </div>
      </nav>
    </transition>
  </header>
</template>
