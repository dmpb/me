<template>
  <div class="mb-10 grid gap-3 md:mb-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
    <div>
      <h2 :id="id" class="section-title">
        <slot />
      </h2>
      <p v-if="$slots.description" class="mt-4 max-w-[60ch] text-muted">
        <slot name="description" />
      </p>
    </div>
    <div v-if="$slots.action">
      <slot name="action" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>();
</script>
