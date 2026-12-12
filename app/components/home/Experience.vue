<template>
  <section id="experiencia" class="bg-band text-band-ink" aria-labelledby="experience-title">
    <div class="wrap py-20 md:py-30">
      <div class="mb-16 grid gap-6 md:mb-18 md:grid-cols-2 md:items-end md:gap-18">
        <h2 id="experience-title" class="type-display plan-title">{{ t("experience.title") }}</h2>
        <p class="text-[1.0625rem] text-band-muted">
          {{ intro }}
          <template v-if="achievementText">{{ achievementText }}</template>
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
            <p class="text-sm tabular-nums text-band-muted">{{ formatPeriod(job.start, job.end, locale) }}</p>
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

const { t, locale } = useI18n();

const words: Record<string, string[]> = {
  es: ["cero", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"],
  en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
};
const inWords = (n: number) => (words[locale.value] ?? words.es!)[n] ?? String(n);

const achievementText = computed(() => {
  const a = props.achievement;
  if (!a) return "";
  return a.detail ? `${a.title} ${t("experience.of")} ${a.detail}.` : `${a.title}.`;
});

const intro = computed(() => {
  const count = props.experience.length;
  const stops = `${inWords(count)} ${t(count === 1 ? "experience.stop" : "experience.stops")}`;
  const text = t("experience.intro", { stops, years: inWords(props.years) });
  return text.charAt(0).toUpperCase() + text.slice(1);
});
</script>
