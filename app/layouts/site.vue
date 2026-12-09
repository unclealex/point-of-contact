<script setup lang="ts">
const { baseURL } = useRuntimeConfig().app
const basePath = baseURL.replace(/\/$/, '')
const logoUrl = `${basePath}/tochka-kontakta-logo.png`
const footerLogoUrl = `${basePath}/tochka-kontakta-logo-white.png`
const copyrightYear = useState('site-copyright-year', () => new Date().getFullYear())
const navigation = [
  { to: '/#catalog', label: 'Специалисты' },
  { to: '/#about', label: 'О проекте' },
  { to: '/#gestalt', label: 'О гештальте' },
  { to: '/#faq', label: 'Вопросы и ответы' },
]
</script>

<template>
  <div>
    <header>
      <div class="wrap">
        <NuxtLink class="logo" to="/">
          <img :src="logoUrl" alt="Точка контакта" width="1196" height="341">
        </NuxtLink>
        <nav aria-label="Основная навигация">
          <NuxtLink v-for="link in navigation" :key="link.to" :to="link.to">
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>
    </header>

    <slot />

    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-content">
          <NuxtLink class="logo" to="/">
            <img :src="footerLogoUrl" alt="Точка контакта" width="2172" height="724">
          </NuxtLink>
          <nav class="footer-nav" aria-label="Навигация в подвале">
            <NuxtLink v-for="link in navigation" :key="link.to" :to="link.to">
              {{ link.label }}
            </NuxtLink>
          </nav>
        </div>
        <div class="footer-note">
          <small>© {{ copyrightYear }} Точка контакта</small>
          <div class="footer-disclosures">
            <small>Самостоятельный проект студентов МИГИП. Не является официальным сайтом института.</small>
            <small>Проект не предназначен для оказания экстренной помощи.</small>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
