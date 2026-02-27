import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/color-mode'],
  colorMode: {
    classSuffix: '',   // adds class="dark" to <html>, not "dark-mode"
    preference: 'dark',
    fallback: 'dark',
  },
  app: {
    head: {
      title: 'ASCII Cam 📷',
      meta: [
        { name: 'description', content: 'Aplicativo para converter a imagem da sua câmera/webcam em desenhos ASCII em tempo real.' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },
  vite: {
    plugins: [tailwindcss()] as any,
  },
  css: ['~/assets/css/main.css'],
})
