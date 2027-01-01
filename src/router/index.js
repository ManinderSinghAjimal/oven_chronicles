import { createRouter, createWebHistory } from 'vue-router'

/**
 * Router with lazy-loaded route chunks (route splitting) so the initial
 * bundle stays small. Each route also carries a short `meta` used for
 * analytics / breadcrumbs. SEO title/description is set per-page via the
 * `useSeo` composable.
 */
const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { label: 'Home' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/AboutPage.vue'),
    meta: { label: 'About' },
  },
  {
    path: '/menu',
    name: 'menu',
    component: () => import('@/pages/MenuPage.vue'),
    meta: { label: 'Menu' },
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/pages/ProductsPage.vue'),
    meta: { label: 'Products' },
  },
  {
    path: '/products/:slug',
    name: 'product',
    component: () => import('@/pages/ProductPage.vue'),
    meta: { label: 'Product' },
  },
  {
    path: '/locations',
    name: 'locations',
    component: () => import('@/pages/LocationsPage.vue'),
    meta: { label: 'Locations' },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('@/pages/BlogPage.vue'),
    meta: { label: 'Journal' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: { label: 'Contact' },
  },
  {
    path: '/shipping-and-delivery',
    name: 'shipping',
    component: () => import('@/pages/ShippingPage.vue'),
    meta: { label: 'Shipping & Delivery' },
  },
  {
    path: '/refund-policy',
    name: 'refund',
    component: () => import('@/pages/RefundPage.vue'),
    meta: { label: 'Refund Policy' },
  },
  {
    // Legacy path kept as a redirect so existing links/bookmarks keep working.
    path: '/refund-and-cancellation',
    redirect: '/refund-policy',
  },
  {
    path: '/privacy-policy',
    name: 'privacy',
    component: () => import('@/pages/PrivacyPage.vue'),
    meta: { label: 'Privacy Policy' },
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('@/pages/TermsPage.vue'),
    meta: { label: 'Terms' },
  },
  {
    path: '/allergen-info',
    name: 'allergen-info',
    component: () => import('@/pages/AllergenInfoPage.vue'),
    meta: { label: 'Allergen Info' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { label: 'Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Scroll to top (or saved position on back navigation) on each route change.
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

export default router
