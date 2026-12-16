// https://nuxt.com/docs/api/configuration/nuxt-config
import { version } from './package.json'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@vueuse/nuxt'],

  ssr: true,

  devtools: {
    enabled: process.env.NODE_ENV === 'development'
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'The Seven Sages of Rome',
      htmlAttrs: {
        lang: 'en'
      },
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'light'
  },

  runtimeConfig: {
    public: {
      appVersion: process.env.NUXT_PUBLIC_APP_VERSION || version,
      directusUrl: process.env.NUXT_PUBLIC_DIRECTUS_URL || process.env.NUXT_CMS_URL || ''
    }
  },

  routeRules: {
    '/gender': { redirect: { to: '/about#gender', statusCode: 301 } },
    '/genre': { redirect: { to: '/about#genre', statusCode: 301 } },
    '/edition': { redirect: { to: 'https://edition.seven-sages-of-rome.org/', statusCode: 301 } },
    '/materials': { redirect: { to: '/publications', statusCode: 301 } },
    '/news/**': { redirect: { to: '/', statusCode: 301 } },
    '/events/**': { redirect: { to: '/', statusCode: 301 } }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    families: [
      // 300 is for the homepage statement; the rest are the weights already in use.
      { name: 'Inter', weights: [300, 400, 500, 600, 700], styles: ['normal', 'italic'] }
    ]
  }
})
