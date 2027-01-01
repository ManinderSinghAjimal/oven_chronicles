import { useSeoMeta, useHead } from '@vueuse/head'
import { useRoute } from 'vue-router'
import { business } from '@/config/business'
import { seoRoutes } from '@/config/seo'

/**
 * Route-scoped SEO.
 *
 * Usage (in a component `<script setup>`):
 *   useSeo()                                  // uses config/seo.js for current route
 *   useSeo({ title: 'X', description: 'Y' })  // override / custom page
 *
 * Every route also gets a canonical link and consistent OG/Twitter metadata.
 */
export function useSeo(overrides = {}) {
  // Resolve the SEO entry for the current route unless an explicit path is
  // given (e.g. dynamic pages that pass full overrides instead).
  const route = useRoute()
  const path = overrides.path || route.path
  const base = seoRoutes[path]

  const title = overrides.title || base?.title || business.name
  const description = overrides.description || base?.description
  const image = overrides.image
    ? `${business.domain}${overrides.image}`
    : `${business.domain}/images/og-image.jpg`
  const siteName = business.name

  useSeoMeta({
    title,
    description,
    ogTitle: overrides.ogTitle || title,
    ogDescription: overrides.ogTitle ? description : description,
    ogType: 'website',
    ogSiteName: siteName,
    ogImage: image,
    ogLocale: 'en_IN',
    twitterCard: 'summary_large_image',
    twitterTitle: overrides.ogTitle || title,
    twitterDescription: description,
    twitterImage: image,
    // No verified Twitter handle yet — omit rather than fabricate.
    locale: 'en_IN',
  })

  // Canonical link for the current path.
  const canonicalPath = path === '/' ? '/' : `${path}/`
  useHead({
    link: [{ rel: 'canonical', href: `${business.domain}${canonicalPath}` }],
  })

  return { title, description, image }
}

export default useSeo
