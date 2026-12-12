<template>
  <section class="relative py-16 md:py-20" aria-labelledby="background-title">
    <div class="container relative mx-auto px-6">
      <UiSectionHeading id="background-title">Formación y logros</UiSectionHeading>
      <div class="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        <UiCard v-for="item in profile.education" :key="item.title" class="p-8">
          <h3 class="mb-2 text-2xl font-semibold text-white">{{ item.title }}</h3>
          <p class="mb-2 text-xl text-gray-400">{{ item.institution }}</p>
          <p class="text-gray-300">{{ item.location }}</p>
          <p class="mt-4 font-medium text-blue-400">{{ formatMonth(item.date) }}</p>
        </UiCard>
        <UiCard v-for="item in profile.achievements" :key="item.title" class="p-8">
          <h3 class="mb-2 text-2xl font-semibold text-white">{{ item.title }}</h3>
          <p v-if="item.detail" class="text-xl text-gray-400">{{ item.detail }}</p>
        </UiCard>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";

defineProps<{ profile: ProfileCollectionItem }>();
</script>
