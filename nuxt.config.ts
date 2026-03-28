export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/fonts',
    '@nuxt/image'
  ],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  ui: {
    experimental: {
      componentDetection: true
    }
  },
  routeRules: {
    '/': { prerender: true }
  },
  compatibilityDate: '2026-03-23',
  vite: {
    optimizeDeps: {
      include: [
        'tailwindcss/colors'
      ]
    }
  },
  telemetry: false,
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
      { name: 'Finlandica', provider: 'bunny' },
      { name: 'Arima Madurai', provider: 'bunny' },
      { name: 'Chivo Mono', provider: 'bunny' },
      { name: 'Caveat', provider: 'bunny' }
    ]
  },
  i18n: {
    locales: [
      { code: 'en', name: 'English', language: 'en-US', dir: 'ltr', file: 'en.yml', icon: 'cat-usa' },
      { code: 'fi', name: 'Suomi', language: 'fi-FI', dir: 'ltr', file: 'fi.yml', icon: 'cat-finland' }
    ],
    strategy: 'prefix',
    defaultLocale: 'en',
    skipSettingLocaleOnNavigate: true,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },
  icon: {
    provider: 'iconify',
    customCollections: [{
      prefix: 'cat',
      dir: './app/assets/icons'
    }],
    clientBundle: {
      scan: true,
      includeCustomCollections: true
    }
  }
})
