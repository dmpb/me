<template>
  <ul class="flex flex-wrap gap-x-5 gap-y-2 font-medium">
    <li v-if="detail">
      <NuxtLink :to="`/projects/${project.slug}`" class="link">
        Ver detalle<span class="sr-only"> de {{ project.title }}</span>
      </NuxtLink>
    </li>
    <li v-if="project.demo">
      <a :href="project.demo" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-1">
        Ver demo<span class="sr-only"> de {{ project.title }} (abre en otra pestaña)</span>
        <UiIcon name="external" :size="14" />
      </a>
    </li>
    <li v-if="project.repo">
      <a :href="project.repo" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-1">
        Ver código<span class="sr-only"> de {{ project.title }} (abre en otra pestaña)</span>
        <UiIcon name="external" :size="14" />
      </a>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

withDefaults(defineProps<{ project: ProjectsCollectionItem; detail?: boolean }>(), {
  detail: true,
});
</script>
