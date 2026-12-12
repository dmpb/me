<template>
  <div class="mb-12 flex flex-col items-center gap-4 text-center">
    <h2 :id="id" class="text-4xl font-bold text-white">
      <span class="bg-linear-to-r from-blue-400 to-gray-600 bg-clip-text text-transparent">
        <slot />
      </span>
    </h2>
    <p v-if="$slots.description" class="max-w-2xl text-gray-300">
      <slot name="description" />
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>();
</script>
