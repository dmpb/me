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
            v-for="project in main"
            :key="project.slug"
            :project="project"
            heading-tag="h2"
            thumbnail
          />
        </div>
      </div>
    </section>

    <section v-if="practice.length" class="pb-16 md:pb-24" aria-labelledby="practice-title">
      <div class="wrap">
        <h2 id="practice-title" class="text-[1.25rem] font-bold" style="font-stretch: 110%">Prácticas</h2>
        <p class="mt-1 max-w-[60ch] text-[0.9375rem] text-muted">
          Ejercicios de estudio, sin página propia. El código está en GitHub.
        </p>
        <ul class="mt-6 border-t border-rule">
          <li
            v-for="project in practice"
            :key="project.slug"
            class="grid gap-2 border-b border-rule py-4 text-[0.9375rem] md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-baseline md:gap-10"
          >
            <h3 class="font-bold">{{ project.title }}</h3>
            <p class="max-w-[60ch] text-muted">{{ project.description }}</p>
            <ProjectLinks :project="project" :detail="false" class="md:justify-end" />
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: projects } = await useProjects();

const main = computed(() => (projects.value ?? []).filter((p) => !p.archived));
const practice = computed(() => (projects.value ?? []).filter((p) => p.archived));

useSiteSeo({
  title: "Proyectos - Daniel Ponce",
  description:
    "Proyectos de Daniel Ponce: dashboards con Next.js, pasarelas de pago con Laravel y Vue, un chatbot de recomendaciones con IA y más, con su stack, demo y código.",
});
</script>
