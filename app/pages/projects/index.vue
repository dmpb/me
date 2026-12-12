<template>
  <div>
    <UiPageHero
      title="Proyectos"
      description="Aplicaciones que he construido, desde sistemas para clientes hasta proyectos personales. Cada una incluye su stack y, cuando existe, la demo o el código."
    />
    <section class="py-12 md:py-16" aria-label="Lista de proyectos">
      <div class="wrap">
        <div class="border-t border-rule">
          <ProjectRow
            v-for="project in projects"
            :key="project.slug"
            :project="project"
            heading-tag="h2"
            thumbnail
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: projects } = await useProjects();

useSiteSeo({
  title: "Proyectos - Daniel Ponce",
  description:
    "Proyectos de Daniel Ponce: dashboards con Next.js, pasarelas de pago con Laravel y Vue, mapas 3D inmobiliarios y más, con su stack, demo y código.",
});
</script>
