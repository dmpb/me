<template>
  <article class="grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-12">
    <NuxtLink
      v-if="project.image"
      :to="`/projects/${project.slug}`"
      class="block overflow-hidden rounded-xl border border-rule"
      tabindex="-1"
      aria-hidden="true"
    >
      <NuxtImg
        format="webp"
        :src="`/projects/${project.image}`"
        sizes="640px"
        alt=""
        loading="lazy"
        class="aspect-[16/10] w-full object-cover object-top"
      />
    </NuxtLink>
    <div>
      <h3 class="type-display text-[1.953rem] md:text-[2.441rem]">{{ project.title }}</h3>
      <p class="mt-4 max-w-[52ch] text-lg">{{ project.description }}</p>
      <UiTagList :items="project.stack" class="mt-5" />
      <ProjectLinks :project="project" class="mt-6" />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{ project: ProjectsCollectionItem }>();
</script>
