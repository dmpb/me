<template>
  <!-- Sube bajo la cabecera translúcida para que el grafo de fondo se vea continuo. -->
  <section class="hero relative isolate -mt-[4.5rem] pt-[4.5rem]" aria-labelledby="hero-title">
    <HomeGitGraph />

    <div class="wrap py-16 md:py-24">
      <p v-if="status" class="meta mb-8 flex items-center gap-2.5 text-sm">
        <span v-if="profile.available" class="status-dot pulse" aria-hidden="true"></span>{{ status }}
      </p>

      <div class="flex flex-wrap items-end justify-between gap-10">
        <h1 id="hero-title" class="hero-name">
          <span
            v-for="(word, i) in nameLines"
            :key="word"
            class="rise block"
            :style="{ animationDelay: `${i * 0.12}s` }"
          >{{ word }}</span>
        </h1>

        <figure class="avatar-card w-48 overflow-hidden rounded-md border border-rule bg-surface md:w-58">
          <NuxtImg
            format="webp"
            src="/projects/avatar.png"
            sizes="232px"
            densities="x1 x2"
            fetchpriority="high"
            preload
            :alt="t('hero.avatarAlt', { name: profile.displayName })"
            class="aspect-square w-full bg-slot object-cover"
          />
          <figcaption class="meta border-t border-rule px-3.5 py-3 text-xs leading-[1.7]">
            <span class="block"><span class="text-accent-ink">{{ t("hero.author") }}</span> {{ profile.displayName }}</span>
            <span v-if="github" class="block"><span class="text-accent-ink">github</span> @{{ github }}</span>
          </figcaption>
        </figure>
      </div>

      <div class="mt-16 grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p class="max-w-[22ch] text-[1.625rem] font-semibold leading-tight tracking-tight md:text-[1.875rem]">
            {{ profile.role }}. {{ profile.tagline }}
          </p>
          <p v-if="profile.intro" class="mt-6 max-w-[52ch] text-lg text-body">{{ profile.intro }}</p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a href="#proyectos" class="btn-ink">{{ t("hero.browse") }}</a>
            <a :href="`mailto:${profile.email}`" class="btn-ghost">{{ t("hero.write") }}</a>
          </div>
        </div>

        <div
          v-if="profile.commits?.length"
          class="overflow-x-auto rounded-md border border-rule bg-surface px-6 py-5 font-mono text-[0.8125rem] leading-[1.9] md:px-7 md:text-sm"
          role="figure"
          :aria-label="t('hero.log')"
        >
          <p class="typed text-muted" style="animation-delay: 0.4s">$ git log --oneline --author=daniel</p>
          <p
            v-for="(commit, i) in profile.commits"
            :key="commit.hash"
            class="typed whitespace-nowrap"
            :style="{ animationDelay: `${0.9 + i * 0.35}s` }"
          >
            <span class="text-accent-ink">{{ commit.hash }}</span> {{ commit.message }}
          </p>
          <p class="typed text-muted" :style="{ animationDelay: `${1.3 + profile.commits.length * 0.35}s` }">
            $ <span class="caret" aria-hidden="true"></span>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";

const props = defineProps<{ profile: ProfileCollectionItem }>();

const { t } = useI18n();

const nameLines = computed(() => props.profile.displayName.split(" "));

const status = computed(() => {
  const p = props.profile;
  const parts = p.available ? [t("hero.available"), p.availability] : [];
  return [...parts, p.location].filter(Boolean).join(" · ");
});

const github = computed(() => {
  const url = props.profile.links.find((link) => link.url.includes("github.com"))?.url;
  return url?.replace(/\/$/, "").split("/").pop();
});
</script>

<style scoped>
.hero-name {
  font-size: clamp(4.5rem, 14vw, 10.5rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.05em;
  /* Recorta la entrada de las palabras; el margen derecho evita cortar la última letra. */
  overflow: hidden;
  padding: 0 0.12em 0.08em 0;
}

.rise {
  animation: rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(40%);
  }
}

.avatar-card {
  transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.avatar-card:hover {
  transform: rotate(-2deg) translateY(-4px);
}

/* Cada línea del log se escribe de izquierda a derecha. */
.typed {
  animation: typed 0.5s steps(28) both;
}
@keyframes typed {
  from {
    opacity: 0;
    clip-path: inset(0 100% 0 0);
  }
  to {
    opacity: 1;
    clip-path: inset(0 0 0 0);
  }
}

.caret {
  display: inline-block;
  width: 9px;
  height: 17px;
  vertical-align: -3px;
  background: var(--ink);
  animation: caret 1s steps(1) infinite;
}
@keyframes caret {
  50% {
    opacity: 0;
  }
}

.pulse {
  animation: pulse 1.8s ease-out infinite;
}
@keyframes pulse {
  from {
    box-shadow: 0 0 0 0 rgb(233 162 59 / 0.6);
  }
  to {
    box-shadow: 0 0 0 10px rgb(233 162 59 / 0);
  }
}
</style>
