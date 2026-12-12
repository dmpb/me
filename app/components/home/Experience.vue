<template>
  <section id="registro" class="wrap pb-24 pt-8" aria-labelledby="experience-title">
    <h2 id="experience-title" class="section-title mt-8">{{ t("experience.title") }}</h2>
    <p class="mb-10 mt-2 text-muted">{{ t("experience.intro") }}</p>

    <!-- Cada empleo es una versión: la más reciente es la mayor. Todo el texto está en el HTML;
         el acordeón solo muestra u oculta los cambios. -->
    <ol class="border-b border-rule">
      <li v-for="(job, i) in experience" :key="job.id" class="border-t border-rule">
        <button
          :id="`ver-${i}`"
          type="button"
          class="version grid w-full grid-cols-[5.5rem_minmax(0,1fr)_1.5rem] gap-4 py-5 text-left md:grid-cols-[7.5rem_minmax(0,1fr)_1.5rem] md:gap-6"
          :aria-expanded="open === i"
          :aria-controls="`ver-${i}-changes`"
          @click="open = open === i ? -1 : i"
        >
          <span class="font-mono text-sm">
            <span class="tag" :class="{ 'tag-current': !job.end }">v{{ experience.length - i }}.0</span>
            <span class="mt-2 block text-muted">{{ formatPeriod(job.start, job.end, locale) }}</span>
            <span v-if="!job.end" class="sr-only">, {{ t("experience.current") }}</span>
          </span>
          <span>
            <span class="block text-lg font-semibold">{{ job.company }} · {{ job.role }}</span>
            <span v-if="job.summary" class="mt-1.5 block max-w-[68ch] text-body">{{ job.summary }}</span>
          </span>
          <span class="icon block h-6 w-6 self-start text-center font-mono text-[1.375rem] leading-none text-accent-ink" :class="{ 'is-open': open === i }" aria-hidden="true">+</span>
        </button>
        <ul
          v-show="open === i"
          :id="`ver-${i}-changes`"
          class="changes mb-6 flex flex-col gap-2 rounded-md border border-rule bg-surface px-5 py-4 text-[0.9375rem] text-body md:ml-36"
          :aria-labelledby="`ver-${i}`"
        >
          <li v-for="item in job.highlights" :key="item">
            <span class="font-mono text-accent-ink" aria-hidden="true">+ </span>{{ item }}
          </li>
        </ul>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import type { ExperienceCollectionItem } from "@nuxt/content";

defineProps<{ experience: ExperienceCollectionItem[] }>();

const { t, locale } = useI18n();

// La versión actual empieza abierta.
const open = ref(0);
</script>

<style scoped>
.version:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.tag {
  border: 1px solid var(--rule);
  border-radius: 4px;
  padding: 2px 8px;
}
.tag-current {
  border-color: var(--accent);
  background: var(--accent);
  color: #16181d;
}

.icon {
  transition: transform 250ms ease;
}
.icon.is-open {
  transform: rotate(45deg);
}

.changes {
  animation: open 400ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes open {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
</style>
