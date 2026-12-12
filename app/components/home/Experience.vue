<template>
  <section id="experiencia" class="py-16 md:py-24" aria-labelledby="experience-title">
    <div class="wrap">
      <UiSectionHeading id="experience-title">Experiencia</UiSectionHeading>

      <ol class="border-t border-rule">
        <li
          v-for="job in experience"
          :key="job.id"
          class="grid gap-3 border-b border-rule py-8 md:grid-cols-[12rem_1fr] md:gap-10"
        >
          <p class="text-sm tabular-nums text-muted md:pt-1">
            {{ formatPeriod(job.start, job.end) }}
          </p>
          <article>
            <h3 class="text-[1.25rem] font-bold" style="font-stretch: 110%">{{ job.company }}</h3>
            <p class="mt-1 text-muted">
              {{ job.role }}<template v-if="job.mode">, {{ job.mode }}</template>
            </p>
            <ul class="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 marker:text-accent-ink">
              <li v-for="item in job.highlights" :key="item">{{ item }}</li>
            </ul>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ExperienceCollectionItem } from "@nuxt/content";

defineProps<{ experience: ExperienceCollectionItem[] }>();
</script>
