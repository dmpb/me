<template>
  <div>
    <UiPageHero
      title="Proyectos"
      description="Trabajos recientes con enfoque en producto, rendimiento y experiencia de usuario."
    />
    <section class="relative pb-16 pt-6 lg:pt-10">
      <div class="container relative mx-auto px-6">
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: projects } = await useProjects();

useHead({ title: "Proyectos - Daniel Ponce" });
</script>
