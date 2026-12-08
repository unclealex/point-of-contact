<template>
  <div>
    <header>
      <div class="wrap">
        <NuxtLink class="logo" to="/">Точка контакта</NuxtLink>
        <nav>
          <NuxtLink to="/#catalog">Специалисты</NuxtLink>
          <NuxtLink to="/#about">О проекте</NuxtLink>
          <NuxtLink to="/#gestalt">О гештальте</NuxtLink>
          <NuxtLink to="/#faq">Вопросы и ответы</NuxtLink>
        </nav>
      </div>
    </header>

    <slot />

    <footer>
      <div class="wrap">
        <b>Точка контакта</b>
        <p>Самостоятельный проект студентов МИГИП. Не является официальным сайтом института.</p>
        <small>Проект не предназначен для оказания экстренной помощи.</small>
      </div>
    </footer>
  </div>
</template>
