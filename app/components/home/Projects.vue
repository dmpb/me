<template>
  <section class="relative py-16 md:py-20" aria-labelledby="projects-title">
    <div class="container relative mx-auto px-6">
      <UiSectionHeading id="projects-title">Proyectos Destacados</UiSectionHeading>
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
      </div>
      <div class="mt-10 text-center">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-500 to-gray-600 px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
        >
          Ver todos los proyectos
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{ projects: ProjectsCollectionItem[] }>();
</script>
