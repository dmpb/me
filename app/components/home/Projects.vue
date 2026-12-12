<template>
  <section id="proyectos" class="border-t border-rule py-16 md:py-24" aria-labelledby="projects-title">
    <div class="wrap">
      <UiSectionHeading id="projects-title">
        Proyectos
        <template #action>
          <NuxtLink to="/projects" class="link font-medium">Ver todos los proyectos</NuxtLink>
        </template>
      </UiSectionHeading>

      <ProjectFeature v-if="lead" :project="lead" />

      <div v-if="rest.length" class="mt-14 border-t border-rule">
        <ProjectRow v-for="project in rest" :key="project.slug" :project="project" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

const props = defineProps<{ projects: ProjectsCollectionItem[] }>();

const lead = computed(() => props.projects[0]);
const rest = computed(() => props.projects.slice(1));
</script>
