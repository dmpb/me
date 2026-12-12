<template>
  <component
    :is="as"
    class="card-surface shimmer-card block rounded-2xl border border-blue-500/20 backdrop-blur-lg transition-all duration-300 hover:border-blue-500/40"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ as?: string | object }>(), { as: "div" });
</script>
