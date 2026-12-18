// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    'nuxtjs-drupal-ce',
    '@nuxt/icon',
    'nuxt-swiper',
    '@nuxt/eslint'
  ],
  css: ['~/assets/css/main.css'],
  drupalCe: {
    drupalBaseUrl: process.env.NUXT_PUBLIC_DRUPAL_CE_DRUPAL_BASE_URL,
    serverApiProxy: false, 
  }
  
  
})
