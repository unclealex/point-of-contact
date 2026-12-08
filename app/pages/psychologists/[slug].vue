<script setup lang="ts">
definePageMeta({
  layout: 'site',
  key: route => route.path,
})

const { path } = useRoute()
const { data: profile, error } = await useAsyncData(`psychologist:${path}`, () =>
  queryCollection('psychologists').path(path.replace(/\/$/, '')).first(),
)

if (error.value) {
  throw error.value
}
if (!profile.value) {
  throw createError({ statusCode: 404, statusMessage: 'Profile not found', fatal: true })
}

useSeoMeta({
  title: () => `${profile.value?.title} — Точка контакта`,
  description: () => profile.value?.description || profile.value?.summary,
  robots: () => profile.value?.noindex ? 'noindex' : undefined,
})
useCanonical(() => profile.value?.path ?? path)
</script>

<template>
  <main v-if="profile" class="wrap">
    <div class="crumb"><NuxtLink to="/#catalog">Специалисты</NuxtLink> / {{ profile.title }}</div>
    <h1>{{ profile.title }}</h1>

    <div class="profile">
      <aside>
        <img :src="profile.photo" :alt="profile.title">
        <div class="price">{{ formatPrice(profile.price) }}</div>
        <p>{{ profile.duration }} · {{ formatMeetingFormats(profile.formats).toLowerCase() }}</p>
        <a v-if="profile.telegram" class="button" :href="profile.telegram">Написать в Telegram</a>
        <a v-if="profile.phone" class="button outline" :href="`tel:${profile.phone.number}`">
          {{ profile.phone.label }}
        </a>
      </aside>

      <div>
        <p class="muted">{{ profile.status }}</p>
        <ContentRenderer :value="profile" :prose="false" />

        <section
          v-if="profile.excludedTopics?.length"
          class="excluded-topics"
          aria-labelledby="excluded-topics-heading"
        >
          <h2 id="excluded-topics-heading">С чем я не работаю</h2>
          <ul>
            <li v-for="topic in profile.excludedTopics" :key="topic">{{ topic }}</li>
          </ul>
        </section>
      </div>
    </div>
  </main>
</template>

<style scoped>
.excluded-topics {
  margin-top: 24px;
  padding: 18px 20px;
  border-inline-start: 4px solid #9c6a49;
  background: #faf4ef;
}

.excluded-topics h2 {
  margin: 0 0 10px;
  color: #69452e;
}

.excluded-topics ul {
  margin: 0;
  padding-inline-start: 20px;
}
</style>
