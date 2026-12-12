<template>
  <div class="flex min-h-screen flex-col">
    <a href="#contenido" class="skip-link print:hidden">{{ t("layout.skip") }}</a>

    <header class="site-header sticky top-0 z-50 border-b border-rule print:hidden">
      <div class="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <NuxtLink :to="localePath('/')" class="text-lg font-bold" :aria-label="t('nav.homeAria')">
          daniel ponce
        </NuxtLink>
        <NavLinks />
      </div>
    </header>

    <main id="contenido" class="flex-1">
      <slot />
    </main>

    <footer class="py-8 print:hidden">
      <div class="wrap meta flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} Daniel Marcelo Espinoza Ponce</p>
        <p>
          {{ t("layout.builtWith") }}
          <a href="https://github.com/dmpb/me" target="_blank" rel="noopener noreferrer" class="link">
            {{ t("layout.source") }}
          </a>
        </p>
      </div>
    </footer>

    <ClientOnly>
      <SiteBit />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();

const { t, locale } = useI18n();
const localePath = useLocalePath();

useHead({ htmlAttrs: { lang: () => (locale.value === "en" ? "en" : "es") } });
</script>

<style scoped>
.skip-link {
  position: absolute;
  left: 1rem;
  top: -3rem;
  z-index: 100;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  background: var(--accent);
  color: #16181d;
  font-weight: 600;
}
/* Translúcida para que el grafo del hero se vea continuo detrás de la cabecera. */
.site-header {
  background: color-mix(in srgb, var(--paper) 82%, transparent);
  backdrop-filter: blur(6px);
}
.skip-link:focus {
  top: 1rem;
}
</style>
