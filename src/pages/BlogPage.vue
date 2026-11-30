<script setup>
import { useSeo } from '@/composables/useSeo'
import { useStructuredData, organizationData } from '@/composables/useStructuredData'

useSeo()
useStructuredData(organizationData())

// Sample journal entries. Keep factual — no fabricated reviews or claims.
const posts = [
  {
    slug: 'the-case-for-small-batch',
    title: 'Why we bake in small batches',
    summary:
      'Baking in small batches lets us maintain quality and freshness that a single large line can\'t match.',
    date: '2026-11-12',
    imageLabel: 'A baker pulling fresh bread from an oven',
  },
  {
    slug: 'understanding-a-long-ferment',
    title: 'Understanding the long, cold ferment',
    summary:
      'A slow ferment is the simplest way to build flavor and makes the bread easier to enjoy at your own pace.',
    date: '2026-10-28',
    imageLabel: 'Dough resting in a proofing basket',
  },
  {
    slug: 'seasonal-fruit-tart',
    title: 'Embracing seasonal fruit',
    summary:
      'When fruit is at its freshest, it needs little more than a buttery shell and a smooth custard.',
    date: '2026-10-05',
    imageLabel: 'A fruit tart topped with fresh seasonal fruit',
  },
]
</script>

<template>
  <article class="max-w-5xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">The Journal</h1>
    <p class="mt-4 prose-bakery text-lg">
      Tips, bread basics and news from Oven Chronicles — from seasonal specials to
      in-store events.
    </p>

    <section class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="post in posts"
        :key="post.slug"
        class="rounded-xl border border-brand-200 bg-white p-6 shadow-soft flex flex-col"
      >
        <div
          class="aspect-[3/2] rounded-lg bg-gradient-to-br from-brand-200 to-brand-400 mb-5"
          role="img"
          :aria-label="post.imageLabel"
        ></div>
        <time class="text-xs text-espresso-800/60">{{ post.date }}</time>
        <h2 class="mt-2 font-serif text-xl text-espresso-900">{{ post.title }}</h2>
        <p class="mt-2 text-sm text-espresso-800/70 leading-relaxed flex-1">
          {{ post.summary }}
        </p>
        <a
          :href="`/blog/${post.slug}`"
          class="mt-4 inline-flex w-fit text-sm font-semibold text-brand-700 hover:underline"
        >
          Read more →
        </a>
      </article>
    </section>

    <p class="mt-10 text-sm text-espresso-800/60">
      More entries coming soon. For the latest specials, follow us on social.
    </p>
  </article>
</template>
