<template>
  <ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" :aria-label="label">
    <li v-for="item in items" :key="item">{{ item }}</li>
  </ul>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ items: string[]; label?: string }>(), { label: "Tecnologías" });
</script>
