// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  ssr: true,

  nitro: {
    preset: 'static',
    prerender: {
      routes: [
        '/routes/amsterdam-schiphol-airport-transfer',
        '/routes/amsterdam-to-rotterdam-chauffeur',
        '/routes/amsterdam-to-the-hague-chauffeur',
        '/routes/amsterdam-keukenhof-tulip-tour',
        '/routes/amsterdam-to-bruges-day-trip',
        '/routes/amsterdam-kinderdijk-windmills-tour',
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/content',
  ],

  content: {
    documentDriven: false,
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Élite Chauffeurs – Luxury Private Chauffeur Service Netherlands',
      meta: [
        {
          name: 'description',
          content:
            'Premium private chauffeur service in the Netherlands. Arrive in style with our fleet of luxury vehicles and experienced bilingual chauffeurs. Airport transfers, full-day hire & bespoke tours.',
        },
        { name: 'theme-color', content: '#0a0a0a' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_US' },
        {
          property: 'og:site_name',
          content: 'Élite Chauffeurs Netherlands',
        },
        {
          property: 'og:image',
          content: '/images/og-image.jpg',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
  },

  typescript: {
    strict: true,
    shim: false,
  },

  tailwindcss: {
    configPath: '~/tailwind.config.ts',
  },
})
