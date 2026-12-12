<template>
  <div ref="root" class="git-graph" aria-hidden="true">
    <div class="git-graph__base">
      <svg class="git-graph__scroll" width="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <g :id="`${id}-tile`">
            <path :d="lines" fill="none" stroke-width="1.5" stroke-linecap="round" />
            <circle
              v-for="(c, i) in commits"
              :key="i"
              :cx="c.x"
              :cy="c.y"
              :r="c.merge ? 5 : 3.5"
              stroke-width="1.5"
            />
            <text v-for="(l, i) in labels" :key="`l${i}`" :x="l.x" :y="l.y" class="git-graph__label">{{ l.text }}</text>
          </g>
          <pattern :id="`${id}-base`" :width="W" :height="H" patternUnits="userSpaceOnUse">
            <use :href="`#${id}-tile`" class="git-graph__tile" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" :fill="`url(#${id}-base)`" />
      </svg>
    </div>
    <div class="git-graph__spot">
      <svg class="git-graph__scroll" width="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern :id="`${id}-spot`" :width="W" :height="H" patternUnits="userSpaceOnUse">
            <use :href="`#${id}-tile`" class="git-graph__tile git-graph__tile--spot" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" :fill="`url(#${id}-spot)`" />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
// Fondo del hero: un historial de git que sube despacio. Ramas que salen de `main`, reciben
// commits y vuelven con un merge (algunas quedan abiertas). Se genera con una semilla fija
// para que el servidor y el navegador dibujen lo mismo. El mosaico mide W×H y se repite
// sin costuras: las líneas principales recorren todo el alto y ninguna rama cruza el borde.

const W = 1600;
const H = 1200;
const id = useId();

// Generador pseudoaleatorio con semilla (mulberry32).
const random = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Commit = { x: number; y: number; merge?: boolean };
type Label = { x: number; y: number; text: string };

const branchNames = [
  "feat/pagos", "fix/login", "feat/chatbot", "hotfix/deploy", "refactor/api", "feat/dashboard",
  "fix/ssr", "chore/deps", "feat/i18n", "feat/facturas", "fix/cache", "feat/mapas",
];

const build = () => {
  const rnd = random(2026);
  const between = (a: number, b: number) => a + rnd() * (b - a);
  const paths: string[] = [];
  const commits: Commit[] = [];
  const labels: Label[] = [];
  let tag = 0;
  let name = 0;

  // Líneas principales con separación irregular.
  const lanes: number[] = [];
  for (let x = between(30, 90); x < W - 60; x += between(120, 210)) lanes.push(Math.round(x));

  lanes.forEach((x, lane) => {
    paths.push(`M${x} 0V${H}`);
    const busy: [number, number][] = [];

    // Ramas de esta línea, una tras otra, hacia el lado que tenga espacio.
    let y = between(0, 260);
    while (y < H - 220) {
      const left = lanes[lane - 1] ?? -Infinity;
      const right = lanes[lane + 1] ?? Infinity;
      const dir = x - left > right - x ? -1 : rnd() < 0.5 ? -1 : 1;
      const room = dir < 0 ? x - left : right - x;
      const bx = Math.round(x + dir * Math.min(between(44, 76), room / 2 - 8));
      const y0 = Math.round(y);
      const y1 = Math.round(Math.min(y0 + between(110, 420), H - 70));
      const merged = rnd() > 0.18;

      paths.push(`M${x} ${y0}C${x} ${y0 + 28} ${bx} ${y0 + 16} ${bx} ${y0 + 44}V${y1}`);
      if (merged) paths.push(`M${bx} ${y1}C${bx} ${y1 + 28} ${x} ${y1 + 16} ${x} ${y1 + 44}`);

      for (let cy = y0 + 44 + between(14, 50); cy < y1 - 10; cy += between(34, 96)) {
        commits.push({ x: bx, y: Math.round(cy) });
      }
      commits.push({ x: bx, y: y1 });
      if (merged) {
        commits.push({ x, y: y1 + 44, merge: true });
        if (rnd() < 0.35) labels.push({ x: x + 10, y: y1 + 48, text: `v${1 + (tag % 6)}.${tag++ % 4}` });
      }
      if (rnd() < 0.45) {
        const label = branchNames[name++ % branchNames.length]!;
        labels.push({ x: dir > 0 ? bx + 9 : bx - 9 - label.length * 6, y: y0 + 64, text: label });
      }

      busy.push([y0, merged ? y1 + 44 : y1]);
      y = y1 + between(70, 300);
    }

    // Commits directos en la línea principal, fuera de las bifurcaciones.
    for (let cy = between(10, 90); cy < H - 6; cy += between(46, 150)) {
      if (!busy.some(([a, b]) => cy > a - 12 && cy < b + 12)) commits.push({ x, y: Math.round(cy) });
    }
  });

  return { lines: paths.join(""), commits, labels };
};

const { lines, commits, labels } = build();

// El brillo sigue al cursor por toda la página (también sobre la cabecera, que está encima).
const root = ref<HTMLElement>();
let frame = 0;

const onMove = (event: PointerEvent) => {
  if (event.pointerType !== "mouse") return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const el = root.value;
    if (!el) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - box.left}px`);
    el.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
};

onMounted(() => window.addEventListener("pointermove", onMove, { passive: true }));
onBeforeUnmount(() => {
  window.removeEventListener("pointermove", onMove);
  cancelAnimationFrame(frame);
});
</script>

<style scoped>
.git-graph {
  --mx: -999px;
  --my: -999px;
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Todo el fondo termina difuminado antes del final del hero. */
  mask-image: linear-gradient(#000 62%, transparent);
}

.git-graph__base,
.git-graph__spot {
  position: absolute;
  inset: 0;
}

/* El grafo base se desvanece antes; el brillo llega hasta casi el final. */
.git-graph__base {
  mask-image: linear-gradient(#000 45%, transparent 90%);
}

.git-graph__spot {
  mask-image: radial-gradient(200px circle at var(--mx) var(--my), #000, transparent);
}

.git-graph__scroll {
  position: absolute;
  left: 0;
  top: 0;
  height: calc(100% + 1200px);
  animation: git-graph-drift 90s linear infinite;
}

/* Los colores llegan al mosaico (dentro de <use>) por herencia y variables CSS. */
.git-graph__tile {
  stroke: var(--rule);
  fill: var(--paper);
  --label: var(--muted);
  --label-opacity: 0.55;
}
.git-graph__tile--spot {
  stroke: var(--accent);
  --label: var(--accent-ink);
  --label-opacity: 1;
}
.git-graph__label {
  font: 500 10px var(--font-mono);
  fill: var(--label);
  stroke: none;
  opacity: var(--label-opacity);
}

@keyframes git-graph-drift {
  to {
    transform: translateY(-1200px);
  }
}
</style>
