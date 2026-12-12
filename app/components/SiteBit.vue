<template>
  <!-- Bit, la mascota: pasea por el borde inferior, sigue el cursor con la mirada y responde a los clics. -->
  <button
    ref="bit"
    type="button"
    class="bit print:hidden"
    :class="{ walk: walking, happy: mood === 'happy', sur: mood === 'sur', jump, flip: dir > 0 }"
    :style="{ '--bx': `${x}%` }"
    :aria-label="t('bit.label')"
    @click.stop="greet"
  >
    <span v-if="say" class="bubble" role="status">{{ say }}</span>
    <svg width="88" height="104" viewBox="0 0 88 104" aria-hidden="true">
      <ellipse class="shadow" cx="44" cy="100" rx="24" ry="3.5" />
      <g class="body">
        <g class="leg-l"><rect x="31" y="78" width="7" height="14" rx="3.5" class="ink" /></g>
        <g class="leg-r"><rect x="50" y="78" width="7" height="14" rx="3.5" class="ink" /></g>
        <rect x="17" y="30" width="54" height="52" rx="20" class="ink" />
        <g class="face">
          <g class="eyes">
            <g class="e-norm">
              <rect class="eye" x="33" y="45" width="7" height="11" rx="3.5" />
              <rect class="eye" x="48" y="45" width="7" height="11" rx="3.5" />
            </g>
            <path class="e-happy" d="M32 53q4.5-7 9 0M47 53q4.5-7 9 0" stroke-width="3" fill="none" stroke-linecap="round" />
            <g class="e-sur" stroke-width="2.5" fill="none">
              <circle cx="36.5" cy="50" r="4.5" />
              <circle cx="51.5" cy="50" r="4.5" />
            </g>
          </g>
          <rect class="cursor" x="41" y="63" width="6" height="3" rx="1.5" />
        </g>
      </g>
    </svg>
  </button>
</template>

<script setup lang="ts">
const { t, tm, rt } = useI18n();

const bit = ref<HTMLButtonElement>();
const x = ref(82);
const dir = ref(-1);
const walking = ref(false);
const jump = ref(false);
const mood = ref<"" | "happy" | "sur">("");
const say = ref("");

const timers = new Set<ReturnType<typeof setTimeout>>();
const later = (fn: () => void, ms: number) => {
  const id = setTimeout(() => {
    timers.delete(id);
    fn();
  }, ms);
  timers.add(id);
  return id;
};

const pick = (key: string) => {
  const list = tm(key) as unknown as Parameters<typeof rt>[0][];
  return rt(list[Math.floor(Math.random() * list.length)]!);
};

let sayTimer: ReturnType<typeof setTimeout> | undefined;
const react = (text: string, happy: boolean) => {
  if (sayTimer) clearTimeout(sayTimer);
  say.value = text;
  mood.value = happy ? "happy" : "sur";
  jump.value = false;
  requestAnimationFrame(() => (jump.value = true));
  sayTimer = later(() => {
    say.value = "";
    mood.value = "";
    jump.value = false;
  }, 2200);
};

const greet = () => react(pick("bit.hello"), true);

// Un clic en una zona sin enlaces ni botones a veces lo sorprende.
const onPageClick = (event: MouseEvent) => {
  const target = event.target as Element | null;
  if (target?.closest("a, button, input, textarea, select, summary, label")) return;
  if (Math.random() < 0.25) react(pick("bit.poke"), false);
};

// Los ojos miran hacia el cursor.
let frame = 0;
const onMove = (event: PointerEvent) => {
  if (event.pointerType !== "mouse") return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const el = bit.value;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + 30);
    const d = Math.max(1, Math.hypot(dx, dy));
    el.style.setProperty("--ex", `${((dx / d) * 4).toFixed(1)}px`);
    el.style.setProperty("--ey", `${((dy / d) * 3).toFixed(1)}px`);
  });
};

const wander = () => {
  if (say.value) return;
  const next = 6 + Math.random() * 84;
  dir.value = next > x.value ? 1 : -1;
  x.value = next;
  walking.value = true;
  later(() => (walking.value = false), 2600);
};

let interval: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("click", onPageClick);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) interval = setInterval(wander, 6000);
});

onBeforeUnmount(() => {
  window.removeEventListener("pointermove", onMove);
  document.removeEventListener("click", onPageClick);
  clearInterval(interval);
  cancelAnimationFrame(frame);
  timers.forEach(clearTimeout);
});
</script>

<style scoped>
.bit {
  position: fixed;
  bottom: 10px;
  left: var(--bx);
  z-index: 40;
  width: 88px;
  height: 104px;
  cursor: pointer;
  transition: left 2.6s linear;
}
/* En pantallas pequeñas taparía el contenido. */
@media (max-width: 639px) {
  .bit {
    display: none;
  }
}
.bit:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 10px;
}

svg {
  display: block;
  overflow: visible;
}
svg * {
  transform-box: fill-box;
}

.ink {
  fill: var(--ink);
}
.shadow {
  fill: var(--ink);
  opacity: 0.14;
}
.eye {
  fill: var(--paper);
  transform-origin: 50% 50%;
  animation: blink 4.8s infinite;
}
.e-happy,
.e-sur {
  stroke: var(--paper);
  display: none;
}
.happy .e-norm,
.sur .e-norm {
  display: none;
}
.happy .e-happy,
.sur .e-sur {
  display: inline;
}
.cursor {
  fill: var(--accent);
  animation: cursor 1s steps(1) infinite;
}

.body {
  transform-origin: 50% 100%;
  animation: bob 2.6s ease-in-out infinite;
}
.walk .body {
  animation-duration: 0.38s;
}
.jump .body {
  animation: hop 0.55s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.jump .shadow {
  animation: shrink 0.55s ease;
}
.face {
  transition: transform 300ms;
}
.flip .face {
  transform: translateX(3px);
}
.eyes {
  transform: translate(var(--ex, 0), var(--ey, 0));
  transition: transform 120ms;
}
.walk .leg-l {
  animation: step 0.38s ease-in-out infinite alternate;
}
.walk .leg-r {
  animation: step 0.38s ease-in-out infinite alternate-reverse;
}

.bubble {
  position: absolute;
  bottom: 90px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  font: 0.75rem var(--font-mono);
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: 8px;
  padding: 7px 11px;
  box-shadow: 0 3px 0 var(--rule);
  animation: say-in 250ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 10px;
  height: 10px;
  background: var(--surface);
  border-right: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
  transform: translateX(-50%) rotate(45deg);
}

@keyframes bob {
  50% {
    transform: translateY(-3px);
  }
}
@keyframes hop {
  40% {
    transform: translateY(-30px) scaleY(1.04);
  }
  80% {
    transform: translateY(0) scaleY(0.92);
  }
}
@keyframes shrink {
  40% {
    transform: scale(0.6);
    opacity: 0.4;
  }
}
@keyframes step {
  to {
    transform: translateY(-4px);
  }
}
@keyframes blink {
  0%,
  94%,
  100% {
    transform: scaleY(1);
  }
  97% {
    transform: scaleY(0.1);
  }
}
@keyframes cursor {
  50% {
    opacity: 0;
  }
}
@keyframes say-in {
  from {
    opacity: 0;
    transform: translate(-50%, 8px) scale(0.92);
  }
}
</style>
