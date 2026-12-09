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
    class="sticky top-0 z-50 bg-espresso-950/90 backdrop-blur-md border-b border-gold-500/20"
  >
    <div
      class="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between"
    >
      <!-- Logo -->
      <a
        href="/"
        class="flex items-center gap-3 group"
        @click="closeMenu"
        aria-label="The Oven Chronicles — Home"
      >
        <img
          src="/images/logo.jpeg"
          alt=""
          class="h-10 w-10 rounded-full ring-1 ring-gold-500/40 object-cover"
        />
        <span class="leading-tight">
          <span
            class="block font-serif text-lg sm:text-xl text-gold-300 group-hover:text-gold-200 transition-colors"
            >The Oven Chronicles</span
          >
          <span class="block text-[10px] uppercase tracking-[0.22em] text-gold-500/70"
            >Baked with love</span
          >
        </span>
      </a>

      <!-- Desktop nav -->
      <nav class="hidden lg:flex lg:items-center lg:gap-1" aria-label="Primary">
        <a
          v-for="item in primaryNav"
          :key="item.path"
          :href="item.path"
          :class="[
            'relative px-3 py-2 rounded-md text-sm font-medium transition-colors',
            isActive(item.path)
              ? 'text-gold-300'
              : 'text-brand-50/70 hover:text-gold-300',
          ]"
          @click="onNavClick(item.path)"
        >
          {{ item.label }}
          <span
            v-if="isActive(item.path)"
            class="absolute left-3 right-3 -bottom-px h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent"
            aria-hidden="true"
          ></span>
        </a>
        <a
          href="/contact"
          class="ml-3 inline-flex items-center justify-center rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-espresso-950 shadow-glow hover:bg-gold-400 transition-colors"
          @click="onNavClick('/contact')"
        >
          Order for Pickup
        </a>
      </nav>

      <!-- Mobile actions -->
      <div class="flex lg:hidden items-center gap-2">
        <a
          href="/contact"
          class="inline-flex items-center justify-center rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-espresso-950"
          @click="closeMenu"
        >
          Order
        </a>
        <button
          type="button"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          class="inline-flex items-center justify-center h-10 w-10 rounded-md text-gold-300 hover:bg-white/5"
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
        class="lg:hidden border-t border-gold-500/20 bg-espresso-950"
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
                ? 'text-gold-300 bg-white/5'
                : 'text-brand-50/70 hover:text-gold-300 hover:bg-white/5',
            ]"
            @click="onNavClick(item.path)"
          >
            {{ item.label }}
          </a>
          <a
            href="/contact"
            class="mt-2 inline-flex items-center justify-center rounded-full bg-gold-500 px-4 py-2.5 text-base font-semibold text-espresso-950"
            @click="closeMenu"
          >
            Order for Pickup
          </a>
        </div>
      </nav>
    </transition>
  </header>
</template>