<script setup>
import { useSeo } from '@/composables/useSeo'
import { businessInfo } from '@/data/businessInfo'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Terms &amp; Conditions</h1>
    <p class="mt-3 text-sm text-espresso-800/60">
      Last updated: {{ businessInfo.lastUpdated }}
    </p>
    <p class="mt-4 prose-bakery text-lg">
      By accessing or placing an order through
      <a
        :href="businessInfo.websiteUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="font-semibold text-brand-700 hover:underline"
      >
        {{ businessInfo.websiteUrl.replace('https://', '') }}
      </a>,
      you agree to these terms and conditions.
    </p>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">1. General Business Information</h2>
      <div class="prose-bakery mt-4">
        <p>
          {{ businessInfo.brandName }} is an artisan bakery operating from
          {{ businessInfo.shortAddress }}. Our opening hours are
          {{ businessInfo.hours }}, subject to holidays or special notices posted on this
          website or communicated through our WhatsApp order line.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">2. Products &amp; Pricing</h2>
      <div class="prose-bakery mt-4">
        <ul>
          <li>
            All prices are listed in Indian Rupees (INR / ₹) and are subject to change without
            prior notice.
          </li>
          <li>
            Applicable taxes (if any) are shown or communicated to you before order confirmation.
          </li>
          <li>
            Product images are illustrative — minor variations in small-batch, handcrafted goods
            may occur.
          </li>
          <li>Menu availability is subject to daily batch limits.</li>
        </ul>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">3. Ordering &amp; Pickup</h2>
      <div class="prose-bakery mt-4">
        <p>
          Orders placed via this website, by phone, or through WhatsApp are confirmed only upon
          our acknowledgment. Customers must arrive within their selected pickup window at our
          {{ businessInfo.shortAddress }} location. Please carry your order confirmation when
          collecting.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">4. Intellectual Property</h2>
      <div class="prose-bakery mt-4">
        <p>
          All text, recipes, product names, photography, and branding on this website belong to
          {{ businessInfo.brandName }} and may not be reproduced, distributed, or used without
          our prior written permission.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">5. Governing Law</h2>
      <div class="prose-bakery mt-4">
        <p>
          These terms are governed by the laws of India, and the courts in Gurugram, Haryana have
          exclusive jurisdiction over any dispute arising from them.
        </p>
      </div>
    </section>
  </article>
</template>