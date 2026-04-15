// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  compatibilityDate: '2025-07-15',
  experimental: {
    serverAppConfig: false,
  },
  vite: {
    build: {
      modulePreload: {
        polyfill: false,
      },
    },
  },
  devtools: {
    enabled: true,

    // timeline: {
    //   enabled: true,
    // },
  },
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      titleTemplate: '%s',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
      ],
    },
  },
})
