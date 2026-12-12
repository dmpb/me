<template>
  <nav :aria-label="t('nav.label')">
    <ul class="flex items-center gap-3.5 text-[0.875rem] sm:gap-7 sm:text-[0.9375rem]">
      <!-- En móvil, "Registro" se oculta para que quepan el idioma y el tema en 360 px. -->
      <li v-for="link in links" :key="link.to" :class="{ 'max-sm:hidden': link.hash }">
        <NuxtLink
          :to="link.hash ? { path: localePath(link.to), hash: link.hash } : localePath(link.to)"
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
          class="nav-link text-muted"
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

const links: { to: string; key: string; hash?: string }[] = [
  { to: "/projects", key: "nav.projects" },
  { to: "/", key: "nav.registry", hash: "#registro" },
  { to: "/cv", key: "nav.cv" },
];

const { t, locale } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const otherLocale = computed(() => (locale.value === "en" ? "es" : "en"));

const route = useRoute();
const isActive = (to: string) => {
  if (to === "/") return false;
  const path = localePath(to);
  return route.path === path || route.path.startsWith(`${path}/`);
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
/* Subrayado ámbar que se dibuja de izquierda a derecha al pasar el cursor. */
.nav-link {
  padding-block: 0.25rem;
  background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 2px no-repeat;
  transition: background-size 250ms ease, color 150ms ease;
}
.nav-link:hover,
.nav-link.is-active {
  color: var(--ink);
  background-size: 100% 2px;
}

.theme-toggle {
  display: inline-flex;
  height: 2.75rem;
  width: 2.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  color: var(--ink);
  border: 1px solid var(--rule);
  transition: border-color 150ms ease;
}
.theme-toggle:hover {
  border-color: var(--accent);
}
.theme-toggle :deep(svg) {
  transition: transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.theme-toggle:hover :deep(svg) {
  transform: rotate(40deg);
}
</style>
