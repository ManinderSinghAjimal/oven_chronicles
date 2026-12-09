<script setup>
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'
import { business } from '@/config/business'

useSeo()
useStructuredData(organizationData())
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <img
      src="/images/brownie-story.webp"
      alt="A fudgy chocolate brownie with hazelnuts, surrounded by marigolds"
      class="w-full aspect-[16/7] rounded-2xl object-cover shadow-soft"
    />
    <h1 class="mt-8 font-serif text-4xl text-espresso-900">About The Oven Chronicles</h1>
    <p class="mt-6 prose-bakery text-lg">
      Oven Chronicles bakes fresh, small-batch bread and pastries. We focus on simple,
      honest ingredients and processes that let the flavor lead.
    </p>

    <section class="mt-10">
      <h2>Our process</h2>
      <p class="prose-bakery">
        Every loaf starts with a long, cold ferment for depth and digestibility, then is
        baked in small batches throughout the day. Baking in small batches means we can
        produce fresh stock daily rather than running one large commercial line.
      </p>
    </section>

    <section class="mt-8">
      <h2>Ingredients we use</h2>
      <p class="prose-bakery">
        Our recipes rely on a few basics — flour, water, salt, and starter — plus
        seasonal fruit when it's at its freshest. We don't add unnecessary artificial
        additives; our ingredients are chosen for flavor and texture.
      </p>
    </section>

    <section class="mt-8">
      <h2>Meet the chef</h2>
      <div class="mt-3 rounded-xl border border-brand-200 bg-brand-50/60 p-6">
        <p class="font-serif text-xl text-espresso-900">{{ business.chef.name }}</p>
        <p class="text-sm font-semibold uppercase tracking-wider text-gold-700">
          {{ business.chef.role }}
        </p>
        <p class="prose-bakery mt-3">
          {{ business.chef.bio }}
        </p>
      </div>
    </section>

    <section class="mt-8">
      <h2>The people behind the ovens</h2>
      <p class="prose-bakery">
        A small team of bakers who show up early each morning. Everything you see on our
        menu is made by hand in our kitchen, so what you get reflects what came out of the
        oven that day.
      </p>
    </section>

    <section class="mt-10 rounded-xl bg-brand-50 border border-brand-200 p-6">
      <h2 class="mt-0">Want to visit?</h2>
      <p class="prose-bakery mt-2">
        Find our address, hours, and directions on the Contact page.
      </p>
      <a href="/contact" class="mt-2 inline-flex text-brand-700 font-semibold hover:underline">
        Get directions →
      </a>
    </section>
  </article>
</template>
