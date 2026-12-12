<template>
  <!-- Ilustración para proyectos sin captura: una manzana de lotes vendidos y disponibles. -->
  <div class="grid grid-cols-12 content-center gap-1.25 p-5" aria-hidden="true">
    <span
      v-for="(sold, i) in lots"
      :key="i"
      class="aspect-[1/1.3] border border-ink"
      :class="sold ? 'bg-rule' : 'bg-accent'"
    ></span>
  </div>
</template>

<script setup lang="ts">
const soldLots = new Set([2, 3, 7, 8, 9, 14, 15, 20, 21, 22, 27, 33, 34, 38, 41, 45, 46, 47]);
const lots = Array.from({ length: 48 }, (_, i) => soldLots.has(i));
</script>
