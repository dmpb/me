<template>
  <section class="bg-band text-band-ink">
    <div class="wrap pb-12 pt-10 md:pb-16 md:pt-14">
      <slot name="before" />
      <h1 class="type-display text-[2.441rem] md:text-[3.815rem]">{{ title }}</h1>
      <p v-if="description" class="mt-5 max-w-[60ch] text-lg text-band-muted">
        {{ description }}
      </p>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>
