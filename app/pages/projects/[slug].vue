<template>
  <div v-if="project">
    <section class="relative overflow-hidden">
      <div class="hero-overlay absolute inset-0 backdrop-blur-3xl"></div>
      <div class="container relative mx-auto px-6 pb-16 pt-10 lg:py-20">
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div class="space-y-5">
            <NuxtLink
              to="/projects"
              class="inline-flex items-center gap-2 text-sm font-medium text-blue-300 hover:text-blue-200"
            >
              <span aria-hidden="true">←</span> Volver a proyectos
            </NuxtLink>
            <h1 class="text-4xl font-bold leading-tight text-white lg:text-6xl">
              <span
                class="block bg-linear-to-r from-blue-400 via-purple-500 to-gray-600 bg-clip-text text-transparent"
              >
                {{ project.title }}
              </span>
            </h1>
            <p class="text-xl leading-relaxed text-gray-300">{{ project.description }}</p>
            <UiTagList v-if="project.stack?.length" :items="project.stack" />
            <div class="flex flex-wrap gap-3">
              <a
                v-if="project.demo"
                :href="project.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full bg-blue-500 px-5 py-2 font-semibold text-white hover:bg-blue-600"
              >
                Ver demo
              </a>
              <a
                v-if="project.repo"
                :href="project.repo"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full border border-blue-400/60 px-5 py-2 font-semibold text-blue-300 hover:bg-blue-500/10"
              >
                Ver código
              </a>
            </div>
          </div>

          <div v-if="project.image" class="relative">
            <div
              class="absolute inset-0 rotate-3 transform rounded-3xl bg-linear-to-r from-blue-500 to-gray-600"
            ></div>
            <div class="relative rounded-3xl bg-linear-to-r from-blue-500 to-gray-600 p-1">
              <div class="surface-deep rounded-3xl p-6">
                <img
                  :src="publicPath(`projects/${project.image}`)"
                  :alt="`Captura de ${project.title}`"
                  class="h-auto w-full rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="relative py-12">
      <div class="container relative mx-auto px-6">
        <ContentRenderer
          class="project-content prose prose-invert mx-auto max-w-3xl lg:max-w-4xl"
          :value="project"
        />
      </div>
    </section>

    <nav class="relative pb-16" aria-label="Otros proyectos">
      <div class="container relative mx-auto grid grid-cols-1 gap-6 px-6 md:grid-cols-2">
        <UiCard v-if="prev" :as="NuxtLink" :to="prev.path" class="p-6">
          <p class="mb-2 text-sm text-slate-400">Proyecto anterior</p>
          <p class="text-lg font-semibold text-white">← {{ prev.title }}</p>
        </UiCard>
        <UiCard v-if="next" :as="NuxtLink" :to="next.path" class="p-6 md:col-start-2 md:text-right">
          <p class="mb-2 text-sm text-gray-400">Siguiente proyecto</p>
          <p class="text-lg font-semibold text-white">{{ next.title }} →</p>
        </UiCard>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { NuxtLink } from "#components";

const route = useRoute();
const slug = String(route.params.slug || "");

const { data: project } = await useAsyncData(`project-${slug}`, () =>
  queryCollection("projects").where("slug", "=", slug).first()
);

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: "Proyecto no encontrado", fatal: true });
}

const { data: surround } = await useAsyncData(`project-surround-${slug}`, () =>
  queryCollectionItemSurroundings("projects", project.value!.path, {
    fields: ["title"],
  }).order("order", "ASC")
);

const prev = computed(() => surround.value?.[0] ?? null);
const next = computed(() => surround.value?.[1] ?? null);

useHead({
  title: `${project.value.title} - Daniel Ponce`,
  meta: [{ name: "description", content: project.value.description }],
});
</script>
