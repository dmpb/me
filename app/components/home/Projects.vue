<template>
  <section id="proyectos" class="wrap py-20 md:py-30" aria-labelledby="projects-title">
    <div class="mb-14 grid gap-6 md:grid-cols-2 md:items-end md:gap-18">
      <h2 id="projects-title" class="type-display plan-title">Plano de proyectos</h2>
      <div class="text-[1.0625rem] text-muted">
        <p>
          Cada lote es un producto que diseñé y construí completo. Los marcados en ámbar están en producción y
          puedes visitarlos.
        </p>
        <NuxtLink to="/projects" class="link mt-3 inline-block font-semibold text-ink">
          Ver todos los proyectos
        </NuxtLink>
      </div>
    </div>

    <div class="grid border-l-2 border-t-2 border-ink lg:grid-cols-2">
      <ProjectLot v-for="(project, index) in projects" :key="project.slug" :project="project" :number="index + 1" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{ projects: ProjectsCollectionItem[] }>();
</script>
