<script setup>
import { useSeo } from '@/composables/useSeo'
import { businessInfo } from '@/data/businessInfo'

useSeo()
</script>

<template>
  <article class="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="font-serif text-4xl text-espresso-900">Privacy Policy</h1>
    <p class="mt-3 text-sm text-espresso-800/60">
      Last updated: {{ businessInfo.lastUpdated }}
    </p>
    <p class="mt-4 prose-bakery text-lg">
      {{ businessInfo.brandName }} ("we", "our", "us"), located in
      {{ businessInfo.shortAddress }}, respects your privacy and is committed to
      protecting the personal data you share with us on
      <a
        :href="businessInfo.websiteUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="font-semibold text-brand-700 hover:underline"
      >
        {{ businessInfo.websiteUrl.replace('https://', '') }}
      </a>.
      This policy explains what we collect, why we collect it, and the choices
      you have.
    </p>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">1. Information We Collect</h2>
      <div class="prose-bakery mt-4">
        <ul>
          <li><strong>Contact details:</strong> your name, phone number, and email address.</li>
          <li>
            <strong>Order details:</strong> what you order, pickup time preferences, and any
            special instructions you share with us.
          </li>
          <li>
            <strong>Basic technical data:</strong> IP address, browser type, and device info,
            collected automatically when you visit this website.
          </li>
        </ul>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">2. How We Use Your Information</h2>
      <div class="prose-bakery mt-4">
        <ul>
          <li>To confirm, prepare, and fulfill your bakery pickup orders.</li>
          <li>To respond to inquiries and support requests.</li>
          <li>
            To measure website performance and advertising effectiveness — including Google Ads
            conversion tracking and Google Analytics.
          </li>
          <li>To comply with applicable Indian laws and tax requirements.</li>
        </ul>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">3. Cookies &amp; Advertising Technologies</h2>
      <div class="prose-bakery mt-4">
        <p>
          We use cookies and similar third-party tracking tools — including Google Ads tags and
          analytics cookies — to understand how visitors interact with our menu and to measure
          the performance of our advertising. These technologies do not, by themselves, identify
          you personally beyond the data described above.
        </p>
        <p>
          You can disable cookies at any time in your browser settings. Doing so may affect how
          parts of this website function, but you can still browse our menu and place orders.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">4. Data Sharing &amp; Security</h2>
      <div class="prose-bakery mt-4">
        <p>
          We do not sell or rent your personal data. We share it only with trusted service
          providers needed to run our business — for example, hosting, analytics, or
          communication/payment workflows (such as WhatsApp Business and Google) — and only to
          the extent necessary for those services.
        </p>
        <p>
          We apply reasonable technical and organizational safeguards to protect your personal
          information against unauthorized access, alteration, disclosure, or destruction.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">
        5. Your Rights &amp; Consent Withdrawal (DPDP Act, India)
      </h2>
      <div class="prose-bakery mt-4">
        <p>Under India's Digital Personal Data Protection Act, 2023, you have the right to:</p>
        <ul>
          <li>Know what personal data about you is being processed.</li>
          <li>Request correction or deletion of your personal data.</li>
          <li>
            Withdraw consent for marketing or non-essential communications at any time — without
            affecting the lawfulness of processing carried out before the withdrawal.
          </li>
        </ul>
        <p>
          To exercise any of these rights, or to withdraw consent, contact the Grievance Officer
          below. We will respond within a reasonable timeframe as required by law.
        </p>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="text-2xl font-semibold text-espresso-900">6. Contact &amp; Grievance Officer</h2>
      <div class="prose-bakery mt-4">
        <p>For any privacy questions or grievance, reach our Grievance Officer at:</p>
        <address class="not-italic mt-2 text-espresso-800 leading-relaxed">
          <p class="font-semibold text-espresso-900">{{ businessInfo.brandName }}</p>
          <p>{{ businessInfo.fullAddress }}</p>
          <p>
            Phone:
            <a :href="`tel:${businessInfo.phoneE164}`" class="font-semibold text-brand-700 hover:underline">
              {{ businessInfo.phone }}
            </a>
          </p>
          <p>
            Email:
            <a :href="`mailto:${businessInfo.email}`" class="font-semibold text-brand-700 hover:underline">
              {{ businessInfo.email }}
            </a>
          </p>
        </address>
      </div>
    </section>
  </article>
</template>