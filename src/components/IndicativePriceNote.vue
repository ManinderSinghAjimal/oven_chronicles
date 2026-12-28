<script setup>
/**
 * Visible notice that some prices on the site are illustrative placeholders.
 * Kept honest & Google Ads-compliant — never present illustrative pricing as final.
 */
</script>

<template>
  <div
    role="note"
    class="flex items-start gap-2 rounded-md bg-brand-50 border border-brand-200 px-4 py-3 text-sm text-brand-800"
  >
    <svg
      class="h-5 w-5 text-brand-600 flex-shrink-0 mt-0.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
    <p class="leading-relaxed">
      Some prices shown are <strong>indicative</strong> placeholders and may not
      reflect final pricing. Confirm current prices when ordering.
    </p>
  </div>
</template>
