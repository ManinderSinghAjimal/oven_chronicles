<script setup>
import { useSeo } from '@/composables/useSeo'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Privacy Policy</h1>
    <p class="mt-4 prose-bakery text-lg">
      How Oven Chronicles handles your information, cookies and analytics on this website.
    </p>

    <section class="mt-10">
      <h2 class="mt-0">Information we collect</h2>
      <p class="prose-bakery">
        When you contact us through the form, place an order, or otherwise interact with
        us, we may collect the details you provide — such as your name, email, phone
        number and order information.
      </p>
    </section>

    <section class="mt-8">
      <h2>How we use it</h2>
      <p class="prose-bakery">
        We use this information to respond to inquiries, manage orders, and improve our
        website. We don't sell personal information.
      </p>
    </section>

    <section class="mt-8">
      <h2>Cookies &amp; analytics</h2>
      <p class="prose-bakery">
        Our analytics are opt-in and consent-gated. We don't set non-essential cookies
        without your permission. Where analytics are active, we use minimal, privacy-aware
        measurement.
      </p>
    </section>

    <section class="mt-8">
      <h2>Contact</h2>
      <p class="prose-bakery">
        Questions about this policy? Contact us through the page and we'll be in touch.
      </p>
    </section>

    <p class="mt-8 text-sm text-espresso-800/60">
      This is a placeholder privacy policy. Replace with a reviewed policy that matches
      your actual data practices and applies legal requirements before going live.
    </p>
  </article>
</template>
