<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="filled ? 'currentColor' : 'none'"
    :stroke="filled ? 'none' : 'currentColor'"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, i) in icon.paths" :key="i" :d="d" />
    <circle v-for="(c, i) in icon.circles ?? []" :key="`c${i}`" :cx="c[0]" :cy="c[1]" :r="c[2]" />
  </svg>
</template>

<script setup lang="ts">
type IconDef = { paths: string[]; circles?: [number, number, number][]; filled?: boolean };

// Íconos de trazo propios; GitHub y LinkedIn provienen de Simple Icons (CC0).
const icons = {
  github: {
    filled: true,
    paths: [
      "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3",
    ],
  },
  linkedin: {
    filled: true,
    paths: [
      "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
    ],
  },
  mail: { paths: ["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", "m3 7 9 6 9-6"] },
  sun: {
    paths: ["M12 2v2", "M12 20v2", "m4.9 4.9 1.4 1.4", "m17.7 17.7 1.4 1.4", "M2 12h2", "M20 12h2", "m6.3 17.7-1.4 1.4", "m19.1 4.9-1.4 1.4"],
    circles: [[12, 12, 4]],
  },
  moon: { paths: ["M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"] },
  monitor: { paths: ["M3 4h18v12H3z", "M8 20h8", "M12 16v4"] },
  external: { paths: ["M7 17 17 7", "M8 7h9v9"] },
  "arrow-left": { paths: ["M19 12H5", "m12 19-7-7 7-7"] },
  "arrow-right": { paths: ["M5 12h14", "m12 5 7 7-7 7"] },
  copy: { paths: ["M9 9h11v11H9z", "M5 15H4V4h11v1"] },
  check: { paths: ["m5 12 5 5 9-10"] },
  download: { paths: ["M12 4v11", "m7 10 5 5 5-5", "M5 20h14"] },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof icons;

const props = withDefaults(defineProps<{ name: IconName; size?: number | string }>(), { size: 20 });

const icon = computed<IconDef>(() => icons[props.name]);
const filled = computed(() => icon.value.filled === true);
</script>
