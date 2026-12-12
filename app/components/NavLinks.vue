<template>
  <nav aria-label="Principal">
    <ul class="flex items-center gap-3.5 text-[0.95rem] font-medium sm:gap-7">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="nav-link"
          :class="{ 'is-active': isActive(link.to) }"
          :aria-current="isActive(link.to) ? 'page' : undefined"
          data-test="link"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
      <li>
        <button
          type="button"
          class="theme-toggle"
          :aria-label="`Tema: ${labels[theme]}. Cambiar tema`"
          :title="`Tema: ${labels[theme]}`"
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
  { to: "/", label: "Inicio" },
  { to: "/projects", label: "Proyectos" },
  { to: "/certificates", label: "Certificados" },
];

const route = useRoute();
const isActive = (to: string) =>
  to === "/" ? route.path === "/" : route.path === to || route.path.startsWith(`${to}/`);

const { theme, applyTheme, initTheme } = useTheme();

onMounted(initTheme);

const labels = { light: "claro", dark: "oscuro", system: "del sistema" } as const;
const icons: Record<keyof typeof labels, IconName> = {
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
