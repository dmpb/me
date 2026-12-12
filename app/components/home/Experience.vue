<template>
  <section class="relative py-16 md:py-20" aria-labelledby="experience-title">
    <div class="container relative mx-auto px-6">
      <UiSectionHeading id="experience-title">Experiencia Profesional</UiSectionHeading>

      <div class="relative mt-14">
        <div
          class="absolute bottom-8 left-6 top-8 w-px -translate-x-1/2 bg-linear-to-b from-blue-500/70 via-blue-500/20 to-slate-500/30"
          aria-hidden="true"
        ></div>

        <ol class="relative space-y-10">
          <li v-for="job in experience" :key="job.id" class="relative pl-14">
            <div
              class="absolute left-6 top-8 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-blue-500 ring-4 ring-slate-900"
              aria-hidden="true"
            ></div>
            <UiCard as="article" class="p-8">
              <div class="mb-6 space-y-2">
                <p class="inline-flex flex-wrap items-center gap-2 text-xs text-blue-300/80">
                  <span
                    v-if="job.mode"
                    class="rounded-full border border-blue-500/30 bg-blue-500/15 px-2 py-1"
                  >
                    {{ job.mode }}
                  </span>
                  <span class="text-gray-400">{{ formatPeriod(job.start, job.end) }}</span>
                </p>
                <h3 class="text-2xl font-semibold text-white">{{ job.role }}</h3>
                <p class="text-lg text-gray-400">{{ job.company }}</p>
              </div>
              <ul class="space-y-3 text-gray-300">
                <li v-for="item in job.highlights" :key="item" class="flex items-start">
                  <span class="mr-2 mt-1 text-blue-400" aria-hidden="true">▸</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </UiCard>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ExperienceCollectionItem } from "@nuxt/content";

defineProps<{ experience: ExperienceCollectionItem[] }>();
</script>
