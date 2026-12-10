<script setup lang="ts">
if (import.meta.env.PROD) {
  useHead({
    script: [
      {
        key: 'plausible',
        src: 'https://analytics.mcashq.ru/js/pa-N6ieHYp8Jccs_2eNg98hb.js',
        async: true,
      },
      {
        key: 'plausible-init',
        textContent: 'window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()',
      },
    ],
  })
}
</script>

<template>
  <!-- plausible -->
</template>
