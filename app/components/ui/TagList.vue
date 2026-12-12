<template>
  <ul class="flex flex-wrap gap-2">
    <li
      v-for="item in items"
      :key="item"
      class="skill-tag rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-300"
    >
      {{ item }}
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ items: string[] }>();
</script>
