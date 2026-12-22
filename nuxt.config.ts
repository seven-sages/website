// https://nuxt.com/docs/api/configuration/nuxt-config
import { version } from './package.json'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@vueuse/nuxt', '@nuxtjs/seo'],

  ssr: true,

  devtools: {
    enabled: process.env.NODE_ENV === 'development'
  },

  css: ['~/assets/css/main.css'],

  // Feeds the title template, canonical URLs, Open Graph tags, robots.txt,
  // the sitemap and Schema.org. Set NUXT_SITE_ENV=staging on non-production
  // deployments to keep them out of search engines.
  site: {
    url: 'https://seven-sages-of-rome.org',
    name: 'The Seven Sages of Rome',
    description: 'A UK–German research project on the Seven Sages of Rome, a story cycle told in at least 30 languages from Central Asia to Iceland.',
    defaultLocale: 'en',
    separator: '–',
    twitter: '7SagesResearch'
  },

  // The site has no dark theme; without this a stored or system preference
  // puts Nuxt UI overlays (drawer, modals) into dark mode.
  ui: {
    colorMode: false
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
    '/events/**': { redirect: { to: '/', statusCode: 301 } },
    // Placeholder page with sample posts, not linked anywhere yet.
    '/blog': { robots: false }
  },

  compatibilityDate: '2025-01-15',
  aiReady: false,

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
      { name: 'Inter', weights: [300, 400, 500, 600, 700], styles: ['normal', 'italic'] },
      // Home hero heading only; Prata ships in a single weight.
      { name: 'Prata', weights: [400], styles: ['normal'] }
    ]
  },
  // Not used: no prerendering to check links on, no llms.txt, and the
  // Docker build keeps no cache between deploys for skew protection.
  linkChecker: false,

  // No generated social images: see seo.meta above.
  ogImage: false,

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'The Seven Sages of Rome',
      url: 'https://seven-sages-of-rome.org',
      logo: '/logo.svg',
      sameAs: ['https://x.com/7SagesResearch']
    }
  },

  seo: {
    // Icons are set in app.vue. The module's own og-image.png handling writes
    // a relative og:image URL, which link previews ignore, so the default
    // image is set here; pages with an image of their own replace it.
    metaDataFiles: false,
    meta: {
      ogImage: {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'The Seven Sages of Rome'
      }
    }
  },

  sitemap: {
    sources: ['/api/__sitemap__/urls']
  },
  skewProtection: false
})
