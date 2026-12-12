<template>
  <section id="proyectos" class="wrap pb-24 pt-8" aria-labelledby="projects-title">
    <div class="mb-6 mt-8 flex flex-wrap items-baseline justify-between gap-4">
      <h2 id="projects-title" class="section-title">{{ t("projects.title") }}</h2>
      <NuxtLink :to="localePath('/projects')" class="link text-[0.9375rem]">
        {{ t("projects.all", { count: total }) }}
      </NuxtLink>
    </div>

    <div class="border-b border-rule md:-mx-5">
      <ProjectRow v-for="project in projects" :key="project.slug" :project="project" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{ projects: ProjectsCollectionItem[]; total: number }>();

const { t } = useI18n();
const localePath = useLocalePath();
</script>
