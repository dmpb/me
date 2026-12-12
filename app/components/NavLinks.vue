<template>
  <nav :aria-label="t('nav.label')">
    <ul class="flex items-center gap-2.5 text-[0.875rem] font-medium sm:gap-7 sm:text-[0.95rem]">
      <!-- En móvil, "Inicio" se oculta: el logo ya lleva al inicio. -->
      <li v-for="link in links" :key="link.to" :class="{ 'max-sm:hidden': link.to === '/' }">
        <NuxtLink
          :to="localePath(link.to)"
          class="nav-link"
          :class="{ 'is-active': isActive(link.to) }"
          :aria-current="isActive(link.to) ? 'page' : undefined"
          data-test="link"
        >
          {{ t(link.key) }}
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          :to="switchLocalePath(otherLocale)"
          :hreflang="otherLocale"
          class="nav-link"
          :aria-label="t('nav.switchLocale')"
          :title="t('nav.switchLocale')"
          data-test="locale"
        >
          {{ t("nav.switchLocaleShort") }}
        </NuxtLink>
      </li>
      <li>
        <button
          type="button"
          class="theme-toggle"
          :aria-label="t('nav.theme', { name: t(`nav.themes.${theme}`) })"
          :title="t('nav.themeTitle', { name: t(`nav.themes.${theme}`) })"
          @click="cycleTheme"
        >
          <UiIcon :name="icons[theme]" :size="18" />
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import type { IconName } from "~/components/ui/Icon.vue";

const links = [
  { to: "/", key: "nav.home" },
  { to: "/projects", key: "nav.projects" },
  { to: "/certificates", key: "nav.certificates" },
];

const { t, locale } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const otherLocale = computed(() => (locale.value === "en" ? "es" : "en"));

const route = useRoute();
const isActive = (to: string) => {
  const path = localePath(to);
  return to === "/" ? route.path === path : route.path === path || route.path.startsWith(`${path}/`);
};

const { theme, applyTheme, initTheme } = useTheme();

onMounted(initTheme);

const icons: Record<"light" | "dark" | "system", IconName> = {
  light: "sun",
  dark: "moon",
  system: "monitor",
};

const cycleTheme = () => {
  const order = ["system", "light", "dark"] as const;
  applyTheme(order[(order.indexOf(theme.value) + 1) % order.length]!);
};
</script>

<style scoped>
.nav-link {
  color: var(--muted);
  padding-block: 0.25rem;
  border-bottom: 2px solid transparent;
  transition: color 150ms ease, border-color 150ms ease;
}
.nav-link:hover {
  color: var(--ink);
}
.nav-link.is-active {
  color: var(--ink);
  border-bottom-color: var(--accent);
}

.theme-toggle {
  display: inline-flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  color: var(--muted);
  border: 1px solid var(--rule);
  transition: color 150ms ease, border-color 150ms ease;
}
.theme-toggle:hover {
  color: var(--ink);
  border-color: var(--muted);
}
</style>
