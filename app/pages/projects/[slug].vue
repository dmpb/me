<template>
  <div v-if="project">
    <UiPageHero :title="project.title" :description="project.description">
      <template #before>
        <NuxtLink
          to="/projects"
          class="mb-6 inline-flex items-center gap-2 text-sm text-band-muted transition-colors hover:text-band-ink"
        >
          <UiIcon name="arrow-left" :size="16" /> Todos los proyectos
        </NuxtLink>
      </template>
      <dl
        v-if="facts.length"
        class="mt-8 grid max-w-4xl gap-x-10 gap-y-4 border-t border-band-muted/40 pt-6 sm:grid-cols-[auto_auto_minmax(0,1fr)]"
      >
        <div v-for="fact in facts" :key="fact.label">
          <dt class="text-sm text-band-muted">{{ fact.label }}</dt>
          <dd class="mt-0.5 font-semibold">{{ fact.value }}</dd>
        </div>
      </dl>
      <ul class="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-band-muted" aria-label="Tecnologías">
        <li v-for="item in project.stack" :key="item">{{ item }}</li>
      </ul>
      <div v-if="project.demo || project.repo" class="mt-8 flex flex-wrap gap-3">
        <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" class="btn-primary">
          Ver demo <UiIcon name="external" :size="16" />
        </a>
        <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener noreferrer" class="btn-ghost">
          Ver código <UiIcon name="external" :size="16" />
        </a>
      </div>
    </UiPageHero>

    <div class="wrap py-12 md:py-16">
      <NuxtImg
        format="webp"
        v-if="project.image"
        :src="`/projects/${project.image}`"
        sizes="640px md:768px lg:896px"
        fetchpriority="high"
        :alt="`Captura de ${project.title}`"
        class="mb-12 w-full max-w-4xl rounded-xl border border-rule"
      />
      <ContentRenderer class="prose project-content" :value="project" />
    </div>

    <nav class="border-t border-rule" aria-label="Otros proyectos">
      <div class="wrap grid gap-6 py-10 sm:grid-cols-2">
        <NuxtLink v-if="prev" :to="prev.path" class="group">
          <span class="flex items-center gap-2 text-sm text-muted">
            <UiIcon name="arrow-left" :size="14" /> Proyecto anterior
          </span>
          <span class="mt-1 block text-lg font-bold group-hover:text-accent-ink">{{ prev.title }}</span>
        </NuxtLink>
        <NuxtLink v-if="next" :to="next.path" class="group sm:col-start-2 sm:text-right">
          <span class="flex items-center gap-2 text-sm text-muted sm:justify-end">
            Siguiente proyecto <UiIcon name="arrow-right" :size="14" />
          </span>
          <span class="mt-1 block text-lg font-bold group-hover:text-accent-ink">{{ next.title }}</span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug || "");

const { data: project } = await useAsyncData(`project-${slug}`, () =>
  queryCollection("projects").where("slug", "=", slug).first()
);

if (!project.value || project.value.archived) {
  throw createError({ statusCode: 404, statusMessage: "Proyecto no encontrado", fatal: true });
}

const { data: surround } = await useAsyncData(`project-surround-${slug}`, () =>
  queryCollectionItemSurroundings("projects", project.value!.path, {
    fields: ["title"],
  })
    .where("archived", "=", false)
    .order("order", "ASC")
);

const facts = computed(() =>
  [
    { label: "Año", value: project.value?.year },
    { label: "Rol", value: project.value?.role },
    { label: "Resultado", value: project.value?.outcome },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value))
);

const prev = computed(() => surround.value?.[0] ?? null);
const next = computed(() => surround.value?.[1] ?? null);

useSiteSeo({
  title: `${project.value.title} - Proyecto de Daniel Ponce`,
  description: project.value.description,
  image: project.value.image ? `projects/${project.value.image}` : undefined,
  imageAlt: project.value.image ? `Captura de ${project.value.title}` : undefined,
  type: "article",
});
</script>
