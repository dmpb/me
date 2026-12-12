<template>
  <article class="flex flex-col gap-4.5 border-b-2 border-r-2 border-ink p-6 transition-colors hover:bg-surface md:p-8">
    <div class="flex items-center justify-between gap-4 text-[0.8125rem] text-muted">
      <p class="flex items-center gap-2.5">
        <span class="lot-marker" :class="live ? 'bg-accent' : 'bg-paper'" aria-hidden="true"></span>
        {{ t("hero.lot", { number: String(number).padStart(2, "0") }) }}<span v-if="live" class="sr-only">{{ t("projects.live") }}</span>
      </p>
      <p v-if="project.area">{{ project.area }}</p>
    </div>

    <NuxtLink :to="localePath(`/projects/${project.slug}`)" tabindex="-1" aria-hidden="true" class="block">
      <NuxtImg
        v-if="project.image"
        format="webp"
        :src="`/projects/${project.image}`"
        sizes="400px md:640px lg:480px"
        alt=""
        loading="lazy"
        class="aspect-video w-full border border-dashed border-muted object-cover object-top"
      />
      <ProjectLotPlan v-else class="aspect-video border border-dashed border-muted" />
    </NuxtLink>

    <h3 class="mt-1 text-[2.125rem] font-extrabold leading-none tracking-tight" style="font-stretch: 118%">
      <NuxtLink :to="localePath(`/projects/${project.slug}`)" class="hover:text-accent-ink">{{ project.title }}</NuxtLink>
    </h3>
    <p class="text-ink/80">{{ project.description }}</p>
    <UiTagList :items="project.stack" />
    <ProjectLinks :project="project" class="mt-auto pt-1.5" />
  </article>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

const props = defineProps<{ project: ProjectsCollectionItem; number: number }>();

const { t } = useI18n();
const localePath = useLocalePath();

// En ámbar, los proyectos que se pueden visitar en línea.
const live = computed(() => Boolean(props.project.demo));
</script>
