<template>
  <svg
    ref="svg"
    aria-hidden="true"
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    class="pointer-events-none absolute inset-0 h-full w-full"
  >
    <path
      v-for="(ring, i) in rings"
      :key="i"
      :d="ring.d"
      fill="none"
      stroke="currentColor"
      :stroke-opacity="ring.major ? majorOpacity : minorOpacity"
      :stroke-width="ring.major ? 1.6 : 1"
      :class="{ 'contour-draw': draw }"
      :style="draw ? { animationDelay: `${(i + 1) * 60}ms` } : undefined"
    />
  </svg>
</template>

<script setup lang="ts">
// Curvas de nivel de un plano topográfico. Con `interactive`, se apartan del cursor
// dentro del elemento padre (solo con ratón y sin "reducir movimiento").
const props = withDefaults(
  defineProps<{
    count?: number;
    cx?: number;
    cy?: number;
    interactive?: boolean;
    draw?: boolean;
    majorOpacity?: number;
    minorOpacity?: number;
  }>(),
  { count: 16, cx: 1040, cy: 470, interactive: false, draw: false, majorOpacity: 0.5, minorOpacity: 0.2 }
);

const svg = ref<SVGSVGElement>();
const pointer = ref({ x: -999, y: -999 });

const rings = computed(() => {
  const { x: mx, y: my } = pointer.value;
  return Array.from({ length: props.count }, (_, index) => {
    const k = index + 1;
    const base = 30 + k * 34;
    let d = "";
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const r =
        base *
        (1 + 0.09 * Math.sin(3 * t + k * 0.35) + 0.05 * Math.sin(5 * t - k * 0.22) + 0.03 * Math.cos(7 * t + k));
      let x = props.cx + r * Math.cos(t) * 1.3;
      let y = props.cy + r * Math.sin(t) * 0.8;
      const dx = x - mx;
      const dy = y - my;
      const dist = Math.hypot(dx, dy) || 1;
      const push = 46 * Math.exp(-(dist * dist) / (2 * 110 * 110));
      x += (dx / dist) * push;
      y += (dy / dist) * push;
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return { d: `${d}Z`, major: k % 5 === 0 };
  });
});

let frame = 0;
let cleanup: (() => void) | undefined;

onMounted(() => {
  const host = svg.value?.parentElement;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!props.interactive || !host || !canHover || reduce) return;

  const move = (event: PointerEvent) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      // Convierte la posición del cursor al viewBox (preserveAspectRatio "slice").
      const rect = host.getBoundingClientRect();
      const scale = Math.max(rect.width / 1440, rect.height / 900);
      pointer.value = {
        x: (event.clientX - rect.left - (rect.width - 1440 * scale) / 2) / scale,
        y: (event.clientY - rect.top - (rect.height - 900 * scale) / 2) / scale,
      };
    });
  };
  const leave = () => {
    cancelAnimationFrame(frame);
    pointer.value = { x: -999, y: -999 };
  };

  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  cleanup = () => {
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
  };
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  cleanup?.();
});
</script>

<style scoped>
/* Único momento orquestado del sitio: las curvas se trazan al cargar. */
.contour-draw {
  stroke-dasharray: 2600;
  animation: contour-draw 2.6s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes contour-draw {
  from {
    stroke-dashoffset: 2600;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contour-draw {
    animation: none;
    stroke-dasharray: none;
  }
}
</style>
