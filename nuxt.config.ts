export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/color-mode', '@nuxt/eslint'],

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  content: {
    documentDriven: false,
    highlight: {
      theme: {
        dark: 'github-dark',
        light: 'github-light',
      },
    },
    navigation: {
      fields: ['title', 'description', 'order'],
    },
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: '履修登録ガイド | 名古屋工業大学',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '名古屋工業大学 履修登録に関する総合ガイドサイト',
        },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.icon',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },

  compatibilityDate: '2025-01-01',
})