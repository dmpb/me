<template>
  <article
    class="grid gap-4 border-b border-rule py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline md:gap-10"
    :class="{ 'md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.4fr)]': thumbnail }"
  >
    <NuxtImg
      format="webp"
      v-if="thumbnail && project.image"
      :src="`/projects/${project.image}`"
      sizes="144px"
      densities="x1 x2"
      width="144"
      height="108"
      alt=""
      loading="lazy"
      class="hidden aspect-[4/3] w-36 self-start rounded-lg border border-rule object-cover object-top md:block"
    />
    <div v-else-if="thumbnail" class="hidden md:block" aria-hidden="true"></div>
    <component :is="headingTag" class="text-[1.25rem] font-bold" style="font-stretch: 110%">
      <NuxtLink :to="localePath(`/projects/${project.slug}`)" class="hover:text-accent-ink">
        {{ project.title }}
      </NuxtLink>
    </component>
    <div>
      <p class="max-w-[60ch]">{{ project.description }}</p>
      <UiTagList :items="project.stack" class="mt-3" />
      <ProjectLinks v-if="thumbnail" :project="project" class="mt-4" />
    </div>
    <ProjectLinks v-if="!thumbnail" :project="project" :detail="false" class="md:justify-end" />
  </article>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

withDefaults(
  defineProps<{ project: ProjectsCollectionItem; thumbnail?: boolean; headingTag?: "h2" | "h3" }>(),
  { headingTag: "h3" }
);

const localePath = useLocalePath();
</script>
