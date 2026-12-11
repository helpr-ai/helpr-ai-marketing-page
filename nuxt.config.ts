// nuxt.config.ts
export default defineNuxtConfig({
  ssr: true,
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/sitemap.xml',
        '/sitemap_index.xml',
        '/__sitemap__/nl-NL.xml',
        '/__sitemap__/en-GB.xml',
        '/nl/certificering/safety-culture-ladder',
        '/en/certification/safety-culture-ladder',
        '/nl/flyers/safety-culture-ladder',
        '/en/flyers/safety-culture-ladder',
        '/nl/rie',
        '/en/rie',
        '/nl/rie-voor-adviesbureaus',
        '/en/rie-voor-adviesbureaus',
        '/nl/blog',
        '/en/blog',
        '/nl/blog/verbeterdag-ai-interviews',
        '/en/blog/verbeterdag-ai-interviews',
        '/nl/blog/enexis-safety-culture-ladder',
        '/en/blog/enexis-safety-culture-ladder',
        '/nl/blog/vink-microtherm-rie-werkvloer',
        '/en/blog/vink-microtherm-rie-werkvloer'
      ]
    }
  },
  modules: ['@nuxtjs/i18n', '@nuxtjs/sitemap'],
  site: {
    url: 'https://helpr.ai'
  },
  sitemap: {
    autoI18n: true,
    trailingSlash: true,
    defaults: {
      changefreq: 'weekly',
      priority: 0.8,
      lastmod: new Date().toISOString()
    }
  },
  i18n: {
    locales: [
      { code: 'nl', iso: 'nl-NL', name: 'Nederlands', file: 'nl.json' },
      { code: 'en', iso: 'en-GB', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'nl',
    strategy: 'prefix',
    lazy: true,
    langDir: 'locales/',
    // Browser-based taaldetectie staat uit zolang de EN-vertalingen nog niet bij zijn.
    // Iedereen landt op NL; de /en/ routes blijven bestaan en bereikbaar.
    // Zet deze terug op het object-form zodra EN volledig vertaald is.
    detectBrowserLanguage: false,
    customRoutes: 'config',
    pages: {
      'index': {
        nl: '/',
        en: '/'
      },
      'about': {
        nl: '/over-ons',
        en: '/about'
      },
      'sample': {
        nl: '/voorbeeld',
        en: '/sample'
      },
      'product': {
        nl: '/product',
        en: '/product'
      },
      'product-toolbox': {
        nl: '/product/toolbox',
        en: '/product/toolbox'
      },
      'product-safety-culture-ladder': {
        nl: '/product/safety-culture-ladder',
        en: '/product/safety-culture-ladder'
      },
      'certificering-safety-culture-ladder': {
        nl: '/certificering/safety-culture-ladder',
        en: '/certification/safety-culture-ladder'
      },
      'flyers-safety-culture-ladder': {
        nl: '/flyers/safety-culture-ladder',
        en: '/flyers/safety-culture-ladder'
      },
      'rie': {
        nl: '/rie',
        en: '/rie'
      },
      'rie-voor-adviesbureaus': {
        nl: '/rie-voor-adviesbureaus',
        en: '/rie-voor-adviesbureaus'
      },
      'blog': {
        nl: '/blog',
        en: '/blog'
      },
      'blog-verbeterdag-ai-interviews': {
        nl: '/blog/verbeterdag-ai-interviews',
        en: '/blog/verbeterdag-ai-interviews'
      },
      'blog-enexis-safety-culture-ladder': {
        nl: '/blog/enexis-safety-culture-ladder',
        en: '/blog/enexis-safety-culture-ladder'
      },
      'blog-vink-microtherm-rie-werkvloer': {
        nl: '/blog/vink-microtherm-rie-werkvloer',
        en: '/blog/vink-microtherm-rie-werkvloer'
      }
    }
  },
  app: {
    head: {
      title: 'Helpr.ai · Toolbox voor certificerend Nederland',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'AI-toolbox voor certificerend Nederland. Wij stroomlijnen certificeringstrajecten met realistische AI-interviews, zodat QHSE-adviseurs meer tijd hebben voor het echte advies.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
        { rel: 'manifest', href: '/favicon/site.webmanifest' }
      ]
    }
  },
  css: ['@/assets/css/tailwind.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },
  compatibilityDate: '2024-10-01'
})
