// https://nuxt.com/docs/api/configuration/nuxt-config
import { getSiteOrigin } from './shared/utils/site-origin'

export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
  ],
  css: ['~/assets/css/site.css'],
  features: { inlineStyles: true },
  runtimeConfig: {
    public: {
      siteUrl: '',
    },
  },
  routeRules: {
    '/ekaterina.html': { redirect: { to: '/psychologists/ekaterina', statusCode: 301 } },
    '/sitemap.xml': { prerender: Boolean(getSiteOrigin(process.env.NUXT_PUBLIC_SITE_URL ?? '')) },
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
})
