<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { onClickOutside } from '@vueuse/core'
import { primaryNav } from '@/config/navigation'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { track } from '@/composables/useAnalytics'
import { formatAmount } from '@/config/products'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const route = useRoute()
const { isSmallScreen } = useBreakpoint()
const cart = useCartStore()

const menuOpen = ref(false)
const cartOpen = ref(false)
const cartBtnDesktop = ref(null)
const cartBtnMobile = ref(null)
const cartPanel = ref(null)

// Close the bag popover when clicking outside the panel and its toggle
// buttons (the buttons are "ignored" so their own click can toggle it).
onClickOutside(cartPanel, () => {
  cartOpen.value = false
}, { ignore: [cartBtnDesktop, cartBtnMobile] })

watch(() => route.fullPath, () => {
  cartOpen.value = false
  menuOpen.value = false
})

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

function onBagOrderClick() {
  cartOpen.value = false
  track.beginOrder()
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
        <button
          ref="cartBtnDesktop"
          type="button"
          class="relative ml-3 inline-flex items-center justify-center h-10 w-10 rounded-full text-gold-300 hover:bg-white/5 transition-colors"
          :aria-expanded="cartOpen ? 'true' : 'false'"
          aria-label="Open bag"
          @click="cartOpen = !cartOpen"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
            />
          </svg>
          <span
            v-if="cart.count"
            class="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 rounded-full bg-gold-500 text-espresso-950 text-[11px] font-bold flex items-center justify-center"
          >
            {{ cart.count }}
          </span>
          <span class="sr-only">
            Bag: {{ cart.count }} item{{ cart.count === 1 ? '' : 's' }}, subtotal ₹{{ formatAmount(cart.subtotal) }}
          </span>
        </button>
        <a
          href="/contact"
          class="inline-flex items-center justify-center rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-espresso-950 shadow-glow hover:bg-gold-400 transition-colors"
          @click="onNavClick('/contact')"
        >
          Order for Pickup
        </a>
      </nav>

      <!-- Mobile actions -->
      <div class="flex lg:hidden items-center gap-2">
        <button
          ref="cartBtnMobile"
          type="button"
          class="relative inline-flex items-center justify-center h-10 w-10 rounded-full text-gold-300 hover:bg-white/5"
          :aria-expanded="cartOpen ? 'true' : 'false'"
          aria-label="Open bag"
          @click="cartOpen = !cartOpen"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
            />
          </svg>
          <span
            v-if="cart.count"
            class="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 rounded-full bg-gold-500 text-espresso-950 text-[11px] font-bold flex items-center justify-center"
          >
            {{ cart.count }}
          </span>
          <span class="sr-only">
            Bag: {{ cart.count }} item{{ cart.count === 1 ? '' : 's' }}, subtotal ₹{{ formatAmount(cart.subtotal) }}
          </span>
        </button>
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

    <!-- Bag summary panel -->
    <div
      v-if="cartOpen"
      ref="cartPanel"
      class="absolute top-full right-4 sm:right-6 mt-1 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-brand-200 bg-white shadow-soft p-4 text-espresso-900"
      role="dialog"
      aria-label="Your bag"
    >
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-semibold">
          Your bag<span v-if="cart.count" class="font-normal text-espresso-800/60"> · {{ cart.count }} item{{ cart.count === 1 ? '' : 's' }}</span>
        </h2>
        <button
          type="button"
          class="h-7 w-7 inline-flex items-center justify-center rounded-md text-espresso-800/60 hover:bg-brand-50 hover:text-espresso-900"
          aria-label="Close bag"
          @click="cartOpen = false"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <p v-if="!cart.items.length" class="mt-3 text-sm text-espresso-800/70">
        Your bag is empty. Browse the
        <a href="/products" class="font-semibold text-brand-700 hover:underline" @click="cartOpen = false">shop</a>
        and add something sweet.
      </p>

      <ul v-else class="mt-2 max-h-72 overflow-y-auto divide-y divide-brand-200">
        <li v-for="item in cart.items" :key="item.key" class="flex gap-3 py-3">
          <img
            v-if="item.image"
            :src="item.image"
            :alt="item.name"
            class="h-12 w-12 rounded-md object-cover flex-none"
          />
          <div class="min-w-0 flex-1">
            <a
              :href="`/products/${item.slug}`"
              class="block truncate text-sm font-medium hover:text-brand-700"
              @click="cartOpen = false"
            >
              {{ item.name }}
            </a>
            <p class="text-xs text-espresso-800/60">
              <template v-if="item.variantLabel">{{ item.variantLabel }} · </template>
              ₹{{ formatAmount(item.unitPrice) }} each
            </p>
            <div class="mt-1.5 flex items-center gap-2">
              <div class="inline-flex items-center rounded-md border border-brand-200">
                <button
                  type="button"
                  class="h-6 w-6 text-sm font-semibold text-brand-700 hover:bg-brand-50 disabled:opacity-40"
                  :disabled="item.qty <= 1"
                  :aria-label="`Decrease quantity of ${item.name}`"
                  @click="cart.setQty(item.key, item.qty - 1)"
                >
                  −
                </button>
                <span class="w-7 text-center text-xs font-semibold">{{ item.qty }}</span>
                <button
                  type="button"
                  class="h-6 w-6 text-sm font-semibold text-brand-700 hover:bg-brand-50 disabled:opacity-40"
                  :disabled="item.qty >= 99"
                  :aria-label="`Increase quantity of ${item.name}`"
                  @click="cart.setQty(item.key, item.qty + 1)"
                >
                  +
                </button>
              </div>
              <span class="ml-auto text-sm font-semibold text-brand-700">
                ₹{{ formatAmount(item.unitPrice * item.qty) }}
              </span>
              <button
                type="button"
                class="text-xs text-espresso-800/50 underline hover:text-espresso-900"
                @click="cart.remove(item.key)"
              >
                Remove
              </button>
            </div>
          </div>
        </li>
      </ul>

      <div v-if="cart.items.length" class="mt-2 border-t border-brand-200 pt-3">
        <div class="flex items-center justify-between text-sm">
          <span class="font-semibold">Subtotal</span>
          <span class="text-lg font-semibold text-brand-700">₹{{ formatAmount(cart.subtotal) }}</span>
        </div>
        <p class="mt-1.5 text-xs text-espresso-800/60">
          No online payment — we confirm pickup or delivery with you directly.
        </p>
        <a
          href="/contact"
          class="mt-3 inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-4 py-2.5 text-sm font-semibold text-espresso-950 hover:bg-gold-400 transition-colors"
          @click="onBagOrderClick"
        >
          Order for Pickup
        </a>
        <button
          type="button"
          class="mt-2 w-full text-xs text-espresso-800/50 hover:text-espresso-900"
          @click="cart.clear()"
        >
          Clear bag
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