<template>
  <section class="border-b border-rule" aria-labelledby="clients-title">
    <div class="wrap flex flex-col gap-3 py-6 md:flex-row md:items-baseline md:gap-8">
      <h2 id="clients-title" class="shrink-0 text-sm text-muted">He trabajado para</h2>
      <ul class="flex flex-wrap gap-x-6 gap-y-2 font-semibold" style="font-stretch: 110%">
        <li v-for="client in clients" :key="client">{{ client }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ clients: string[] }>();
</script>
