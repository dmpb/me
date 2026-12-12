<template>
  <!-- Imagen por defecto de un proyecto sin captura: una ventana de terminal con su nombre. -->
  <div class="flex flex-col overflow-hidden rounded border border-rule bg-slot font-mono text-[0.625rem] leading-relaxed" aria-hidden="true">
    <div class="flex gap-1 border-b border-rule px-2 py-1.5">
      <span class="h-1.5 w-1.5 rounded-full bg-rule"></span>
      <span class="h-1.5 w-1.5 rounded-full bg-rule"></span>
      <span class="h-1.5 w-1.5 rounded-full bg-accent"></span>
    </div>
    <div class="flex flex-1 flex-col justify-center gap-0.5 px-3 text-muted">
      <p><span class="text-accent-ink">$</span> open {{ project.slug }}</p>
      <p v-if="project.area" class="truncate text-ink">{{ project.area }}</p>
      <p v-if="project.year">{{ project.year }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{ project: ProjectsCollectionItem }>();
</script>
