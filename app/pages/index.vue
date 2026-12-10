<script setup lang="ts">
definePageMeta({ layout: 'site', alias: '/index.html' })
useSeoMeta({
  title: 'Психологическая поддержка в гештальт-подходе — Точка контакта',
  description: 'Каталог начинающих гештальт-терапевтов МИГИП. Найдите специалиста по теме, формату и стоимости встречи и договоритесь о записи напрямую.',
})
useCanonical('/')

const { data: psychologists, error } = await useAsyncData('psychologists:catalog', () =>
  queryCollection('psychologists')
    .select('path', 'title', 'photo', 'status', 'summary', 'price', 'duration', 'formats', 'topics')
    .order('title', 'ASC')
    .all(),
)

if (error.value) {
  throw error.value
}

const name = ref('')
const format = ref('')
const maxPrice = ref<number | ''>('')
const topic = ref('')

const topics = computed(() => [...new Set(psychologists.value?.flatMap(person => person.topics))])

const filteredPsychologists = computed(() => {
  const nameQuery = name.value.trim().toLowerCase()

  return (psychologists.value ?? []).filter(person =>
    person.title.toLowerCase().includes(nameQuery)
    && (!format.value || person.formats.some(value => value === format.value))
    && (maxPrice.value === '' || person.price <= maxPrice.value)
    && (!topic.value || person.topics.includes(topic.value)),
  )
})

const specialistForms = {
  one: 'специалист',
  few: 'специалиста',
  many: 'специалистов',
  other: 'специалистов',
  zero: 'специалистов',
  two: 'специалиста',
}
const pluralRules = new Intl.PluralRules('ru-RU')
const resultCount = computed(() => {
  const count = filteredPsychologists.value.length
  if (count === 0) return 'Специалисты не найдены'

  const plural = pluralRules.select(count)
  return `${plural === 'one' ? 'Найден' : 'Найдено'} ${count} ${specialistForms[plural]}`
})
</script>

<template>
  <section class="intro">
    <div class="wrap">
      <div class="intro-copy">
        <h1>Психологическая поддержка в гештальт-подходе</h1>
        <p>Встречи проводят студенты третьего курса МИГИП в рамках практики с супервизией.</p>
        <a class="button" href="#catalog">Выбрать специалиста</a>
      </div>
      <div class="intro-art" aria-hidden="true"></div>
    </div>
  </section>

  <main id="catalog" class="wrap">
    <h2>Каталог специалистов</h2>
    <div class="filters">
      <label>
        Имя
        <input v-model="name" placeholder="Поиск по имени">
      </label>
      <label>
        Формат
        <select v-model="format">
          <option value="">Все</option>
          <option>Онлайн</option>
          <option>Очно</option>
        </select>
      </label>
      <label>
        Стоимость до, ₽
        <input v-model.number="maxPrice" type="number" min="0" placeholder="Любая">
      </label>
      <label>
        Тема
        <select v-model="topic">
          <option value="">Все темы</option>
          <option v-for="item in topics" :key="item">{{ item }}</option>
        </select>
      </label>
    </div>

    <p class="muted" aria-live="polite">{{ resultCount }}</p>

    <article v-for="person in filteredPsychologists" :key="person.path" class="person">
      <NuxtLink :to="person.path">
        <img :src="person.photo" :alt="person.title">
      </NuxtLink>
      <div>
        <h3><NuxtLink :to="person.path">{{ person.title }}</NuxtLink></h3>
        <p class="muted">{{ person.status }}</p>
        <p>{{ person.summary }}</p>
        <p>{{ formatMeetingFormats(person.formats) }}</p>
        <ProfileTopics :topics="person.topics" />
      </div>
      <div class="actions">
        <div class="price">{{ formatPrice(person.price) }}</div>
        <p class="muted">{{ person.duration }}</p>
        <NuxtLink class="button" :to="person.path">Подробнее</NuxtLink>
      </div>
    </article>
  </main>

  <section class="wrap section" id="about">
    <h2>О проекте</h2>
    <p>Мы — студенты третьего года обучения гештальт-терапии в Московском институте гештальта и психодрамы (МИГИП), выпускающие тренеры Михаил Кряхтунов и Дмитрий Бакушин.</p>
    <p>За годы обучения нас объединили любовь к гештальт-подходу, вера в его возможности и желание развиваться в профессии. Так появилась идея создания «Точки контакта» — нашего общего пространства для развития терапевтической практики.</p>
    <p>При этом мы очень разные. Среди нас есть психологи с многолетней практикой и те, для кого психология стала новой профессией, а за плечами уже большой опыт работы в других сферах. Каждый из нас привносит в терапию что-то своё: профессиональные знания, жизненный опыт, особенности личности и своё восприятие мира. Нам кажется ценным это разнообразие, ведь в выборе терапевта важны не только его образование и опыт, но и то, насколько вам комфортно рядом с ним.</p>
    <p>Сейчас мы находимся на завершающем этапе обучения в МИГИП, и впереди у каждого из нас подготовка трёх учебных кейсов. Это описание и анализ терапевтической работы с клиентом продолжительностью не менее десяти встреч. В связи с этим мы предлагаем два формата работы: вы можете обратиться к любому из нас на обычных условиях или стать кейсовым клиентом и воспользоваться специальными финансовыми условиями.</p>
    <p>Участие в учебном кейсе обсуждается заранее и возможно только с вашего добровольного согласия. Мы соблюдаем конфиденциальность, а при подготовке учебных материалов не раскрываем личные данные клиента. Независимо от выбранного формата вся наша работа проходит с супервизионной поддержкой, а решение о продолжительности терапии всегда остаётся за вами.</p>
  </section>

  <section class="wrap section" id="gestalt">
    <h2>Что такое гештальт-терапия</h2>
    <p>Это подход, который помогает лучше понимать свои чувства, потребности и реакции, замечать привычные способы строить отношения и искать новые способы справляться с трудностями. На встречах можно обсуждать текущие события, прошлый опыт и то, что происходит в разговоре с терапевтом.</p>
  </section>

  <section class="wrap section" id="faq">
    <h2>Частые вопросы</h2>
    <details>
      <summary>Обязательно ли посещать десять встреч?</summary>
      <p>Нет. Мы заинтересованы в регулярной работе, но решение о продолжении остаётся за вами.</p>
    </details>
    <details>
      <summary>Что такое супервизия?</summary>
      <p>Обсуждение профессиональной работы с более опытным специалистом с соблюдением конфиденциальности.</p>
    </details>
    <details>
      <summary>Как записаться?</summary>
      <p>Откройте анкету и напишите специалисту напрямую, чтобы согласовать время и условия.</p>
    </details>
  </section>
</template>
