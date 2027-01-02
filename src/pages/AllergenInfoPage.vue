<script setup>
import { useSeo } from '@/composables/useSeo'
import { businessInfo } from '@/data/businessInfo'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">
      Allergen &amp; Food Safety Disclaimer
    </h1>
    <p class="mt-3 text-sm text-espresso-800/60">
      Last updated: {{ businessInfo.lastUpdated }}
    </p>
    <p class="mt-4 prose-bakery text-lg">
      All breads, buns, pastries, cheesecakes, cookies, and savory sandwiches at
      {{ businessInfo.brandName }} are prepared in a shared artisan kitchen. Please read this
      disclaimer carefully before ordering, especially if you have food allergies or
      dietary restrictions.
    </p>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">Common Allergens</h2>
      <div class="prose-bakery mt-4">
        <p>Our products may contain or come into contact with:</p>
        <ul>
          <li>Wheat / Gluten</li>
          <li>Dairy (Milk, Butter, Cream, Cream Cheese)</li>
          <li>Eggs (certain items)</li>
          <li>
            Tree Nuts &amp; Peanuts (e.g., hazelnuts in Nutella Cheesecake, almonds/nuts in
            cookies &amp; bakes)
          </li>
          <li>Soy</li>
        </ul>
        <p>
          Trace cross-contamination may occur because everything is made in our shared kitchen.
          If you have a severe allergy, please contact us before ordering so we can advise you
          honestly about what is safe for you.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">Storage &amp; Consumption</h2>
      <div class="prose-bakery mt-4">
        <ul>
          <li>
            <strong>Refrigerated desserts</strong> (such as Tiramisu jars, Nutella Cheesecake,
            and Lotus Biscoff Cheesecake) should be kept chilled and consumed within 24–48
            hours.
          </li>
          <li>
            <strong>Fresh breads, buns, and savory sandwiches</strong> (such as the BBQ Chicken
            Focaccia Sandwich) are best enjoyed the same day.
          </li>
        </ul>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">
        FSSAI Registration / License No.
      </h2>
      <div class="prose-bakery mt-4">
        <p>
          {{ businessInfo.brandName }} is operated under FSSAI Registration / License No.:
          <strong class="text-espresso-900">{{ businessInfo.fssaiNumber }}</strong>
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">Questions or Concerns</h2>
      <div class="prose-bakery mt-4">
        <p>
          Questions about ingredients or food safety? Reach us at
          <a :href="`tel:${businessInfo.phoneE164}`" class="font-semibold text-brand-700 hover:underline">
            {{ businessInfo.phone }}
          </a>
          or
          <a :href="`mailto:${businessInfo.email}`" class="font-semibold text-brand-700 hover:underline">
            {{ businessInfo.email }}
          </a>.
        </p>
      </div>
    </section>
  </article>
</template>