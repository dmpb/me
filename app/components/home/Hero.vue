<template>
  <section class="bg-band text-band-ink" aria-labelledby="hero-title">
    <div class="wrap pb-14 pt-12 md:pb-20 md:pt-20">
      <p v-if="profile.available" class="mb-6 flex items-center gap-2 text-sm text-band-muted">
        <span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
        Disponible para nuevos proyectos
      </p>

      <h1 id="hero-title" class="type-display hero-name">
        <span class="hero-line">{{ profile.name }}</span>
        <span class="hero-line">{{ profile.lastName }}</span>
      </h1>

      <div class="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
        <div>
          <p class="text-xl font-medium md:text-[1.563rem]">
            {{ profile.role }} en {{ profile.location }}
          </p>
          <p class="mt-4 max-w-[60ch] text-band-muted">{{ profile.summary }}</p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a :href="`mailto:${profile.email}`" class="btn-primary">Escribirme</a>
            <NuxtLink to="/projects" class="btn-ghost">Ver proyectos</NuxtLink>
            <a
              v-for="link in profile.links"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-12 w-12 items-center justify-center rounded-md text-band-muted transition-colors hover:text-band-ink"
              :aria-label="link.label"
            >
              <UiIcon :name="iconFor(link.label)" :size="22" />
            </a>
          </div>
        </div>

        <NuxtImg
          format="webp"
          src="/projects/profile-image.png"
          sizes="112px md:192px"
          densities="x1 x2"
          fetchpriority="high"
          preload
          :alt="`Retrato de ${profile.name} ${profile.lastName}`"
          width="200"
          height="200"
          class="order-first h-28 w-28 rounded-full object-cover ring-4 ring-band-ink/15 md:order-none md:h-48 md:w-48"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";
import type { IconName } from "~/components/ui/Icon.vue";

defineProps<{ profile: ProfileCollectionItem }>();

const iconFor = (label: string): IconName =>
  label.toLowerCase().includes("linkedin") ? "linkedin" : "github";
</script>

<style scoped>
.hero-name {
  font-size: clamp(2.5rem, 7.4vw, 6.25rem);
}

/* Único momento animado del sitio: el nombre entra por líneas al cargar. */
.hero-line {
  display: block;
  animation: rise 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
.hero-line + .hero-line {
  animation-delay: 120ms;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(0.35em);
  }
}
</style>
