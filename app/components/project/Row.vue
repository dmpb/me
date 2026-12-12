<template>
  <article class="project-row group relative grid gap-5 border-t border-rule py-7 md:grid-cols-[12.5rem_minmax(0,1fr)] md:gap-7 md:px-5 lg:grid-cols-[12.5rem_minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,0.8fr)]">
    <NuxtImg
      v-if="project.image"
      format="webp"
      :src="`/projects/${project.image}`"
      sizes="400px md:200px"
      densities="x1 x2"
      alt=""
      loading="lazy"
      class="thumb aspect-[16/10] w-full rounded border border-rule bg-surface object-cover object-top"
    />
    <ProjectPlaceholder v-else :project="project" class="thumb aspect-[16/10] w-full" />

    <div>
      <component :is="headingTag" class="text-[1.375rem] font-semibold leading-snug">
        <!-- El enlace del título cubre toda la fila (::after). -->
        <NuxtLink :to="localePath(`/projects/${project.slug}`)" class="row-link">
          {{ project.title }} <span class="arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </component>
      <p v-if="meta" class="meta mt-1.5">{{ meta }}</p>
    </div>

    <div class="md:col-start-2 lg:col-start-auto">
      <p class="text-body">{{ project.description }}</p>
      <ProjectLinks v-if="links" :project="project" :detail="false" class="relative z-10 mt-3" />
    </div>

    <ul v-if="project.stack.length" class="meta leading-[1.8] md:col-start-2 lg:col-start-auto" :aria-label="t('projects.stack')">
      <li v-for="(item, i) in project.stack" :key="item" class="inline">{{ item }}<template v-if="i < project.stack.length - 1"> · </template></li>
    </ul>
  </article>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

const props = withDefaults(
  defineProps<{ project: ProjectsCollectionItem; headingTag?: "h2" | "h3"; links?: boolean }>(),
  { headingTag: "h3", links: false }
);

const { t } = useI18n();
const localePath = useLocalePath();

const meta = computed(() => [props.project.area, props.project.year].filter(Boolean).join(" · "));
</script>

<style scoped>
.project-row {
  transition: background-color 250ms ease;
}
.project-row:hover {
  background: var(--surface);
}

.row-link::after {
  content: "";
  position: absolute;
  inset: 0;
}
.row-link:focus-visible {
  outline: none;
}
.row-link:focus-visible::after {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.thumb {
  transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.project-row:hover .thumb {
  transform: translateY(-4px) rotate(-1deg);
}

.arrow {
  display: inline-block;
  color: var(--accent-ink);
  opacity: 0;
  transform: translateX(-8px);
  transition: transform 250ms ease, opacity 250ms ease;
}
.project-row:hover .arrow,
.row-link:focus-visible .arrow {
  opacity: 1;
  transform: none;
}
</style>
