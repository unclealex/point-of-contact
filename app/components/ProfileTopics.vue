<script setup lang="ts">
defineProps<{ topics: string[] }>()
</script>

<template>
  <div class="tags">
    <span v-for="topic in topics" :key="topic" class="tag">{{ topic }}</span>
  </div>
</template>
