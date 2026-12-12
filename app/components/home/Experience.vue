<template>
  <section id="experiencia" class="bg-band text-band-ink" aria-labelledby="experience-title">
    <div class="wrap py-20 md:py-30">
      <div class="mb-16 grid gap-6 md:mb-18 md:grid-cols-2 md:items-end md:gap-18">
        <h2 id="experience-title" class="type-display plan-title">La ruta</h2>
        <p class="text-[1.0625rem] text-band-muted">
          {{ intro }}
          <template v-if="achievement">
            {{ achievement.title }}<template v-if="achievement.detail"> de {{ achievement.detail }}</template>.
          </template>
        </p>
      </div>

      <ol class="flex flex-col gap-11 border-l-2 border-dashed border-band-muted pl-9">
        <li
          v-for="job in experience"
          :key="job.id"
          class="relative grid gap-x-12 gap-y-2.5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
        >
          <span
            class="lot-marker absolute -left-[2.9rem] top-1 h-4! w-4! border-band-ink!"
            :class="job.end ? 'bg-band' : 'bg-accent'"
            aria-hidden="true"
          ></span>
          <div>
            <p class="text-sm tabular-nums text-band-muted">{{ formatPeriod(job.start, job.end) }}</p>
            <h3 class="mt-1.5 text-[1.4375rem] font-extrabold leading-tight" style="font-stretch: 112%">
              {{ job.company }}
            </h3>
            <p class="mt-1 text-[0.9375rem] text-band-muted">
              {{ job.role }}<template v-if="job.mode"> · {{ job.mode }}</template>
            </p>
          </div>
          <p class="max-w-[68ch] text-band-ink/90">{{ job.summary ?? job.highlights[0] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ExperienceCollectionItem } from "@nuxt/content";

const props = defineProps<{
  experience: ExperienceCollectionItem[];
  years: number;
  achievement?: { title: string; detail?: string };
}>();

const words = ["cero", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];
const inWords = (n: number) => words[n] ?? String(n);

const intro = computed(() => {
  const stops = props.experience.length;
  const text = `${inWords(stops)} ${stops === 1 ? "parada" : "paradas"} en ${inWords(props.years)} años, de la facturación electrónica a plataformas para grandes marcas.`;
  return text.charAt(0).toUpperCase() + text.slice(1);
});
</script>
