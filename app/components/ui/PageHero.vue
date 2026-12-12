<template>
  <section>
    <div class="wrap pb-12 pt-12 md:pb-16 md:pt-16">
      <slot name="before" />
      <h1 class="type-display text-[2.75rem] md:text-[4.5rem]">{{ title }}</h1>
      <p v-if="description" class="mt-5 max-w-[60ch] text-lg text-body">
        {{ description }}
      </p>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>
