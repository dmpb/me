<template>
  <section
    class="plan-grid relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden md:min-h-[52rem]"
    aria-labelledby="hero-title"
  >
    <HomeContours interactive draw class="text-band dark:text-band-muted" />

    <!-- Pantallas anchas: el mapa. Una capa que escala igual que el SVG de las curvas
         (viewBox 1440×900 con "slice"), para que el avatar y los lotes caigan sobre ellas. -->
    <div class="pointer-events-none absolute inset-0 hidden [container-type:size] xl:block">
      <div class="map-plane">
        <figure class="map-point">
          <NuxtImg
            format="webp"
            src="/projects/avatar.png"
            sizes="240px"
            densities="x1 x2"
            fetchpriority="high"
            preload
            :alt="t('hero.avatarAlt', { name: profile.displayName })"
            class="avatar-ring h-60 w-60"
          />
          <figcaption
            class="absolute left-[calc(100%+1.75rem)] top-2 flex w-max flex-col gap-0.5 rounded border border-rule bg-paper/90 px-3 py-2 text-[0.8125rem] text-muted"
          >
            <span class="flex items-center gap-2">
              <span class="lot-marker bg-accent" aria-hidden="true"></span>{{ t("hero.here") }}
            </span>
            <span class="text-[0.9375rem] font-bold text-ink">{{ profile.displayName }}</span>
          </figcaption>
        </figure>

        <NuxtLink
          v-for="lot in lots"
          :key="lot.slug"
          :to="localePath(`/projects/${lot.slug}`)"
          class="map-lot group pointer-events-auto"
          :class="lot.side === 'left' ? 'flex-row-reverse' : ''"
          :style="{ left: `${(lot.x / 1440) * 100}%`, top: `${(lot.y / 900) * 100}%` }"
        >
          <span class="lot-marker mt-1" :class="lot.live ? 'bg-accent' : 'bg-paper'" aria-hidden="true"></span>
          <span class="flex flex-col gap-0.5 rounded border border-rule bg-paper/90 px-3 py-2 transition-colors group-hover:border-ink">
            <span class="text-xs text-muted">{{ t("hero.lot", { number: lot.number }) }}</span>
            <span class="text-lg font-bold leading-tight group-hover:text-accent-ink" style="font-stretch: 112%">
              {{ lot.title }}
            </span>
            <span v-if="lot.area" class="text-[0.8125rem] text-muted">{{ lot.area }}</span>
          </span>
        </NuxtLink>
      </div>
    </div>

    <div class="wrap relative flex flex-1 flex-col justify-center py-16 md:py-24">
      <div class="max-w-[37.5rem] bg-paper/80 py-2">
        <NuxtImg
          format="webp"
          src="/projects/avatar.png"
          sizes="96px"
          densities="x1 x2"
          alt=""
          class="avatar-ring mb-7 h-24 w-24 xl:hidden"
        />
        <p class="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9375rem] text-muted">
          <span v-if="profile.available" class="lot-marker bg-accent" aria-hidden="true"></span>
          <span v-if="profile.available">
            {{ t("hero.available") }}<template v-if="profile.availability"> · {{ profile.availability }}</template> ·
          </span>
          <span>{{ profile.location }}<template v-if="profile.coordinates"> · {{ profile.coordinates }}</template></span>
        </p>

        <h1 id="hero-title" class="type-display hero-name">
          <span v-for="word in nameLines" :key="word" class="block">{{ word }}</span>
        </h1>

        <p class="mt-7 text-xl leading-normal md:text-[1.3125rem]">
          {{ profile.role }}. {{ profile.tagline }}
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-3">
          <a href="#proyectos" class="btn-ink">{{ t("hero.browse") }}</a>
          <a :href="`mailto:${profile.email}`" class="btn-ghost">{{ t("hero.write") }}</a>
          <NuxtLink :to="localePath('/cv')" class="link ml-2 font-semibold">{{ t("hero.cv") }}</NuxtLink>
        </div>
      </div>
    </div>

    <div class="wrap relative">
      <div
        class="flex flex-col gap-2 border-t border-rule pb-7 pt-5 text-sm text-muted md:flex-row md:justify-between md:gap-10"
      >
        <p>{{ t("hero.scale", { years: profile.yearsOfExperience, companies }) }}</p>
        <p v-if="profile.clients.length">
          <span class="sr-only">{{ t("hero.workedFor") }}</span>{{ profile.clients.join(" · ") }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";

import type { ProjectsCollectionItem } from "@nuxt/content";

const props = withDefaults(
  defineProps<{ profile: ProfileCollectionItem; companies: number; projects?: ProjectsCollectionItem[] }>(),
  { projects: () => [] }
);

const { t } = useI18n();
const localePath = useLocalePath();

const nameLines = computed(() => props.profile.displayName.split(" "));

// Lugares del mapa alrededor de la cima (coordenadas del viewBox 1440×900).
// `left`: la etiqueta va a la izquierda del rombo para no salirse por la derecha.
const spots = [
  { x: 880, y: 215, side: "right" },
  { x: 1250, y: 235, side: "left" },
  { x: 830, y: 690, side: "right" },
  { x: 1245, y: 690, side: "left" },
] as const;

const lots = computed(() =>
  props.projects.slice(0, spots.length).map((project, i) => ({
    ...spots[i]!,
    slug: project.slug,
    title: project.title,
    area: project.area,
    live: Boolean(project.demo),
    number: String(i + 1).padStart(2, "0"),
  }))
);
</script>

<style scoped>
/* Mismo encuadre que preserveAspectRatio="xMidYMid slice": cubre el hero y se recorta centrado. */
.map-plane {
  position: absolute;
  left: 50%;
  top: 50%;
  width: max(100cqw, 160cqh);
  height: max(62.5cqw, 100cqh);
  transform: translate(-50%, -50%);
}

/* Cima de las curvas: (1040, 470) en el viewBox. */
.map-point {
  position: absolute;
  left: calc(1040 / 1440 * 100%);
  top: calc(470 / 900 * 100%);
  transform: translate(-50%, -50%);
}

/* El rombo de cada lote cae en su coordenada; la etiqueta va a un lado. */
.map-lot {
  position: absolute;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  width: max-content;
  transform: translate(-0.375rem, -0.625rem);
}
.map-lot.flex-row-reverse {
  transform: translate(calc(-100% + 0.375rem), -0.625rem);
}

.avatar-ring {
  border-radius: 9999px;
  object-fit: cover;
  object-position: top;
  background: var(--surface);
  border: 3px solid var(--ink);
  box-shadow:
    0 0 0 10px var(--paper),
    0 0 0 12px var(--rule);
}

.hero-name {
  font-size: clamp(4rem, 8.5vw, 7.5rem);
  line-height: 0.9;
  letter-spacing: -0.03em;
}
</style>
