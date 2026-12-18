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
    drupalBaseUrl: 'https://dev-construktion.pantheonsite.io',
    serverApiProxy: false, 
  },
  
  app: {
    pageTransition: {
      name: 'page',
      mode: 'out-in',
      duration: 300
    }
  }
  
})
