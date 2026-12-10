<script setup lang="ts">
const { baseURL } = useRuntimeConfig().app
const basePath = baseURL.replace(/\/$/, '')

useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${basePath}/favicon-32x32.png` },
    { rel: 'apple-touch-icon', href: `${basePath}/apple-touch-icon.png` },
  ],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <Plausible />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
