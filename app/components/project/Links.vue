<template>
  <ul class="flex flex-wrap gap-x-5 gap-y-2 font-medium">
    <li v-if="detail">
      <NuxtLink :to="localePath(`/projects/${project.slug}`)" class="link">
        {{ t("projects.detail") }}<span class="sr-only">{{ t("projects.of", { title: project.title }) }}</span>
      </NuxtLink>
    </li>
    <li v-if="project.demo">
      <a :href="project.demo" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-1">
        {{ t("projects.demo") }}<span class="sr-only">{{ t("projects.newTab", { title: project.title }) }}</span>
        <UiIcon name="external" :size="14" />
      </a>
    </li>
    <li v-if="project.repo">
      <a :href="project.repo" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-1">
        {{ t("projects.code") }}<span class="sr-only">{{ t("projects.newTab", { title: project.title }) }}</span>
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

const { t } = useI18n();
const localePath = useLocalePath();
</script>
