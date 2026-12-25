export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  typescript: {
    strict: true,
    shim: false,
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      siteName: process.env.NUXT_PUBLIC_SITE_NAME || 'Dadaş Store - Erzurumspor Taraftar Mağazası',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | Dadaş Store',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Mavi-Beyaz taraftar formaları, antrenman ürünleri, kışlık koleksiyon ve lisanslı stil spor aksesuarları.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Dadaş Store' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/images/logo-emblem.svg' },
      ],
    },
  },

  // Sayfa bazlı render stratejisi (SSR: 7, SSG: 6, CSR: 13)
  routeRules: {
    // SSR - SEO kritik, sık değişen katalog ve vitrin sayfaları
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/markalar': { ssr: true },
    '/markalar/**': { ssr: true },
    '/kampanyalar': { ssr: true },

    // SSG / Statik HTML (prerender) - Nadiren değişen kurumsal ve bilgilendirme sayfaları
    '/sayfa/hakkimizda': { prerender: true },
    '/sayfa/sss': { prerender: true },
    '/sayfa/iletisim': { prerender: true },
    '/sayfa/gizlilik-sozlesmesi': { prerender: true },
    '/sayfa/iade-politikasi': { prerender: true },
    '/sayfa/kullanim-kosullari': { prerender: true },

    // CSR (ssr: false) - Kullanıcıya özel, oturum/sepet bağımlı sayfalar
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirla': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        '/sayfa/hakkimizda',
        '/sayfa/sss',
        '/sayfa/iletisim',
        '/sayfa/gizlilik-sozlesmesi',
        '/sayfa/iade-politikasi',
        '/sayfa/kullanim-kosullari',
      ],
      failOnError: false,
    },
  },
})
