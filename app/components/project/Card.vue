<template>
  <UiCard :as="NuxtLink" :to="`/projects/${project.slug}`" class="p-8">
    <div v-if="project.image" class="mb-6 overflow-hidden rounded-xl">
      <img
        :src="publicPath(`projects/${project.image}`)"
        :alt="`Captura de ${project.title}`"
        loading="lazy"
        class="h-48 w-full object-cover"
      />
    </div>
    <h3 class="mb-4 text-xl font-semibold text-white">{{ project.title }}</h3>
    <p class="mb-4 text-gray-300">{{ project.description }}</p>
    <UiTagList v-if="project.stack?.length" :items="project.stack" class="mb-4" />
    <span class="inline-flex items-center text-blue-400 hover:text-blue-300">Ver detalle</span>
  </UiCard>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";
import { NuxtLink } from "#components";

defineProps<{ project: ProjectsCollectionItem }>();
</script>
