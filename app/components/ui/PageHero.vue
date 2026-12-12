<template>
  <section class="relative overflow-hidden">
    <div class="hero-overlay absolute inset-0 backdrop-blur-3xl"></div>
    <div class="container relative mx-auto px-6 py-10 lg:py-20">
      <div class="mx-auto max-w-3xl space-y-4 text-center">
        <h1 class="text-4xl font-bold leading-tight text-white lg:text-6xl">
          <span
            class="block bg-linear-to-r from-blue-400 via-purple-500 to-gray-600 bg-clip-text text-transparent"
          >
            {{ title }}
          </span>
        </h1>
        <p v-if="description" class="text-xl leading-relaxed text-gray-300">
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>
